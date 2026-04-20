"use client"

import { Product } from "@/types/product"
import { useCart } from "@/context/CartContext"

type Props = {
    product: Product
}

export default function ProductCard({ product }: Props) {

    // Laravel sender beskrivelsen som ren tekst — ingen HTML tags
    const description = product.description

    // Kategori kommer fra category relationen hvis den er loaded
    const category = product.category?.name ?? ""

    const { addToCart } = useCart()

    return (
        <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">

            {/* Billede — image_url kan være null */}
            {product.image_url && (
                <div className="overflow-hidden h-[600px]">
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                </div>
            )}

            <div className="p-5 flex flex-col flex-1">

                {category && (
                    <span className="font-sans text-label font-medium tracking-widest text-brand-primary uppercase mb-2">
                        {category}
                    </span>
                )}

                <h3 className="font-sans text-h3 font-medium text-brand-dark mb-1">
                    {product.name}
                </h3>

                <p className="font-sans text-body-sm text-brand-muted line-clamp-2 flex-1 mb-6">
                    {description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="font-sans text-ui font-medium text-brand-dark">
                        {Number(product.price).toLocaleString("da-DK")} kr.
                    </span>
                    <button
                        type="button"
                        onClick={() => addToCart({
                            product_id: product.id,
                            name: product.name,
                            // Laravel sender prisen direkte i kr. — ikke i øre
                            price: Number(product.price) * 100,
                            image: product.image_url ?? "",
                            quantity: 1
                        })}
                        className="cursor-pointer bg-brand-primary text-brand-white font-sans text-ui font-medium px-6 py-3 rounded-full hover:opacity-90 active:scale-95 transition-all duration-200 whitespace-nowrap"
                    >
                        Tilføj til kurv
                    </button>
                </div>

            </div>
        </div>
    )
}