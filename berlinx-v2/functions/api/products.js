export async function onRequestGet(context) {
  const { env } = context;
  try {
    const { results } = await env.DB.prepare(
      "SELECT * FROM products WHERE status = 'active' ORDER BY category, id"
    ).all();
    return Response.json({ success: true, products: results });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
