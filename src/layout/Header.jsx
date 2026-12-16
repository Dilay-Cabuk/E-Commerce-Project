import { Search, ShoppingCart, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(true);

    function toggleMenu() {
        setIsMenuOpen(prev => !prev);
    }

    return (
        <header className="pt-[23px]">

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