import { Search, ShoppingCart, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";


export default function Header() {

    const [menu, setMenu] = useState(true);

    function eventHandler() {
        setMenu(prev => !prev);
    }
    return (
        <header className="px-6 py-6 ">
            <div className="flex justify-between items-center">
                <div>
                    <Link to="/" className="text-2xl font-bold ">Bandage</Link>
                </div>
                <div className="flex gap-6">
                    <button
                        type="button"
                        aria-label="Search"
                    >
                        <Search />
                    </button>
                    <button
                        type="button"
                        aria-label="Shopping Cart"
                    >
                        <ShoppingCart />
                    </button>
                    <button
                        type="button"
                        aria-label="Menu"
                        onClick={eventHandler}>
                        <Menu />
                    </button>
                </div>
            </div>
            {menu && (
                <nav className="flex flex-col items-center gap-8 mt-10 text-3xl text-[#737373]">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Product</Link>
                    <Link to="/pricing">Pricing</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
            )}
        </header>
    )
}