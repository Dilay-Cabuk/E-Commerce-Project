import { Search, ShoppingCart, Menu, Phone, Mail, User, Heart, ChevronDown } from "lucide-react";
import { FaInstagram, FaYoutube, FaFacebook, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

// Navigation Links and Responsive Visibility
const navLinks = [
    { label: "Home", to: "/", visibility: "both" },
    { label: "Product", to: "/shop", visibility: "mobile" },
    { label: "Shop", to: "/shop", visibility: "desktop" },
    { label: "About", to: "/about", visibility: "desktop" },
    { label: "Blog", to: "/blog", visibility: "desktop" },
    { label: "Pricing", to: "/pricing", visibility: "mobile" },
    { label: "Contact", to: "/contact", visibility: "both" },
    { label: "Pages", to: "#", visibility: "desktop" },
];

export default function Header() {

    // Mobile Menu State
    const [isMenuOpen, setIsMenuOpen] = useState(true);

    // Toggle Mobile Menu
    function toggleMenu() {
        setIsMenuOpen(prev => !prev);
    }

    return (
        <header className="pt-[23px] lg:pt-0">

            {/* Desktop Top Bar */}
            <div className="hidden lg:flex justify-between items-center w-full
                h-[58px] bg-text text-white font-bold text-sm leading-6
                tracking-[0.2px] px-[30px]">

                {/* Contact Information */}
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

                {/* Promotional Message */}
                <div>
                    <p>Follow Us and get a chance to win 80% off</p>
                </div>

                {/* Social Media Icons */}
                <div className="flex items-center gap-3">
                    <span>Follow Us:</span>
                    <FaInstagram />
                    <FaYoutube />
                    <FaFacebook />
                    <FaTwitter />
                </div>

            </div>

            {/* Main Navigation Bar */}
            <div className="flex justify-between items-center text-text px-5
                min-[414px]:pl-[35px] min-[414px]:pr-[38px] flex-wrap
                lg:flex-nowrap lg:pt-3 lg:pb-2 lg:pl-[38px] lg:pr-[17px]">

                {/* Brand Logo */}
                <div className="order-1 lg:w-[187px] lg:mr-10 lg:shrink-0">
                    <Link
                        to="/"
                        className="text-2xl font-bold leading-8 tracking-[0.1px]
                            h-[58px] flex items-center"
                    >
                        Bandage
                    </Link>
                </div>

                {/* Responsive Navigation Menu */}
                <nav
                    className={`${isMenuOpen ? "flex" : "hidden"}
                        flex-col items-center gap-[30px] mt-[83px] pb-[98px]
                        font-normal text-3xl leading-[45px] tracking-[0.2px]
                        text-secondary text-center order-3 w-full
                        lg:flex lg:order-2 lg:w-auto lg:flex-row
                        lg:text-sm lg:font-bold lg:leading-6
                        lg:gap-[15px] lg:mt-0 lg:pb-0 lg:flex-1`}
                >
                    {navLinks.map((link) => {
                        let linkClass = "block";

                        // Set Link Visibility Based on Screen Size
                        if (link.visibility === "mobile") {
                            linkClass = "block lg:hidden";
                        } else if (link.visibility === "desktop") {
                            linkClass = "hidden lg:block";
                        }

                        // Desktop Shop Link Styling
                        if (link.label === "Shop") {
                            linkClass =
                                "text-text font-medium text-sm leading-7 hidden lg:flex items-center gap-1";
                        }

                        return (
                            <Link
                                key={link.label}
                                to={link.to}
                                className={linkClass}
                            >
                                {link.label}

                                {link.label === "Shop" && (
                                    <ChevronDown className="w-3 h-3" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Actions */}
                <div className="flex items-center gap-4 min-[414px]:gap-6
                    order-2 h-[58px] lg:gap-0 lg:order-3 lg:text-[#23A6F0]">

                    {/* Login and Register */}
                    <button
                        type="button"
                        className="hidden lg:flex items-center p-[15px] gap-[5px]"
                    >
                        <User className="w-3 h-3" />
                        <span className="text-sm font-bold leading-6">
                            Login / Register
                        </span>
                    </button>

                    {/* Search */}
                    <button
                        type="button"
                        aria-label="Search"
                        className="lg:p-[15px]"
                    >
                        <Search className="w-6 h-6 lg:w-4 lg:h-4" />
                    </button>

                    {/* Shopping Cart */}
                    <button
                        type="button"
                        aria-label="Shopping Cart"
                        className="flex items-center gap-[5px] lg:p-[15px]"
                    >
                        <ShoppingCart className="w-6 h-6 lg:w-4 lg:h-4" />

                        <span className="hidden lg:block text-xs font-normal leading-4">
                            1
                        </span>
                    </button>

                    {/* Favorites */}
                    <button
                        type="button"
                        aria-label="Favorites"
                        className="items-center gap-[5px] hidden lg:flex lg:p-[15px]"
                    >
                        <Heart className="w-4 h-4" />

                        <span className="font-normal leading-4 text-xs">
                            1
                        </span>
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        aria-label="Menu"
                        aria-expanded={isMenuOpen}
                        onClick={toggleMenu}
                        className="ml-2 block lg:hidden"
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                </div>

            </div>

        </header>
    );
}