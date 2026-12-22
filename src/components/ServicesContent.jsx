import { FaBookReader } from "react-icons/fa";
import { BookOpenText, TrendingUp } from "lucide-react";

// Services Data

const services = [
    {
        id: 1,
        icon: FaBookReader,
        title: "Easy Wins",
        description: "Get your best looking smile now!"
    },
    {
        id: 2,
        icon: BookOpenText,
        title: "Concrete",
        description: "Defalcate is most focused in helping you discover your most beautiful smile"
    },
    {
        id: 3,
        icon: TrendingUp,
        title: "Hack Growth",
        description: "Overcame any hurdle or any other problem."
    },
];



export default function ServicesContent() {

    return (
        <section className="flex flex-col items-center w-full max-w-[1050px] mx-auto py-20 gap-20">
            {/* Services Header */}
            <div className="flex flex-col items-center text-center gap-2.5 max-w-[246px] lg:max-w-none">
                <p className="text-xl font-normal leading-[30px] tracking-[0.2px] text-secondary">Featured Products</p>
                <h2 className="text-2xl font-bold leading-8 tracking-[0.1px] text-text">THE BEST SERVICES</h2>
                <p className="text-sm font-normal leading-5 tracking-[0.2px] text-secondary">Problems trying to resolve the conflict between</p>
            </div>
            {/* Service Cards */}
            <div className="flex flex-col items-center gap-[30px] w-full lg:flex-row lg:justify-center lg:items-start">
                {services.map((service) => {
                    const Icon = service.icon;
                    return (
                        <article className="flex flex-col items-center text-center gap-5 px-10 py-[35px] w-full max-w-[315px]" key={service.id}>
                            <Icon className="w-18 h-18 text-[#23A6F0]" />
                            <h3 className="text-2xl font-bold leading-8 tracking-[0.1px] text-text">{service.title}</h3>
                            <p className="max-w-[225px] text-sm font-normal leading-5 tracking-[0.2px] text-secondary">{service.description}</p>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}