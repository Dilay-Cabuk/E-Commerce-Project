import { Star, Heart, ShoppingCart, Eye } from "lucide-react";

export default function ProductInfo() {
    return (
        <div className="flex flex-col w-full min-w-0 px-0 min-[400px]:px-6 pt-10 pb-18 lg:pl-[58px] lg:pr-0 lg:pt-3 lg:pb-0">

            <h2 className="text-xl leading-[30px] font-medium tracking-[0.2px] text-[#252B42]">
                Floating Phone
            </h2>

            <div className="mt-3 flex items-center gap-2.5">

                <div className="flex items-center gap-2">
                    <Star className="size-[19px] text-[#F3CD03] fill-[#F3CD03]" />
                    <Star className="size-[19px] text-[#F3CD03] fill-[#F3CD03]" />
                    <Star className="size-[19px] text-[#F3CD03] fill-[#F3CD03]" />
                    <Star className="size-[19px] text-[#F3CD03] fill-[#F3CD03]" />
                    <Star className="size-[19px] text-[#F3CD03] fill-none" />
                </div>

                <p className="text-sm leading-6 font-bold tracking-[0.2px] text-[#737373]">
                    10 Reviews
                </p>

            </div>

            <div className="mt-5 flex flex-col">

                <p className="text-2xl leading-8 font-bold tracking-[0.1px] text-[#252B42]">
                    $1,139.33
                </p>

                <p className="mt-[5px] flex items-center gap-1.5 text-sm leading-6 font-bold tracking-[0.2px]">
                    <span className="text-[#737373]">
                        Availability :
                    </span>

                    <span className="text-[#23A6F0]">
                        In Stock
                    </span>
                </p>

                <p className="mt-8 w-full max-w-[280px] lg:max-w-[464px] text-sm leading-5 font-medium tracking-[0.2px] text-[#858585]">
                    Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
                </p>

                <hr className="mt-4 lg:mt-[26px] ml-[5px] lg:ml-0 w-[calc(100%-5px)] lg:w-full max-w-[283px] lg:max-w-[445px] border-t border-[#BDBDBD]" />

            </div>

            <div className="mt-[19px] lg:mt-[29px] flex items-center gap-2.5">

                <button
                    type="button"
                    className="bg-[#23A6F0] size-7.5 rounded-full"
                    aria-label="Select blue color"
                />

                <button
                    type="button"
                    className="bg-[#2DC071] size-7.5 rounded-full"
                    aria-label="Select green color"
                />

                <button
                    type="button"
                    className="bg-[#E77C40] size-7.5 rounded-full"
                    aria-label="Select orange color"
                />

                <button
                    type="button"
                    className="bg-[#252B42] size-7.5 rounded-full"
                    aria-label="Select navy color"
                />

            </div>

            <div className="mt-12 lg:mt-[67px] flex items-start gap-2.5 w-full max-w-[298px]">

                <button
                    type="button"
                    className="w-37 min-w-0 h-11 rounded-[5px] bg-[#23A6F0] text-white text-sm leading-6 font-bold tracking-[0.2px]"
                >
                    Select Options
                </button>

                <button
                    type="button"
                    className="size-10 shrink-0 rounded-full border border-[#E8E8E8] bg-white flex items-center justify-center"
                    aria-label="Add to favorites"
                >
                    <Heart className="size-[18px] text-[#252B42] stroke-[1.5]" />
                </button>

                <button
                    type="button"
                    className="size-10 shrink-0 rounded-full border border-[#E8E8E8] bg-white flex items-center justify-center"
                    aria-label="Add to cart"
                >
                    <ShoppingCart className="size-5 text-[#252B42] stroke-[1.5]" />
                </button>

                <button
                    type="button"
                    className="size-10 shrink-0 rounded-full border border-[#E8E8E8] bg-white flex items-center justify-center"
                    aria-label="Quick view"
                >
                    <Eye className="size-4 text-black" />
                </button>

            </div>

        </div>
    );
}