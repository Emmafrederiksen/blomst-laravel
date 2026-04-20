export type Product = {
    id: number
    name: string
    description: string
    price: number
    image_url: string | null
    category_id: number
    category?: {
        id: number
        name: string
    }
}