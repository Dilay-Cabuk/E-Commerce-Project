import Breadcrumb from "./Breadcrumb";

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
                    <Breadcrumb />
                </div>
            </div>
        </section>
    )
}