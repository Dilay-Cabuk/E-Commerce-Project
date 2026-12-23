import { LayoutGrid, List, ChevronDown } from "lucide-react";




export default function ShopFilter() {

    return (
        <section className="flex justify-center w-full bg-white px-4">
            {/* Shop Filter */}
            <div className="flex flex-col items-center w-full gap-6 py-6 lg:flex-row lg:justify-between lg:max-w-[1049px] lg:gap-0">
                {/* Product Results Count */}
                <p className="text-sm font-bold leading-6 tracking-[0.2px] text-secondary">Showing all 12 results</p>
                <div className="flex items-center gap-[15px] px-px">
                    {/* View Options */}
                    <p className="text-sm font-bold leading-6 tracking-[0.2px] text-secondary">Views:</p>
                    <div className="flex items-center gap-[15px]">
                        <button type="button" aria-label="Grid view" className="flex items-center justify-center size-[46px] border border-[#ECECEC] rounded-[5px]">
                            <LayoutGrid aria-hidden="true" className="size-4 text-text" />
                        </button>
                        <button type="button" aria-label="List view" className="flex items-center justify-center size-[46px] border border-[#ECECEC] rounded-[5px]">
                            <List aria-hidden="true" className="size-4 text-secondary" />
                        </button>
                    </div>
                </div>
                {/* Sorting and Filter Controls */}
                <div className="flex items-center gap-[15px] px-px">
                    <div className="relative flex items-center w-[141px] h-[50px] bg-[#F9F9F9] border border-[#DDDDDD] rounded-[5px]">
                        <select className="w-full h-full appearance-none bg-transparent text-sm text-secondary pl-[17px] pr-[42px] tracking-[0.2px]" aria-label="Sort products">
                            <option value="popularity">Popularity</option>
                        </select>
                        <ChevronDown className="absolute right-[23px] size-6 text-secondary pointer-events-none" aria-hidden="true" />
                    </div>
                    <button type="button" className="flex items-center justify-center w-[94px] h-[50px] bg-[#23A6F0] rounded-[5px] text-white text-sm font-bold leading-6 tracking-[0.2px]">Filter</button>
                </div>
            </div>
        </section>
    )
}