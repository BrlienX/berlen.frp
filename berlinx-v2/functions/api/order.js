export async function onRequestPost(context) {
  const { env, request } = context;
  try {
    const body = await request.json();
    const { product_id, imei, email, phone, coupon_code } = body;

    if (!product_id || !imei || !email) {
      return Response.json({ success: false, error: 'Product ID, IMEI, and Email are required' }, { status: 400 });
    }
    if (!/^\d{15}$/.test(imei)) {
      return Response.json({ success: false, error: 'IMEI must be exactly 15 digits' }, { status: 400 });
    }

    const product = await env.DB.prepare(
      "SELECT * FROM products WHERE id = ? AND status = 'active'"
    ).bind(product_id).first();
    if (!product) {
      return Response.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    let finalPrice = product.price;
    let discountApplied = 0;

    if (coupon_code) {
      const coupon = await env.DB.prepare(
        "SELECT * FROM coupons WHERE code = ? AND status = 'active' AND (valid_until IS NULL OR valid_until > datetime('now'))"
      ).bind(coupon_code.toUpperCase()).first();
      if (coupon && (!coupon.max_uses || coupon.used_count < coupon.max_uses)) {
        if (coupon.discount_type === 'percentage') {
          discountApplied = (product.price * coupon.discount_value) / 100;
        } else {
          discountApplied = coupon.discount_value;
        }
        finalPrice = Math.max(0, product.price - discountApplied);
        await env.DB.prepare("UPDATE coupons SET used_count = used_count + 1 WHERE id = ?").bind(coupon.id).run();
      }
    }

    const result = await env.DB.prepare(
      `INSERT INTO orders (product_id, imei, email, phone, payment_status) VALUES (?, ?, ?, ?, 'unpaid') RETURNING *`
    ).bind(product_id, imei, email, phone || null).first();

    await env.DB.prepare(
      `INSERT INTO order_logs (order_id, action, details) VALUES (?, 'created', ?)`
    ).bind(result.id, JSON.stringify({ original_price: product.price, discount: discountApplied, final_price: finalPrice })).run();

    const whatsappMsg = encodeURIComponent(
      '🆕 *NEW ORDER - Berlin X*\n\n' +
      '🆔 Order: #' + result.id + '\n' +
      '📱 Service: ' + product.name + '\n' +
      '💰 Price: $' + finalPrice.toFixed(2) + (discountApplied > 0 ? ' (Discount: $' + discountApplied.toFixed(2) + ')' : '') + '\n' +
      '📋 IMEI: ' + imei + '\n' +
      '📧 Email: ' + email + '\n' +
      '📞 Phone: ' + (phone || 'N/A') + '\n' +
      '⏱️ Delivery: ' + product.delivery_time + '\n' +
      '🕐 Time: ' + new Date().toLocaleString() + '\n\n' +
      'Reply to confirm and process.'
    );

    const whatsappUrl = 'https://wa.me/' + env.WHATSAPP_NUMBER + '?text=' + whatsappMsg;

    await env.CACHE.put('order_' + result.id, JSON.stringify({
      order: result, product, finalPrice, discountApplied, whatsappUrl
    }), { expirationTtl: 86400 });

    return Response.json({
      success: true, order: result, product, finalPrice, discountApplied, whatsappUrl,
      message: "Order created! Click the WhatsApp button to confirm with our team."
    });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
