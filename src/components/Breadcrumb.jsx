import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Reusable Breadcrumb

export default function Breadcrumb({ variant = "shop" }) {
    const isProduct = variant === "product";

    return (
        <nav
            className="flex items-center gap-[15px] py-2.5 text-sm font-bold leading-6 tracking-[0.2px]"
            aria-label="Breadcrumb"
        >
            <Link to="/" className="text-text">
                Home
            </Link>

            <ChevronRight
                className={`text-[#BDBDBD] ${
                    isProduct
                        ? "w-1.75 h-3 lg:w-2.25 lg:h-4"
                        : "size-5 lg:size-6"
                }`}
                viewBox={isProduct ? "8 5 8 14" : "0 0 24 24"}
                aria-hidden="true"
            />

            {isProduct ? (
                <Link to="/shop" className="text-secondary lg:text-[#BDBDBD]">
                    Shop
                </Link>
            ) : (
                <span
                    className="text-secondary lg:text-[#BDBDBD]"
                    aria-current="page"
                >
                    Shop
                </span>
            )}
        </nav>
    );
}