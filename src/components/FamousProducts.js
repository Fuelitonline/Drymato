"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaLeaf } from "react-icons/fa";

const API_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/product/public/store/Drymato`;

function ProductCard({ product }) {
    const href = `/product/${product.slug}`;
    const [title, ...details] = (product.name || "").split("|").map((part) => part.trim());
    const [mainImage, hoverImage] = (product.images || []).map((img) => img.url);
    const imageClass = "absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out";

    return (
        <article className="group h-full flex flex-col overflow-hidden bg-white border border-sage/30 rounded-tl-[28px] rounded-br-[28px] rounded-tr-md rounded-bl-md transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(36,56,34,0.12)]">
            <Link href={href} className="relative block aspect-square overflow-hidden bg-surface" aria-label={title}>
                {mainImage && (
                    <img
                        src={mainImage}
                        alt={title}
                        loading="lazy"
                        className={`${imageClass} ${hoverImage ? "group-hover:opacity-0" : "group-hover:scale-105"}`}
                    />
                )}
                {hoverImage && (
                    <img src={hoverImage} alt="" loading="lazy" className={`${imageClass} opacity-0 group-hover:opacity-100`} />
                )}
            </Link>

            <div className="flex flex-col flex-1 p-2.5">
                <h3 className="font-serif text-xl font-bold text-foreground leading-snug line-clamp-1">
                    <Link href={href}>{title}</Link>
                </h3>
                <p className="mt-1 min-h-[3rem] text-sm font-medium leading-6 text-gray-600 line-clamp-2">
                    {details.join(" · ")}
                </p>

                <div className="mt-auto pt-3">
                    <Link
                        href={href}
                        className="flex items-center justify-center gap-2 rounded-md bg-forest py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:opacity-90"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default function FamousProducts() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const trackRef = useRef(null);
    const [canScroll, setCanScroll] = useState(false);

    // Arrows are needed only when the cards overflow the row
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const check = () => setCanScroll(track.scrollWidth > track.clientWidth + 1);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, [products, isLoading]);

    const slide = (direction) => {
        const track = trackRef.current;
        const card = track?.firstElementChild;
        if (!card) return;
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (direction > 0 && track.scrollLeft >= maxScroll - 1) {
            track.scrollTo({ left: 0, behavior: "smooth" });
        } else if (direction < 0 && track.scrollLeft <= 1) {
            track.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
            track.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
        }
    };

    useEffect(() => {
        const controller = new AbortController();

        async function loadHotDeals() {
            try {
                const res = await fetch(`${API_URL}?isHotDeal=true&page=1&limit=12`, { signal: controller.signal });
                if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
                const json = await res.json();
                setProducts((json.data?.products || []).filter((p) => p.status === "Active" && p.isHotDeal === true));
            } catch (error) {
                if (error.name === "AbortError") return;
                console.warn("Famous products could not be loaded:", error.message);
            }
            setIsLoading(false);
        }

        loadHotDeals();
        return () => controller.abort();
    }, []);

    if (!isLoading && products.length === 0) return null;

    const arrowClass = `shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-forest bg-white text-forest flex items-center justify-center shadow-sm cursor-pointer hover:bg-forest hover:text-white transition-colors ${canScroll ? "" : "invisible"}`;
    const slideClass = "shrink-0 snap-start w-full sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]";

    return (
        <section className="relative w-full pt-10 pb-10 md:pt-15 md:pb-20 bg-surface z-10 overflow-hidden">
            <div className="reveal-fade-right absolute bottom-10 right-[-100px] w-64 h-64 opacity-15 pointer-events-none">
                <Image src="/tomatotree.png" alt="" width={300} height={300} className="object-contain mix-blend-multiply" />
            </div>
            <div className="reveal-fade-left absolute top-10 left-[-100px] w-64 h-64 opacity-15 pointer-events-none">
                <Image src="/lefttree.png" alt="" width={300} height={300} className="object-contain mix-blend-multiply" />
            </div>

            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
                <div className="reveal-fade-up flex flex-col items-center text-center mb-12 max-w-2xl mx-auto space-y-4">
                    <div className="flex items-center justify-center gap-2 text-forest">
                        <FaLeaf className="w-3.5 h-3.5" />
                        <span className="text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase">Our Best Sellers</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-forest tracking-tight">Famous Products</h2>
                    <p className="text-foreground/70 font-medium text-sm sm:text-base leading-relaxed">
                        Taste our most loved creations, handcrafted using traditional sun-curing processes and premium ingredients.
                    </p>
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                    <button type="button" onClick={() => slide(-1)} className={arrowClass} aria-label="Previous products">
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div ref={trackRef} className="flex-1 min-w-0 flex gap-4 overflow-x-auto snap-x snap-mandatory py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {isLoading
                            ? [0, 1, 2, 3].map((i) => <div key={i} className={`${slideClass} aspect-[3/4] rounded-tl-[28px] rounded-br-[28px] bg-white animate-pulse`} />)
                            : products.map((product) => (
                                <div key={product._id} className={slideClass}>
                                    <ProductCard product={product} />
                                </div>
                            ))}
                    </div>

                    <button type="button" onClick={() => slide(1)} className={arrowClass} aria-label="Next products">
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}