import ProductCard from "./ProductCard";

import pinkPlate from "../assets/product-detail/bestsellers/pink-plate.webp";
import blackBowl from "../assets/product-detail/bestsellers/black-bowl.webp";
import silverware from "../assets/product-detail/bestsellers/silverware.webp";
import coffeeCups from "../assets/product-detail/bestsellers/coffee-cups.webp";
import greenPlate from "../assets/product-detail/bestsellers/green-plate.webp";
import woodenChair from "../assets/product-detail/bestsellers/wooden-chair.webp";

// Shared Product Details

const productDetails = {
    title: "Graphic Design",
    category: "English Department",
    originalPrice: "16.48",
    discountedPrice: "6.48",
};

// Bestseller Products

const products = [
    {
        id: 1,
        image: pinkPlate,
        alt: "Pink plate with gold cutlery",
    },
    {
        id: 2,
        image: blackBowl,
        alt: "Black bowl and clear glasses",
    },
    {
        id: 3,
        image: silverware,
        alt: "Fork and spoon on a white plate",
    },
    {
        id: 4,
        image: coffeeCups,
        alt: "Stacked coffee cups",
    },
    {
        id: 5,
        image: greenPlate,
        alt: "Green plate on a marble table",
    },
    {
        id: 6,
        image: woodenChair,
        alt: "Wooden chair with a cushioned seat",
    },
    {
        id: 7,
        image: pinkPlate,
        alt: "Pink plate with gold cutlery",
    },
    {
        id: 8,
        image: blackBowl,
        alt: "Black bowl and clear glasses",
    },
];

export default function ProductDetailBestsellers() {

    return (
        <section
            aria-labelledby="detail-bestsellers-title"
            className="w-full bg-[#FAFAFA] px-4 pt-12 pb-12 lg:pb-12.5"
        >
            <div className="w-full max-w-87 lg:max-w-[1048.5px] mx-auto
                min-[1155px]:relative min-[1155px]:left-9.25">

                {/* Bestseller Heading */}
                <h2
                    id="detail-bestsellers-title"
                    className="w-full max-w-82.75 mx-auto text-center
                    text-2xl font-bold leading-8 tracking-[0.1px] text-text
                    lg:max-w-none lg:pl-0.75 lg:text-left"
                >
                    BESTSELLER PRODUCTS
                </h2>

                {/* Divider */}
                <hr className="mx-auto mt-5.75 mb-6 max-w-82.75
                    border-t border-[#ECECEC]
                    lg:mt-6 lg:max-w-260.5 lg:border-t-2"
                />

                {/* Bestseller Cards */}
                <div className="flex flex-col items-center w-full max-w-82.75
                    mx-auto gap-7.5 overflow-hidden
                    lg:max-w-none lg:flex-row lg:flex-wrap
                    lg:items-start lg:justify-between lg:overflow-visible
                    lg:gap-x-0 lg:gap-y-6">

                    {products.map((product, index) => (
                        <div
                            key={product.id}
                            className={`w-full min-[380px]:w-87
                                lg:w-[calc((100%-90px)/4)] lg:max-w-59.75
                                ${index >= 4 ? "hidden lg:block" : ""}
                            `}
                        >
                            <ProductCard
                                product={{ ...productDetails, ...product }}
                                variant="detail"
                            />
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}