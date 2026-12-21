



// Reusable Product Card

export default function ProductCard({ product }) {

    return (
        <article className="flex flex-col w-full max-w-[295px] bg-white lg:max-w-[183px]">
            {/* Product Image */}
            <img src={product.image} alt={product.title} className="w-full h-90 object-cover lg:h-[238px]" />
            {/* Product Details */}
            <div className="flex flex-col items-center gap-2.5 pt-[25px] px-[25px] pb-[35px] w-full lg:px-3">
                <h3 className="text-base font-bold leading-6 tracking-[0.1px] text-text">{product.title}</h3>
                <p className="text-sm font-bold leading-6 tracking-[0.2px] text-secondary text-center">{product.category}</p>
                {/* Product Prices */}
                <div className="flex items-center gap-[5px] py-[5px]">
                    <span className="text-base font-bold leading-6 tracking-[0.1px] text-[#BDBDBD]">${product.originalPrice}</span>
                    <span className="text-base font-bold leading-6 tracking-[0.1px] text-[#23856D]">${product.discountedPrice}</span>
                </div>
            </div>
        </article>
    )
}