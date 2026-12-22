import { Heart, ShoppingCart, Eye, Clock, ChartArea, ChevronRight, Star, Download, ChartSpline } from "lucide-react";


// Post Card

export default function PostCard({ post }) {

    return (
        <article className="flex flex-col w-full max-w-[330px] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.1)] lg:flex-row lg:max-w-[501px] lg:shadow-none">
            {/* Responsive Post Image */}
            <div className="relative w-full h-75 overflow-hidden lg:w-[209px] lg:h-[404px] lg:shrink-0">
                <picture className="block w-full h-full">
                    <source media="(min-width: 64rem)" srcSet={post.desktopImage} />
                    <img src={post.mobileImage} alt="" className="w-full h-full object-cover" />
                </picture>
                {/* Post Badge */}
                <div className="absolute top-5 left-5 flex items-center px-2.5 h-6 bg-[#E74040] rounded-[3px] text-white text-sm font-bold leading-6 tracking-[0.2px] shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
                    <span className="lg:hidden">NEW</span>
                    <span className="hidden lg:inline">Sale</span>
                </div>
                {/* Desktop Product Action Buttons */}
                <div className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center gap-2.5">

                    <button type="button" aria-label="Add to favorites" className="flex justify-center items-center w-10 h-10 rounded-full bg-white">
                        <Heart className="w-5 h-5 text-text" />
                    </button>

                    <button type="button" aria-label="Add to cart" className="flex justify-center items-center w-10 h-10 rounded-full bg-white">
                        <ShoppingCart className="w-5 h-5 text-text" />
                    </button>

                    <button type="button" aria-label="View product" className="flex justify-center items-center w-10 h-10 rounded-full bg-white">
                        <Eye className="w-5 h-5 text-black" />
                    </button>
                </div>
            </div>
            {/* Mobile Post Content */}
            <div className="flex flex-col items-start gap-2.5 w-full pt-[25px] px-[25px] pb-[35px] lg:hidden">
                <div className="flex items-center gap-[15px] text-xs font-normal leading-4 tracking-[0.2px] text-secondary">
                    <span className="text-[#8EC2F2]">Google</span>
                    <span>Trending</span>
                    <span>New</span>
                </div>
                <h3 className="max-w-[247px] text-xl font-normal leading-[30px] tracking-[0.2px] text-text">{post.mobileTitle}</h3>
                <p className="text-sm font-normal leading-5 tracking-[0.2px] text-secondary">{post.description}</p>
                {/* Post Date and Comments */}
                <div className="flex justify-between items-center w-full py-[15px] text-xs font-normal leading-4 tracking-[0.2px] text-secondary">
                    <div className="flex items-center gap-[5px]">
                        <Clock className="w-4 h-4 text-[#23A6F0]" />
                        <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-[5px]">
                        <ChartArea className="w-4 h-4 text-[#23856D]" />
                        <span>{post.comments} comments</span>
                    </div>
                </div>
                {/* Learn More Button */}
                <button type="button" className="flex items-center gap-2.5 text-sm font-bold leading-6 tracking-[0.2px] text-secondary">Learn More
                    <ChevronRight className="w-4 h-4 text-[#23A6F0]" />
                </button>
            </div>
            {/* Desktop Post Content */}
            <div className="hidden lg:flex flex-col items-start gap-2.5 w-full pt-[25px] px-[25px] pb-[35px]">
                <div className="flex justify-between items-center w-full">
                    <span className="text-sm font-bold leading-6 tracking-[0.2px] text-[#23A6F0]">{post.category}</span>

                    <div className="flex items-center gap-[5px] p-[5px] bg-[#252B42] rounded-full">
                        <Star className="w-4 h-4 text-[#FFCE31] fill-[#FFCE31]" />
                        <span className="text-xs font-normal leading-4 tracking-[0.2px] text-white">{post.rating}</span>
                    </div>
                </div>
                {/* Product Details */}
                <h3 className="text-base font-bold leading-6 tracking-[0.1px] text-text">{post.desktopTitle}</h3>
                <p className="text-sm font-normal leading-5 tracking-[0.2px] text-secondary">{post.description}</p>
                <div className="flex items-center gap-2.5 text-secondary">
                    <Download className="w-4 h-4" />
                    <span className="text-sm font-bold leading-6 tracking-[0.2px]">{post.sales} Sales</span>
                </div>
                <div className="flex items-center gap-[5px] py-[5px] px-[3px] text-base font-bold leading-6 tracking-[0.1px]">
                    <span className="text-[#BDBDBD]">${post.originalPrice}</span>
                    <span className="text-[#23856D]">${post.discountedPrice}</span>
                </div>
                {/* Product Colors */}
                <div className="flex items-center gap-1.5 *:size-4 *:rounded-full">
                    <span className="bg-[#23A6F0]"></span>
                    <span className="bg-[#23856D]"></span>
                    <span className="bg-[#E77C40]"></span>
                    <span className="bg-[#252B42]"></span>
                </div>
                {/* Product Information */}
                <div className="flex justify-between items-center w-full py-[15px] text-xs font-normal leading-4 tracking-[0.2px] text-secondary *:flex *:items-center *:gap-[5px]">
                    <div>
                        <Clock className="size-4 text-[#23A6F0]" />
                        <span>22h...</span>
                    </div>
                    <div>
                        <ChartSpline className="size-4 text-[#E77C40]" />
                        <span>64 Lessons</span>
                    </div>
                    <div>
                        <ChartArea className="size-4 text-[#23856D]" />
                        <span>Progress</span>
                    </div>
                </div>
                {/* Learn More Button */}
                <button type="button" className="flex items-center gap-2.5 px-5 h-11 border border-[#23A6F0] rounded-full text-sm font-bold leading-6 tracking-[0.2px] text-[#23A6F0]">Learn More
                    <ChevronRight className="size-4" />
                </button>
            </div>
        </article>
    )
}