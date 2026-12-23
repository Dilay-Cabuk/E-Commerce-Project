import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function ShopHeader() {

    return (
        <section className="flex flex-col items-center w-full py-6 bg-[#FAFAFA] lg:px-4">
            <div className="flex flex-col w-full gap-[30px] lg:flex-row lg:items-center lg:max-w-[1049px]">
                {/* Shop Title */}
                <div className="flex flex-col items-center w-full py-6 lg:w-[510px] lg:items-start lg:py-0">
                    <h1 className="text-2xl font-bold leading-8 tracking-[0.1px] text-text">Shop</h1>
                </div>

                {/* Breadcrumb */}
                <div className="flex flex-col items-center w-full gap-[5px] lg:w-[509px] lg:items-end">
                    <nav className="flex items-center gap-[15px] py-2.5 text-sm font-bold leading-6 tracking-[0.2px]" aria-label="Breadcrumb">
                        <Link to="/" className="text-text">Home</Link>
                        <ChevronRight className="w-5 h-5 text-[#BDBDBD] lg:w-6 lg:h-6" aria-hidden="true" />
                        <span className="text-secondary lg:text-[#BDBDBD]" aria-current="page">Shop</span>
                    </nav>
                </div>
            </div>
        </section>
    )
}