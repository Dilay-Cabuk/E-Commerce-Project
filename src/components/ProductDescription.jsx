import pinkChair from "../assets/product-detail/description/pink-chair.jpg";
import { ChevronRight } from "lucide-react";

const descriptionText =
    "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.";

const paragraphs = [1, 2, 3];

const featureTitle = "the quick fox jumps over";

const featureText = "the quick fox jumps over the lazy dog";

const featureGroups = [
    {
        id: 1,
        items: [1, 2, 3, 4],
    },
    {
        id: 2,
        items: [1, 2, 3],
    },
];


export default function ProductDescription() {
    return (
        <section className="w-full bg-white">

            {/* Description Tabs */}
            <div className="relative flex items-center justify-center w-full h-22.75">
                <div
                    className="flex items-center w-full max-w-96.25 lg:max-w-none lg:justify-center
                    text-sm font-bold leading-6 tracking-[0.2px] text-[#737373] text-center
                    max-[385px]:px-2 lg:pr-0.75
                    *:flex *:items-center *:justify-center *:h-18 *:whitespace-nowrap
                    max-[385px]:text-xs max-[385px]:tracking-normal
                    max-[385px]:justify-between max-[385px]:*:w-auto"
                >
                    <span className="w-24.5 font-semibold underline lg:no-underline">
                        Description
                    </span>

                    <span className="w-44.25 lg:ml-[39.5px]">
                        Additional Information
                    </span>

                    <span className="w-27.5 gap-2 lg:ml-[30.5px] max-[385px]:gap-1">
                        Reviews
                        <span className="text-[#23856D]">(0)</span>
                    </span>
                </div>

                <hr className="hidden lg:block absolute bottom-1.25 w-full max-w-262.25 border-t border-[#ECECEC]" />
            </div>

            {/* Description Content */}
            <div className="flex flex-col lg:flex-row items-start w-[calc(100%-2rem)] max-w-83 lg:max-w-264 mx-auto gap-7.5 pt-6 lg:pt-10.25 pb-5 lg:pb-3.25 lg:max-[68rem]:gap-4">

                {/* Description Image */}
                <div className="relative w-full max-w-83 h-73 lg:h-98 lg:flex-1 min-w-0">
                    <div className="absolute top-0 left-0.75 w-[97.89%] h-70.5 lg:h-95.5 bg-[#C4C4C4]/20 rounded-[5.62379px]"></div>

                    <img
                        src={pinkChair}
                        alt="Pink chair beside a table in a modern interior"
                        className="relative w-[96.69%] lg:w-[95.18%] h-67.75 lg:h-93 object-cover object-center rounded-[5.38554px]"
                    />
                </div>

                {/* Description Text */}
                <div className="flex flex-col w-full max-w-83 lg:flex-1 min-w-0 gap-7.5 pt-6.25 lg:pt-0 pb-6.25">
                    <h3 className="text-2xl font-bold leading-8 tracking-[0.1px] text-[#252B42]">
                        {featureTitle}
                    </h3>

                    <div className="flex flex-col gap-5 text-sm font-medium leading-5 tracking-[0.2px] text-[#737373]">
                        {paragraphs.map((paragraph) => (
                            <p key={paragraph}>{descriptionText}</p>
                        ))}
                    </div>
                </div>
                {/* Description Features */}
                <div className="flex flex-col w-full max-w-83 lg:flex-1 min-w-0 gap-6.25">

                    {featureGroups.map((group) => {

                        return (
                            <div className="flex flex-col gap-7.5" key={group.id}>
                                <h3 className="text-2xl font-bold leading-8 tracking-[0.1px] text-[#252B42]">{featureTitle}</h3>
                                <ul className="flex flex-col gap-2.5 text-sm font-bold leading-6 tracking-[0.2px] text-[#737373]">
                                    {group.items.map((item) => {

                                        return (
                                            <li className="flex items-start gap-5" key={item}>
                                                <ChevronRight className="w-2.25 h-4 shrink-0" viewBox="8 5 8 14" strokeWidth={1.2} aria-hidden="true" />
                                                <span className="text-balance">{featureText}</span>
                                            </li>
                                        )
                                    })}

                                </ul>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
}