import { Link } from "react-router-dom";

// Reusable Product Card

export default function ProductCard({ product, variant = "home" }) {

    const isShop = variant === "shop";
    const isDetail = variant === "detail";
    const isWide = isShop || isDetail;

    const imageSizes = {
        home: "h-90 lg:h-[238px]",
        shop: "h-[427px] lg:h-[300px]",
        detail: "h-[427px] lg:h-70",
    };

    return (
        <article
            className={`flex flex-col w-full bg-white ${
                isWide
                    ? "max-w-87 lg:max-w-59.75"
                    : "max-w-[295px] lg:max-w-[183px]"
            }`}
        >
            <Link
                to={`/product/${product.id}`}
                className="flex flex-col w-full"
            >

                {/* Product Image */}
                {product.mobileImage && (
                    <img
                        src={product.mobileImage}
                        alt={product.mobileAlt || product.alt || product.title}
                        className="w-full h-[427px] object-cover lg:hidden"
                    />
                )}

                <img
                    src={product.image}
                    alt={product.alt || product.title}
                    className={`w-full object-cover
                        ${imageSizes[variant] ?? imageSizes.home}
                        ${product.mobileImage ? "hidden lg:block" : ""}
                    `}
                />

                {/* Product Details */}
                <div
                    className={`flex flex-col w-full gap-2.5 pt-6.25 px-6.25 pb-8.75
                        ${isDetail ? "items-start text-left" : "items-center"}
                        ${isWide ? "" : "lg:px-3"}
                    `}
                >
                    <h3 className="text-base font-bold leading-6 tracking-[0.1px] text-text">
                        {product.title}
                    </h3>

                    <p
                        className={`text-sm font-bold leading-6 tracking-[0.2px] text-secondary
                            ${isDetail ? "text-left" : "text-center"}
                        `}
                    >
                        {product.category}
                    </p>

                    {/* Product Prices */}
                    <div
                        className={`flex items-center gap-1.25 py-1.25
                            text-base font-bold leading-6 tracking-[0.1px]
                            ${isWide ? "px-0.75" : ""}
                        `}
                    >
                        <span className="text-[#BDBDBD]">
                            ${product.originalPrice}
                        </span>

                        <span className="text-[#23856D]">
                            ${product.discountedPrice}
                        </span>
                    </div>

                    {/* Product Colors */}
                    {isShop && (
                        <div className="flex items-center gap-1.5">
                            <span className="size-4 rounded-full bg-[#23A6F0]" />
                            <span className="size-4 rounded-full bg-[#23856D]" />
                            <span className="size-4 rounded-full bg-[#E77C40]" />
                            <span className="size-4 rounded-full bg-[#252B42] lg:bg-[#23856D]" />
                        </div>
                    )}

                </div>
            </Link>
        </article>
    );
}