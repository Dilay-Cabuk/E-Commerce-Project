


export default function CategoryCard({ category }) {

    return (
        <section className="relative flex items-center justify-center w-full max-w-[332px] h-[300px] overflow-hidden lg:max-w-none lg:flex-1 lg:h-[223px]">
            <img src={category.image} alt={category.alt} className="absolute inset-0 w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-[#212121]/25"></div>
            <div className="relative z-10 flex flex-col items-center gap-2.5 text-white">
                <h2 className="text-base font-bold leading-6 tracking-[0.1px]">{category.title}</h2>
                <p className="text-sm font-bold leading-6 tracking-[0.2px] lg:leading-5 lg:font-normal">{category.itemCount} Items</p>
            </div>
        </section>
    )
}