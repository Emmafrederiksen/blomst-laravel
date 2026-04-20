// Kun 3 produkter til forsiden
export async function GET() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/flowers?limit=3`)
    const data = await res.json()
    return Response.json(data)
}