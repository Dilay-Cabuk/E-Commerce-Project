import { Link } from "react-router-dom";
import heroImage from "../assets/home/new-collection-hero.png";

export default function NewCollection() {

    return (
        <section className="flex flex-col items-center mx-[13px] pt-20 rounded-[20px] gap-[66px] overflow-hidden
	              bg-[linear-gradient(90deg,#96E9FB_0%,#ABECD6_100%)]">
            <div className="flex flex-col items-center text-center gap-[32.783px]">
                <p className="text-base font-bold leading-6 tracking-[0.1px] text-[#2A7CC7]">SUMMER 2020</p>
                <h1 className="max-w-[268px] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-text">NEW COLLECTION</h1>
                <p className="max-w-[291px] text-xl font-normal leading-[30px] tracking-[0.2px] 	text-secondary">We know how large objects will act, but things on a small scale.</p>
                <Link to="/shop" className="bg-[#23A6F0] text-white text-2xl font-bold leading-8 tracking-[0.1px] py-[15px] px-10 rounded-[5px]">SHOP NOW</Link>
            </div>
            <div className="flex justify-center items-center w-full relative max-w-[388px] aspect-[388/382]">
                <div className="absolute 	w-[75.87%] aspect-square left-[9.63%] top-[10.58%] bg-white rounded-full z-0"></div>
                <img src={heroImage} alt="Summer 2020 collection" className="absolute w-[129%] max-w-none h-[91.6%] -left-[19.6%] top-[20.7%] z-10"/>
                <div className="absolute w-[12.13%] aspect-square left-[0.47%] top-[12.48%] bg-white rounded-full z-20"></div>
                <div className="absolute w-[4.74%] aspect-square left-[87.37%] top-[50.01%] bg-white rounded-full z-20"></div>
                <div className="absolute w-[2.32%] aspect-square left-[90.90%] top-[29.96%] bg-[#977DF4] rounded-full z-20"></div>
                <div className="absolute w-[2.32%] aspect-square left-[4.22%] top-[75.65%] bg-[#977DF4] rounded-full z-20" ></div>
            </div>
        </section>
    )
}