export async function onRequest({ request, env }) {
  let kvOk = false;
  try {
    const kv = (typeof ZENA_KV !== "undefined" && ZENA_KV) || (env && (env.ZENA_KV || env.my_kv)) || null;
    if (kv) { await kv.get("zena_site_content"); kvOk = true; }
  } catch (e) { kvOk = false; }
  return new Response(JSON.stringify({ ok: true, service: "zena", kv: kvOk, time: new Date().toISOString() }), {
    status: 200,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
  });
}
