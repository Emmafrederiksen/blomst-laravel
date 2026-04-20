// Hent produkter baseret på kategori
export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?category=${params.id}`)
    const data = await res.json()
    return Response.json(data)
}