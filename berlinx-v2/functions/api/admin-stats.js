export async function onRequestGet(context) {
  const { env, request } = context;
  const authHeader = request.headers.get('Authorization');
  if (authHeader !== `Bearer ${env.ADMIN_API_KEY || 'berlinx-admin-2026'}`) {
    return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const totalOrders = await env.DB.prepare("SELECT COUNT(*) as count FROM orders").first();
    const pendingOrders = await env.DB.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'pending'").first();
    const completedOrders = await env.DB.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'completed'").first();
    const totalRevenue = await env.DB.prepare("SELECT SUM(p.price) as total FROM orders o JOIN products p ON o.product_id = p.id WHERE o.payment_status = 'paid'").first();
    const recentOrders = await env.DB.prepare(
      `SELECT o.*, p.name as product_name FROM orders o JOIN products p ON o.product_id = p.id ORDER BY o.created_at DESC LIMIT 20`
    ).all();
    return Response.json({ success: true, stats: { total: totalOrders.count, pending: pendingOrders.count, completed: completedOrders.count, revenue: totalRevenue.total || 0 }, recentOrders: recentOrders.results || [] });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
