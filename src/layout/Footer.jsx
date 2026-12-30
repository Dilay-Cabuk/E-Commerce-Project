import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";



// Shared Footer Links

const sharedLinks = [
    "About Us",
    "Carrier",
    "We are hiring",
    "Blog"
];

// Footer Links Data

const footerLinks = [
    {
        id: 1,
        title: "Company Info",
        links: sharedLinks,
    },
    {
        id: 2,
        title: "Legal",
        links: sharedLinks,
    },
    {
        id: 3,
        title: "Features",
        links: [
            "Business Marketing",
            "User Analytic",
            "Live Chat",
            "Unlimited Support"
        ],
    },
    {
        id: 4,
        title: "Resources",
        links: [
            "IOS & Android",
            "Watch a Demo",
            "Customers",
            "API"
        ],
    },
];



export default function Footer() {
    return (

        <footer className="w-full bg-white">
            {/* Footer Brand and Social Media */}
            <div className="w-full bg-[#FAFAFA] px-4">
                <div className="flex flex-col items-start w-full max-w-[325px] mx-auto py-10 gap-3 lg:flex-row lg:items-center lg:justify-between lg:max-w-[1050px]">
                    <Link to="/" className="flex items-center h-[58px] text-2xl font-bold leading-8 tracking-[0.1px] text-text">Bandage</Link>

                    <div className="flex items-center gap-5 text-[#23A6F0] *:size-6 lg:w-[236px] lg:justify-center">
                        <FaFacebook />
                        <FaInstagram />
                        <FaTwitter />
                    </div>
                </div>
            </div>
            {/* Footer Link Groups */}
            <div className="w-full px-4">
                <div className="flex flex-col items-start w-full max-w-[321px] mx-auto py-[70px] gap-[30px] lg:flex-row lg:max-w-[1050px] lg:py-[50px] lg:justify-between">
                    {footerLinks.map((group) => {

                        return (

                            <div className="flex flex-col items-start gap-5"
                                key={group.id}>
                                <h3 className="	text-base font-bold leading-6 tracking-[0.1px] text-text">{group.title}</h3>
                                <div className="flex flex-col items-start gap-2.5 text-sm font-bold leading-6 tracking-[0.2px] text-secondary">
                                    {group.links.map((link) => {

                                        return (
                                            <Link className="hover:text-[#23A6F0]"
                                                key={link}
                                                to="/"
                                            >
                                                {link}
                                            </Link>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })}
                    {/* Newsletter Subscription */}
                    <div className="flex flex-col items-start gap-5 w-full max-w-[321px] lg:shrink-0">
                        <h3 className="text-base font-bold leading-6 tracking-[0.1px] text-text">Get In Touch</h3>
                        <div className="w-full">
                            <div className="flex w-full h-[58px] rounded-[5px] overflow-hidden border border-[#E5E5E5] text-sm leading-7 tracking-[0.2px]">
                                <input
                                    type="email"
                                    id="newsletter-email"
                                    name="email"
                                    autoComplete="email"
                                    placeholder="Your Email"
                                    aria-label="Email address"
                                    className="flex-1 min-w-0 bg-[#F9F9F9] px-5 placeholder:text-secondary"
                                />
                                <button type="button" className="w-[117px] shrink-0 bg-[#23A6F0] text-white">Subscribe</button>
                            </div>
                            <p className="text-xs leading-7 tracking-[0.2px] text-secondary">Lore imp sum dolor Amit</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer Copyright */}
            <div className="w-full bg-[#FAFAFA] px-4">
                <div className="flex justify-center w-full max-w-[1050px] mx-auto py-[25px] lg:justify-start">
                    <p className="max-w-56 text-center text-sm font-bold leading-6 tracking-[0.2px] text-secondary lg:max-w-none lg:text-left">Made With Love By Finland All Right Reserved</p>
                </div>
            </div>
        </footer>
    )
}