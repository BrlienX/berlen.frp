export async function onRequestPost(context) {
  const { env, request } = context;
  try {
    const body = await request.json();
    const { order_id, email } = body;
    if (!order_id || !email) return Response.json({ success: false, error: 'Order ID and Email required' }, { status: 400 });

    const order = await env.DB.prepare(
      `SELECT o.*, p.name as product_name, p.description, p.delivery_time FROM orders o JOIN products p ON o.product_id = p.id WHERE o.id = ? AND o.email = ?`
    ).bind(order_id, email).first();

    if (!order) return Response.json({ success: false, error: 'Order not found' }, { status: 404 });

    const logs = await env.DB.prepare("SELECT * FROM order_logs WHERE order_id = ? ORDER BY created_at DESC").bind(order_id).all();
    return Response.json({ success: true, order, logs: logs.results || [] });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
