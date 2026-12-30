import hooli from "../assets/home/brands/hooli.svg";
import lyft from "../assets/home/brands/lyft.svg";
import piedPiper from "../assets/home/brands/pied-piper.svg";
import stripe from "../assets/home/brands/stripe.svg";
import aws from "../assets/home/brands/aws.svg";
import reddit from "../assets/home/brands/reddit.svg";

// Brand Logo Data

const brands = [
    {
        name: "Hooli",
        src: hooli,
        className: "w-[149px] h-[50px] lg:w-[103px] lg:h-[34px]"
    },
    {
        name: "Lyft",
        src: lyft,
        className: "w-[139px] h-[99px] lg:w-[83px] lg:h-[59px]"
    },
    {
        name: "Pied Piper",
        src: piedPiper,
        className: "w-[149px] h-[109px] lg:w-[102px] lg:h-[75px]"
    },
    {
        name: "Stripe",
        src: stripe,
        className: "w-[149px] h-[60px] lg:w-[103px] lg:h-[42px]"
    },
    {
        name: "AWS",
        src: aws,
        className: "w-[153px] h-[92px] lg:w-[104px] lg:h-[62px]"
    },
    {
        name: "Reddit",
        src: reddit,
        className: "w-[149px] h-[142px] lg:w-[76px] lg:h-[72px]"
    }
];

export default function BrandLogos({ variant = "home" }) {

    const hasGrayBackground = variant === "shop" || variant === "detail";

    return (
        <section className={`w-full ${hasGrayBackground ? "bg-[#FAFAFA]" : "bg-white"}`}>

            <div className="flex flex-col items-center gap-15 pt-40 pb-[161px] w-full
                lg:flex-row lg:max-w-[1054px] lg:mx-auto lg:gap-[30px] lg:py-[50px]">

                {/* Brand Logos */}

                {brands.map((brand) => {
                    return (
                        <div
                            className="flex justify-center items-center lg:flex-1"
                            key={brand.name}
                        >
                            <img
                                src={brand.src}
                                alt={brand.name}
                                className={brand.className}
                            />
                        </div>
                    );
                })}

            </div>
        </section>
    );
}