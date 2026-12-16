import { Search, ShoppingCart, Menu, Phone, Mail } from "lucide-react";
import { FaInstagram, FaYoutube, FaFacebook, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(true);

    function toggleMenu() {
        setIsMenuOpen(prev => !prev);
    }

    return (
        <header className="pt-[23px] lg:pt-0">
            <div className="hidden lg:flex justify-between items-center w-full h-[58px] bg-text text-white font-bold text-sm leading-6 tracking-[0.2px] px-[30px] ">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-[5px]">
                        <Phone className="w-4 h-4" />
                        <span>(225) 555-0118</span>
                    </div>
                    <div className="flex items-center gap-[5px]">
                        <Mail className="w-4 h-4" />
                        <span>michelle.rivera@example.com</span>
                    </div>
                </div>
                <div>
                    <p>Follow Us and get a chance to win 80% off</p>
                </div>
                <div className="flex items-center gap-3">
                    <span>Follow Us:</span>
                    <FaInstagram />
                    <FaYoutube />
                    <FaFacebook />
                    <FaTwitter />
                </div>
            </div>

            {/* Logo and Icons */}
            <div className="flex justify-between items-center text-text h-[58px] px-5 min-[414px]:pl-[35px] min-[414px]:pr-[38px]">

                <div>
                    <Link
                        to="/"
                        className="text-2xl font-bold leading-8 tracking-[0.1px]"
                    >
                        Bandage
                    </Link>
                </div>

                <div className="flex items-center gap-4 min-[414px]:gap-6">
                    <button
                        type="button"
                        aria-label="Search"
                    >
                        <Search className="w-6 h-6" />
                    </button>

                    <button
                        type="button"
                        aria-label="Shopping Cart"
                    >
                        <ShoppingCart className="w-6 h-6" />
                    </button>

                    <button
                        type="button"
                        aria-label="Menu"
                        aria-expanded={isMenuOpen}
                        onClick={toggleMenu}
                        className="ml-2"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>

            </div>

            {/* Navigation */}
            {isMenuOpen && (
                <nav className="flex flex-col items-center gap-[30px] mt-[83px] pb-[98px] font-normal text-3xl leading-[45px] tracking-[0.2px] text-secondary text-center">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Product</Link>
                    <Link to="/pricing">Pricing</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
            )}

        </header>
    )
}