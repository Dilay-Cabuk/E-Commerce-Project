import product01 from "../assets/home/products/product-01.webp";
import product02 from "../assets/home/products/product-02.webp";
import product03 from "../assets/home/products/product-03.webp";
import product04 from "../assets/home/products/product-04.webp";
import product05 from "../assets/home/products/product-05.webp";
import product07 from "../assets/home/products/product-07.webp";
import product08 from "../assets/home/products/product-08.webp";
import product09 from "../assets/home/products/product-09.webp";
import ProductCard from "./ProductCard";

// Bestseller Products Data

const bestsellerProducts = [
    {
        id: 1,
        title: "Graphic Design",
        category: "English Department",
        image: product01,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 2,
        title: "Graphic Design",
        category: "English Department",
        image: product02,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 3,
        title: "Graphic Design",
        category: "English Department",
        image: product03,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 4,
        title: "Graphic Design",
        category: "English Department",
        image: product04,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 5,
        title: "Graphic Design",
        category: "English Department",
        image: product05,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 6,
        title: "Graphic Design",
        category: "English Department",
        image: product01,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 7,
        title: "Graphic Design",
        category: "English Department",
        image: product07,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 8,
        title: "Graphic Design",
        category: "English Department",
        image: product08,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 9,
        title: "Graphic Design",
        category: "English Department",
        image: product09,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 10,
        title: "Graphic Design",
        category: "English Department",
        image: product03,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
];




export default function BestsellerProducts() {

    return (
        <section className="flex flex-col items-center w-full py-20 gap-6">
            {/* Bestseller Products Header */}
            <div className="flex flex-col items-center text-center gap-2.5">
                <p className="hidden lg:block text-xl font-normal leading-[30px] tracking-[0.2px] text-secondary">Featured Products</p>
                <h2 className="max-w-[239px] text-2xl font-bold leading-8 tracking-[0.1px] text-text lg:max-w-none">BESTSELLER PRODUCTS</h2>
                <p className="max-w-[261px] text-sm font-normal leading-5 tracking-[0.2px] text-secondary lg:max-w-none">Problems trying to resolve the conflict between</p>

            </div>
            {/* Bestseller Product Cards */}
            <div className="flex flex-col items-center gap-[30px] w-full max-w-[295px]
            lg:flex-row lg:flex-wrap lg:max-w-[1035px] lg:justify-center lg:gap-x-[30px] lg:gap-y-[15px] ">
                {bestsellerProducts.map((product, index) => {
                    return (
                        <div className={`w-full lg:w-[calc((100%-120px)/5)] ${index >= 5 ? "hidden lg:block" : "block"}`} key={product.id}>
                            <ProductCard
                                product={product} />
                        </div>
                    );
                })}
            </div>
            {/* Load More Products Button */}
            <button type="button" className="flex justify-center items-center px-10 py-[15px] border border-[#23A6F0] rounded-[5px] text-sm font-bold leading-[22px] tracking-[0.2px] text-[#23A6F0]">LOAD MORE PRODUCTS</button>
        </section>
    )
}




