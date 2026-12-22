import post1Mobile from "../assets/home/posts/post-mobile-1.webp";
import post2Mobile from "../assets/home/posts/post-mobile-2.webp";
import post1Desktop from "../assets/home/posts/post-desktop-1.webp";
import post2Desktop from "../assets/home/posts/post-desktop-2.webp";
import PostCard from "./PostCard";

// Featured Posts Data

const posts = [
    {
        id: 1,
        mobileImage: post1Mobile,
        desktopImage: post1Desktop,
        mobileTitle: "Loudest à la Madison #1 (L'integral)",
        desktopTitle: "Graphic Design",
        category: "English Department",
        description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
        date: "22 April 2021",
        comments: 10,
        rating: 4.9,
        sales: 15,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
    {
        id: 2,
        mobileImage: post2Mobile,
        desktopImage: post2Desktop,
        mobileTitle: "Loudest à la Madison #1 (L'integral)",
        desktopTitle: "Graphic Design",
        category: "English Department",
        description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
        date: "22 April 2021",
        comments: 10,
        rating: 4.9,
        sales: 15,
        originalPrice: 16.48,
        discountedPrice: 6.48,
    },
];

export default function Posts() {
    return (
        <section className="flex flex-col items-center w-full max-w-[1050px] mx-auto py-20 gap-20 lg:gap-24">
            {/* Featured Posts Header */}
            <div className="flex flex-col items-center text-center gap-2.5 font-bold tracking-[0.2px]">
                <p className="text-sm leading-6 text-[#23A6F0]">Practice Advice</p>
                <h2 className="text-[40px] leading-[50px] text-text max-[360px]:text-[36px]">Featured Posts</h2>
            </div>
            {/* Featured Post Cards */}
            <div className="flex flex-col items-center gap-[30px] w-full lg:flex-row lg:justify-center">
                {posts.map((post) => {

                    return (
                        <PostCard
                        key={post.id}
                        post={post}
                        />
                    );
                })}
            </div>
        </section>
    );
}