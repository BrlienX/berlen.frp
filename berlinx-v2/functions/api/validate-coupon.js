export async function onRequestPost(context) {
  const { env, request } = context;
  try {
    const body = await request.json();
    const { code, product_id } = body;
    if (!code) return Response.json({ success: false, error: 'Coupon code required' }, { status: 400 });

    const coupon = await env.DB.prepare(
      `SELECT * FROM coupons WHERE code = ? AND status = 'active' AND (valid_until IS NULL OR valid_until > datetime('now'))`
    ).bind(code.toUpperCase()).first();

    if (!coupon) return Response.json({ success: false, error: 'Invalid or expired coupon' });
    if (coupon.max_uses && coupon.used_count >= coupon.max_uses) return Response.json({ success: false, error: 'Coupon usage limit reached' });

    let discountAmount = 0;
    if (product_id) {
      const product = await env.DB.prepare("SELECT price FROM products WHERE id = ?").bind(product_id).first();
      if (product) {
        discountAmount = coupon.discount_type === 'percentage' ? (product.price * coupon.discount_value) / 100 : Math.min(coupon.discount_value, product.price);
      }
    }
    return Response.json({ success: true, coupon: { code: coupon.code, type: coupon.discount_type, value: coupon.discount_value, discount_amount: discountAmount } });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
