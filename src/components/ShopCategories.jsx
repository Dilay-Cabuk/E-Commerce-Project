import CategoryCard from "./CategoryCard";

import category1 from "../assets/shop/categories/category-01.webp";
import category2 from "../assets/shop/categories/category-02.webp";
import category3 from "../assets/shop/categories/category-03.webp";
import category4 from "../assets/shop/categories/category-04.webp";
import category5 from "../assets/shop/categories/category-05.webp";

const categories = [
    {
        id: 1,
        title: "CLOTHS",
        itemCount: 5,
        image: category1,
        alt: "Woman wearing a black leather jacket",
    },
    {
        id: 2,
        title: "CLOTHS",
        itemCount: 5,
        image: category2,
        alt: "Woman carrying shopping bags against a blue background",
    },
    {
        id: 3,
        title: "CLOTHS",
        itemCount: 5,
        image: category3,
        alt: "Woman browsing clothes on a clothing rack",
    },
    {
        id: 4,
        title: "CLOTHS",
        itemCount: 5,
        image: category4,
        alt: "Two women wearing casual outfits",
    },
    {
        id: 5,
        title: "CLOTHS",
        itemCount: 5,
        image: category5,
        alt: "Two women wearing colorful summer outfits",
    },
]

export default function ShopCategories() {

    return (
        <section className="flex justify-center w-full bg-[#FAFAFA] px-4">
            <div className="flex flex-col items-center w-full max-w-[333px] gap-[15px] py-6 lg:flex-row lg:max-w-[1088px] lg:pt-0 lg:pb-12">
                {categories.map((category) => {
                    return (
                        <CategoryCard
                            key={category.id}
                            category={category}
                        />
                    )
                })}
            </div>
        </section>
    )
}