import CollectionSlide from "./CollectionSlide";
import heroImage from "../assets/home/new-collection-hero.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import summerSale from "../assets/home/summer-sale.webp";
import newArrivals from "../assets/home/new-arrivals.webp";


// Collection Slides Data

const collectionSlides = [
    {
        id: 1,
        season: "SUMMER 2020",
        title: "NEW COLLECTION",
        description: "We know how large objects will act, but things on a small scale.",
        buttonText: "SHOP NOW",
        to: "/shop",
        image: heroImage,
    },
    {
        id: 2,
        season: "SUMMER 2020",
        title: "SUMMER SALE",
        description: "Discover our latest styles and enjoy special summer offers.",
        buttonText: "EXPLORE NOW",
        to: "/shop",
        image: summerSale,
    },
    {
        id: 3,
        season: "SUMMER 2020",
        title: "NEW ARRIVALS",
        description: "Explore fresh styles designed for your everyday wardrobe.",
        buttonText: "DISCOVER NOW",
        to: "/shop",
        image: newArrivals,
    },
];

export default function NewCollection() {

    return (
        <Swiper
            modules={[Navigation, Pagination, A11y, Autoplay]}
            slidesPerView={1}
            spaceBetween={0}
            className="w-full
    max-lg:[&_.swiper-button-prev]:hidden!
    max-lg:[&_.swiper-button-next]:hidden! 
    lg:[--swiper-navigation-size:32px] 
    lg:[--swiper-navigation-color:#23A6F0]
    [--swiper-pagination-color:#23A6F0]"

            loop={true}
            speed={600}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            }}
        >
            {collectionSlides.map((slide) => {
                return (
                    <SwiperSlide
                        key={slide.id}>
                        <CollectionSlide
                            slide={slide} />
                    </SwiperSlide>
                )
            })}
        </Swiper>
    );
}

