export function corsHeaders(origin?: string | null) {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, x-admin-password",
    "Access-Control-Max-Age": "86400",
  };
}

export function json(data: unknown, status = 200, origin?: string | null) {
  return Response.json(data, {
    status,
    headers: corsHeaders(origin),
  });
}

export function optionsResponse(origin?: string | null) {
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
}
