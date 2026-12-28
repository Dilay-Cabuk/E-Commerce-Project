

export default function ProductDescription() {

    return (
        <section className="w-full bg-white">
            <div className="relative flex items-center justify-center w-full h-22.75">
                <div className="flex items-center w-full max-w-96.25 lg:max-w-none lg:justify-center text-sm font-bold leading-6 tracking-[0.2px] text-[#737373] text-center max-[385px]:px-2 lg:pr-0.75 *:flex *:items-center *:justify-center *:h-18 *:whitespace-nowrap 
                max-[385px]:text-xs max-[385px]:tracking-normal max-[385px]:justify-between max-[385px]:*:w-auto">
                    <span className="w-24.5 font-semibold underline lg:no-underline">Description</span>
                    <span className="w-44.25 lg:ml-[39.5px]">Additional Information</span>
                    <span className="w-27.5 gap-2 lg:ml-[30.5px] max-[385px]:gap-1">Reviews
                        <span className="text-[#23856D]">(0)</span>
                    </span>
                </div>
                <hr className="hidden lg:block absolute bottom-1.25 w-full max-w-262.25 border-t border-[#ECECEC]" />
            </div>
        </section>
    )
}