import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import grayChair from "../assets/product-detail/gallery/gray-chair.webp";
import yellowArmchair from "../assets/product-detail/gallery/yellow-armchair.webp";

const productImages = [
    {
        id: 1,
        image: grayChair,
        alt: "Gray Chair",
    },
    {
        id: 2,
        image: yellowArmchair,
        alt: "Yellow Armchair",
    },
];

export default function ProductGallery() {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    return (
        <div className="flex flex-col w-full max-w-87 md:max-w-126.5 min-w-0 gap-10.5 lg:gap-5.25 rounded-[5px]">

            {/* Main Slider */}
            <Swiper
                modules={[Navigation, Thumbs]}
                navigation
                slidesPerView={1}
                initialSlide={1}
                thumbs={{
                    swiper: thumbsSwiper && !thumbsSwiper.destroyed
                        ? thumbsSwiper
                        : null,
                }}
                className="
                    w-full aspect-[348/277]
                    lg:aspect-[506/450]
                    rounded-[5px] overflow-hidden

                    [&_.swiper-button-prev]:text-white!
                    [&_.swiper-button-next]:text-white!

                    [&_.swiper-button-prev]:w-6!
                    [&_.swiper-button-next]:w-6!
                    [&_.swiper-button-prev]:h-[44.47px]!
                    [&_.swiper-button-next]:h-[44.47px]!

                    [&_.swiper-button-prev]:left-10!
                    [&_.swiper-button-next]:right-8.75!

                    [&_.swiper-button-prev]:top-[42.79%]!
                    [&_.swiper-button-next]:top-[42.96%]!

                    lg:[&_.swiper-button-prev]:top-[57.45%]!
                    lg:[&_.swiper-button-next]:top-[57.56%]!

                    [&_.swiper-button-prev]:mt-0!
                    [&_.swiper-button-next]:mt-0!

                    [&_.swiper-button-prev_svg]:stroke-white
                    [&_.swiper-button-next_svg]:stroke-white
                    [&_.swiper-button-prev_svg]:stroke-1
                    [&_.swiper-button-next_svg]:stroke-1

                    [&_.swiper-button-disabled]:opacity-100!

                    [--swiper-navigation-size:44.47px]
                    [--swiper-navigation-color:#ffffff]
                "
            >
                {productImages.map((product) => (
                    <SwiperSlide
                        key={product.id}
                        className="w-full h-full"
                    >
                        <img
                            src={product.image}
                            alt={product.alt}
                            className="w-full h-full object-cover"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Thumbnails */}
            <Swiper
                modules={[Thumbs]}
                onSwiper={setThumbsSwiper}
                watchSlidesProgress
                slidesPerView="auto"
                spaceBetween={19}
                className="
                    w-full
                    [&_.swiper-slide]:opacity-50
                    [&_.swiper-slide-thumb-active]:opacity-100
                "
            >
                {productImages.map((product) => (
                    <SwiperSlide
                        key={product.id}
                        className="w-25!"
                    >
                        <img
                            src={product.image}
                            alt={product.alt}
                            className="w-25 h-18.75 object-cover cursor-pointer"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
}