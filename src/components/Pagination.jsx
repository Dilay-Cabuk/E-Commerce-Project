




// Product Pagination
export default function Pagination() {

    return (
        <nav aria-label="Product pagination" className="flex justify-center w-full px-4 pt-12 pb-20 lg:pb-12">
            <div className="flex items-center w-full max-w-[313px] h-[74px] border border-[#BDBDBD] rounded-[7px] overflow-hidden shadow-[0_2px_4px_rgba(0,0,0,0.1)] text-sm font-bold leading-6 tracking-[0.2px]">
                {/* Pagination Controls */}
                <button type="button" disabled className="flex items-center justify-center h-full
                w-[83px] bg-[#F3F3F3] text-[#BDBDBD] border-r border-[#BDBDBD]">First</button>

                <button type="button" className="flex items-center justify-center h-full
                w-[46px] bg-white text-[#23A6F0] border-r border-[#E9E9E9]">1</button>

                <button type="button" aria-current="page" className="flex items-center justify-center h-full
                w-[49px] bg-[#23A6F0] text-white">2</button>

                <button type="button" className="flex items-center justify-center h-full 
                w-[49px] bg-white text-[#23A6F0] border-r border-[#E9E9E9]">3</button>

                <button type="button" className="flex items-center justify-center h-full
                w-[84px] bg-white text-[#23A6F0]">Next</button>
            </div>
        </nav>
    )
}