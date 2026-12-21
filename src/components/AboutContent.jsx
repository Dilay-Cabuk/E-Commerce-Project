import aboutLeft from "../assets/home/about/about-left.webp";
import aboutRight from "../assets/home/about/about-right.webp";





export default function AboutContent() {

    return (
        <section className="flex flex-col items-center w-full max-w-[373px] mx-auto py-20 gap-[50px] lg:flex-row-reverse lg:max-w-[1050px] lg:gap-[90px]">
            {/* About Content Text */}
            <div className="flex flex-col items-start gap-4 w-full max-w-70 lg:max-w-[447px]">
                <p className="text-base font-bold leading-6 tracking-[0.1px] text-[#23A6F0]">Featured Products</p>
                <h2 className="max-w-70 text-balance text-[40px] font-bold leading-[50px] tracking-[0.2px] text-text lg:max-w-none">We love what we do</h2>
                <div className="flex flex-col gap-5 max-w-[258px] lg:max-w-[351px]
        text-sm font-normal leading-5 tracking-[0.2px] text-secondary">
                    <p>Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics.</p>
                    <p>Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics.</p>
                </div>
            </div>
            {/* About Content Images */}
            <div className="flex items-center w-full gap-3 lg:gap-4 lg:max-w-[513px]">
                <img src={aboutLeft} alt="Smiling woman wearing glasses and a striped sweater" className="w-[42.3%] aspect-[217/498] object-cover"/>
                <img src={aboutRight} alt="Smiling woman wearing headphones and a yellow jacket" className="w-[54.58%] aspect-[280/498] object-cover"/>
            </div>
        </section>
    )
}