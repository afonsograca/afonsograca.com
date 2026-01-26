import type { RequestHandler, } from './$types'

export const GET: RequestHandler = async ({ url, },) => {
  const params = url.searchParams.toString()
  const response = await fetch(`https://afonso.goatcounter.com/count?${params}`,)

  return new Response(null, { status: response.status, },)
}

export const POST: RequestHandler = async ({ request, },) => {
  const body = await request.text()
  const response = await fetch('https://afonso.goatcounter.com/count', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', },
    body,
  },)

  return new Response(null, { status: response.status, },)
}
