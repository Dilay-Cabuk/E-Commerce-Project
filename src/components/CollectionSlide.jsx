import { Link } from "react-router-dom";



export default function CollectionSlide({ slide }) {
    return (
        <section className="flex flex-col items-center mx-[13px] pt-20 rounded-[20px] gap-[66px] overflow-hidden
            bg-[linear-gradient(90deg,#96E9FB_0%,#ABECD6_100%)]
            lg:flex-row lg:w-[89.722%] lg:max-w-[1292px] lg:h-[min(43.1944vw,622px)]
            lg:relative lg:right-[min(1.04vw,15px)] lg:mx-auto lg:mt-[42px]
            lg:pt-0 lg:gap-0 lg:overflow-visible">

            {/* Collection Content */}
            <div className="flex flex-col items-center text-center gap-[32.783px]
                lg:w-[42.42%] lg:ml-[9.79%] lg:items-start lg:text-left
                lg:gap-[30px] lg:shrink-0">

                <p className="text-base font-bold leading-6 tracking-[0.1px] text-[#2A7CC7]">
                    {slide.season}
                </p>

                <h1 className="max-w-[268px] text-[40px] font-bold leading-[50px]
                    tracking-[0.2px] text-text lg:max-w-none
                    lg:text-[clamp(40px,4.03vw,58px)] lg:leading-[80px]
                    lg:whitespace-nowrap">
                    {slide.title}
                </h1>

                <p className="max-w-[291px] text-xl font-normal leading-[30px]
                    tracking-[0.2px] text-secondary lg:max-w-[376px]">
                    {slide.description}
                </p>

                {/* Shop Button */}
                <Link
                    to={slide.to}
                    className="bg-[#23A6F0] text-white text-2xl font-bold leading-8
                        tracking-[0.1px] py-[15px] px-10 rounded-[5px] max-[360px]:px-6"
                >
                    {slide.buttonText}
                </Link>

            </div>

            {/* Collection Visual */}
            <div className="flex justify-center items-center w-full relative
                max-w-[388px] aspect-[388/382] lg:max-w-none lg:w-[53.95%]
                lg:aspect-[697/619] lg:shrink-0 lg:self-end lg:overflow-hidden">

                {/* Background Circle */}
                <div className="absolute w-[75.87%] aspect-square left-[9.63%]
                    top-[10.58%] bg-white rounded-full z-0
                    lg:w-[71.72%] lg:left-[18.5%] lg:-top-[1.94%]">
                </div>

                {/* Hero Image */}
                <img
                    src={slide.image}
                    alt={slide.title}
                    className={`absolute z-10 max-w-none
                    ${slide.id === 1
                            ? "w-[129%] h-[91.6%] -left-[19.6%] top-[20.7%] lg:w-[121.8%] lg:-left-[11.3%] lg:top-[9.7%] lg:h-auto"
                            : "w-full h-full bottom-0 left-0 object-contain object-bottom"
                        }`}
                />

                {/* Decorative Circles - White */}
                <div className="absolute w-[12.13%] aspect-square left-[0.47%]
                    top-[12.48%] bg-white rounded-full z-20
                    lg:w-[11.47%] lg:left-[9.85%] lg:top-[0.06%]">
                </div>

                <div className="absolute w-[4.74%] aspect-square left-[87.37%]
                    top-[50.01%] bg-white rounded-full z-20
                    lg:w-[4.48%] lg:left-[92%] lg:top-[39.38%]">
                </div>

                {/* Decorative Circles - Purple */}
                <div className="absolute w-[2.32%] aspect-square left-[90.90%]
                    top-[29.96%] bg-[#977DF4] rounded-full z-20
                    lg:w-[2.19%] lg:left-[95.33%] lg:top-[18.37%]">
                </div>

                <div className="absolute w-[2.32%] aspect-square left-[4.22%]
                    top-[75.65%] bg-[#977DF4] rounded-full z-20
                    lg:w-[2.19%] lg:left-[13.4%] lg:top-[66.26%]">
                </div>

            </div>
        </section>
    );
}