import ProductCard from "./ProductCard";

import product01 from "../assets/shop/products/product-01.webp";
import product02 from "../assets/shop/products/product-02.webp";
import product03 from "../assets/shop/products/product-03.webp";
import product03Mobile from "../assets/shop/products/product-03-mobile.webp";
import product05 from "../assets/shop/products/product-05.webp";
import product06 from "../assets/shop/products/product-06.webp";
import product07 from "../assets/shop/products/product-07.webp";
import product08 from "../assets/shop/products/product-08.webp";
import product09 from "../assets/shop/products/product-09.webp";
import product10 from "../assets/shop/products/product-10.webp";
import product11 from "../assets/shop/products/product-11.webp";
import product12 from "../assets/shop/products/product-12.webp";


// Shop Products Data

const shopProducts = [
    {
        id: 1,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product01,
        alt: "Man wearing a tan hooded jacket",
    },
    {
        id: 2,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product02,
        alt: "Woman wearing a gray sweater",
    },
    {
        id: 3,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product03,
        alt: "Woman wearing a yellow shirt and white trousers",
        mobileImage: product03Mobile,
        mobileAlt: "Man wearing a yellow patterned shirt",
    },
    {
        id: 4,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product03,
        alt: "Woman wearing a yellow shirt and white trousers",
        mobileImage: product03Mobile,
        mobileAlt: "Man wearing a yellow patterned shirt",
    },
    {
        id: 5,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product05,
        alt: "Man wearing a light gray jacket",
    },
    {
        id: 6,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product06,
        alt: "Man wearing a yellow puffer vest",
    },
    {
        id: 7,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product07,
        alt: "Man wearing a white patterned shirt",
    },
    {
        id: 8,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product08,
        alt: "Woman wearing a coral sweater",
    },
    {
        id: 9,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product09,
        alt: "Man wearing a black and lime green jacket",
    },
    {
        id: 10,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product10,
        alt: "Man wearing a black jacket over a pink hoodie",
    },
    {
        id: 11,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product11,
        alt: "Man wearing a navy patterned shirt",
    },
    {
        id: 12,
        title: "Graphic Design",
        category: "English Department",
        originalPrice: 16.48,
        discountedPrice: 6.48,
        image: product12,
        alt: "Woman wearing a brown jacket",
    },
];


export default function ShopProducts() {

    return (
        <section className="flex justify-center w-full bg-white px-4">
            {/* Shop Product Cards */}
            <div className="flex flex-col items-center w-full max-w-[328px] gap-[30px] pt-20
            	lg:flex-row lg:flex-wrap lg:justify-center lg:max-w-[1048px] lg:gap-x-[30px] lg:gap-y-12 lg:pt-12">
                    {shopProducts.map((product, index) => {
                        
                        return (
                            <div 
                            key={product.id}
                            className={`w-full lg:w-[calc((100%-90px)/4)] ${index >= 4 ? "hidden lg:block" : "block"}`}>
                                <ProductCard 
                                product={product}
                                variant="shop"/>
                            </div>
                        )
                    })}
            </div>
        </section>
    )
}