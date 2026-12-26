// "use client";

// import { useState, useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Link from "next/link";
// import Image from "next/image";
// import { Leaf, ArrowRight } from "lucide-react";

// // --- Custom Food & Culinary SVG Icons ---
// const TomatoIcon = ({ className = "w-4 h-4" }) => (
//     <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M12 2c1 2 3 3 5 2-1 3 0 5 2 6-3 0-5 2-5 5 0-3-2-5-5-5 2-1 3-3 2-6 2 1 4 0 5-2z" />
//         <circle cx="12" cy="14" r="7" />
//     </svg>
// );

// const OliveBranchIcon = ({ className = "w-4 h-4" }) => (
//     <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M12 21a9 9 0 0 0 9-9c0-4.97-4.03-9-9-9s-9 4.03-9 9a9 9 0 0 0 9 9z" />
//         <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" />
//         <path d="M12 3v4" />
//     </svg>
// );

// const SunflowerIcon = ({ className = "w-4 h-4" }) => (
//     <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <circle cx="12" cy="12" r="3" />
//         <path d="M12 2v3m0 14v3M2 12h3m14 0h3m-3.05-7.05l-2.12 2.12m-9.9 9.9l-2.12 2.12m0-14.14l2.12 2.12m9.9 9.9l2.12 2.12" />
//     </svg>
// );

// const PowderJarIcon = ({ className = "w-4 h-4" }) => (
//     <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M8 3h8v3H8z" />
//         <path d="M6 6h12v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6z" />
//         <path d="M10 11h4m-4 4h4" />
//     </svg>
// );

// const ChefHatIcon = ({ className = "w-4 h-4" }) => (
//     <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M6 13.8a4.5 4.5 0 0 1 .8-8.9 5 5 0 0 1 10.4 0 4.5 4.5 0 0 1 .8 8.9V17H6v-3.2z" />
//         <path d="M6 17h12v3H6z" />
//     </svg>
// );

// const PRODUCTS = [
//     {
//         id: 2,
//         name: "Dehydrated Tomatoes",
//         feature: "100% Traceable Sourcing",
//         image: "/jaar/jaarFrontView.png",
//         icon: TomatoIcon
//     },
//     {
//         id: 3,
//         name: "Olive Oil Marinated",
//         feature: "Ready-to-Use for Chefs",
//         image: "/jaar/oliver-oil-smalljaar.png",
//         icon: OliveBranchIcon
//     },
//     {
//         id: 4,
//         name: "Sunflower Oil Marinated",
//         feature: "Light Sunflower Oil Base",
//         image: "/jaar/sunflower-oil-smalljaar.png",
//         icon: SunflowerIcon
//     },
//     {
//         id: 5,
//         name: "Dehydrated Tomato Powder",
//         feature: "Industrial Grade",
//         image: "/jaar/powder-pouch-removebg.png",
//         icon: PowderJarIcon
//     },
//     {
//         id: 6,
//         name: "Custom Private Label & Recipe Blends",
//         feature: "B2B Partnership Support",
//         image: "/jaar/sunflower-oil-smalljaar.png",
//         icon: ChefHatIcon
//     }
// ];

// const DISPLAY_PRODUCTS = [...PRODUCTS, ...PRODUCTS.slice(0, 5)];

// export default function OurProducts() {
//     const sectionRef = useRef(null);

//     const [currentIndex, setCurrentIndex] = useState(0);
//     const [visibleCount, setVisibleCount] = useState(5);
//     const [isTransitioning, setIsTransitioning] = useState(true);
//     const [isPaused, setIsPaused] = useState(false);

//     useEffect(() => {
//         const handleResize = () => {
//             if (window.innerWidth < 640) {
//                 setVisibleCount(1);
//             } else if (window.innerWidth < 860) {
//                 setVisibleCount(2);
//             } else if (window.innerWidth < 1100) {
//                 setVisibleCount(3);
//             } else if (window.innerWidth < 1280) {
//                 setVisibleCount(4);
//             } else {
//                 setVisibleCount(5);
//             }
//         };

//         handleResize();
//         window.addEventListener("resize", handleResize);
//         return () => window.removeEventListener("resize", handleResize);
//     }, []);

//     useEffect(() => {
//         if (isPaused) return;
//         const interval = setInterval(() => {
//             setIsTransitioning(true);
//             setCurrentIndex((prev) => prev + 1);
//         }, 2500);

//         return () => clearInterval(interval);
//     }, [isPaused]);

//     useEffect(() => {
//         if (currentIndex === PRODUCTS.length) {
//             const timer = setTimeout(() => {
//                 setIsTransitioning(false);
//                 setCurrentIndex(0);
//             }, 800);
//             return () => clearTimeout(timer);
//         }
//     }, [currentIndex]);

//     // Safe GSAP ScrollTrigger context on raw DOM target
//     useEffect(() => {
//         gsap.registerPlugin(ScrollTrigger);

//         const el = sectionRef.current;
//         if (!el) return;

//         const ctx = gsap.context(() => {
//             const cards = el.querySelectorAll(".product-card");
//             const imageContainers = el.querySelectorAll(".product-image-container");
//             const introEls = el.querySelectorAll(".intro-animate");

//             if (!cards.length) return;

//             gsap.set(introEls, { opacity: 0, y: 20 });
//             gsap.set(cards, { opacity: 0, y: 20 });
//             gsap.set(imageContainers, { y: 25, opacity: 0 });

//             const tl = gsap.timeline({
//                 scrollTrigger: {
//                     trigger: el,
//                     start: "top 85%",
//                     end: "bottom 15%",
//                     toggleActions: "play reverse play reverse",
//                 }
//             });

//             tl.to(introEls, {
//                 opacity: 1,
//                 y: 0,
//                 duration: 0.4,
//                 stagger: 0.08,
//                 ease: "power2.out"
//             })
//             .to(cards, {
//                 opacity: 1,
//                 y: 0,
//                 duration: 0.35,
//                 stagger: 0.06,
//                 ease: "power2.out"
//             }, "-=0.2")
//             .to(imageContainers, {
//                 y: 0,
//                 opacity: 1,
//                 duration: 0.4,
//                 stagger: 0.06,
//                 ease: "power3.out"
//             }, "-=0.25");
//         }, el);

//         return () => ctx.revert();
//     }, []);

//     return (
//         <section ref={sectionRef} className="relative bg-white px-4 md:px-8 lg:px-10 py-12 md:py-6 overflow-hidden">

//             <div className="relative max-w-[1380px] mx-auto z-10">

//                 {/* ── INTRO PANEL ── */}
//                 <div className="intro-animate relative rounded-[40px] bg-forest px-6 py-8 md:px-10 md:py-8 lg:px-14 lg:py-8 overflow-hidden lg:max-h-[50vh]">

//                     {/* Single Leaf Accent */}
//                     <div className="absolute -top-8 -right-10 pointer-events-none select-none z-10 p-2 md:p-4">
//                         <Image
//                             src="/lefttree.png"
//                             alt="Leaf Accent"
//                             width={90}
//                             height={90}
//                             className="w-20 h-20 md:w-75 md:h-75 object-contain rotate-[175deg] opacity-90 drop-shadow-md"
//                         />
//                     </div>

//                     <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-10 h-full">

//                         {/* LEFT Image */}
//                         <div className="w-full lg:w-[38%] flex items-end justify-start shrink-0 -translate-x-4 lg:-translate-x-6 translate-y-4 lg:translate-y-8">
//                             <Image
//                                 src="/images/our-product.png"
//                                 alt="Drymato Foods India dehydrated products"
//                                 width={680}
//                                 height={680}
//                                 className="w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[720px] h-auto max-h-[28vh] lg:max-h-[68vh] object-contain object-left-bottom"
//                                 style={{ filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.3))" }}
//                             />
//                         </div>

//                         {/* RIGHT Header details */}
//                         <div className="w-full lg:w-[58%] flex flex-col items-center lg:items-start text-center lg:text-left py-2">
//                             <div className="flex items-center gap-2 mb-3">
//                                 <Leaf className="w-4 h-4 text-sage" strokeWidth={2} />
//                                 <span className="text-xs font-bold tracking-[0.2em] uppercase text-sage">
//                                     Our Products
//                                 </span>
//                             </div>

//                             <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.18] tracking-tight">
//                                 Premium Supply for HoReCa
//                                 <br />
//                                 <span className="italic text-mustard">&amp; Global Food Brands</span>
//                             </h2>

//                             <p className="mt-4 text-sm md:text-base text-white/75 leading-relaxed max-w-2xl font-sans">
//                                 Drymato Foods India delivers farm-fresh, ultra-consistent dehydrated and marinated vegetables solutions crafted for commercial kitchens, food manufacturers, and enterprise distributors worldwide.
//                             </p>

//                             <Link
//                                 href="/product"
//                                 className="group/btn mt-6 inline-flex items-center gap-2.5 bg-white hover:bg-mustard text-forest px-6 py-2.5 rounded-full text-xs font-extrabold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg"
//                             >
//                                 View Wholesale Catalogue
//                                 <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2.5} />
//                             </Link>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Section Divider */}
//                 <div className="intro-animate flex items-center gap-3 mt-10 mb-6">
//                     <span className="text-xs font-bold tracking-[0.2em] uppercase text-forest">
//                         Explore Our Range
//                     </span>
//                     <span className="flex-1 h-px bg-sage/30" />
//                 </div>

//                 {/* Products Carousel */}
//                 <div className="relative w-full overflow-hidden px-1">
//                     <div
//                         className="flex overflow-visible py-4"
//                         style={{
//                             transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
//                             transition: isTransitioning ? "transform 750ms cubic-bezier(0.25, 1, 0.5, 1)" : "none"
//                         }}
//                     >
//                         {DISPLAY_PRODUCTS.map((product, index) => {
//                             const IconComponent = product.icon;
//                             return (
//                                 <div
//                                     key={`${product.id}-${index}`}
//                                     className="shrink-0 px-2"
//                                     style={{ width: `${100 / visibleCount}%` }}
//                                 >
//                                     <div
//                                         onMouseEnter={() => setIsPaused(true)}
//                                         onMouseLeave={() => setIsPaused(false)}
//                                         className="product-card group relative bg-surface rounded-[20px] overflow-hidden shadow-[0_4px_18px_rgba(36,56,34,0.05)] border border-sage/30 hover:border-forest/40 hover:shadow-[0_16px_36px_rgba(36,56,34,0.12)] hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col opacity-0"
//                                     >
//                                         {/* Darker Sage Tinted Background */}
//                                         <div className="product-image-container relative w-full aspect-[4/3.8] bg-[#d9dcd0] flex items-center justify-center p-5 overflow-hidden opacity-0 transition-colors duration-300 group-hover:bg-[#d0d4c5]">
                                            
//                                             {/* Top-Right Food Icon Badge */}
//                                             <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md border border-forest/15 shadow-sm flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-forest group-hover:text-white">
//                                                 <IconComponent className="w-4 h-4 text-forest group-hover:text-white transition-colors duration-300" />
//                                             </div>

//                                             <Image
//                                                 src={product.image}
//                                                 alt={product.name}
//                                                 width={180}
//                                                 height={180}
//                                                 className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500 ease-out"
//                                                 style={{ filter: "drop-shadow(0 10px 16px rgba(36,56,34,0.18))" }}
//                                             />
//                                         </div>

//                                         {/* Clean Card Body (No Arrow CTA, No Pill shape) */}
//                                         <div className="flex flex-col flex-1 pt-5 pb-6 px-4 text-center items-center bg-surface">
//                                             <h3 className="font-serif text-base font-semibold text-foreground leading-snug line-clamp-2 min-h-[2.6rem] flex items-center justify-center tracking-tight">
//                                                 {product.name.trim()}
//                                             </h3>

//                                             <p className="mt-2 text-xs text-forest/70 font-sans font-medium tracking-wide line-clamp-1">
//                                                 {product.feature}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </div>

//                     {/* Navigation Dots */}
//                     <div className="flex justify-center items-center gap-1 mt-4 z-20">
//                         {PRODUCTS.map((product, idx) => {
//                             const activeDotIndex = currentIndex % PRODUCTS.length;
//                             const isActive = activeDotIndex === idx;
//                             return (
//                                 <button
//                                     key={product.id}
//                                     onClick={() => {
//                                         setIsTransitioning(true);
//                                         setCurrentIndex(idx);
//                                     }}
//                                     className="group/dot flex items-center justify-center p-1.5 cursor-pointer border-none bg-transparent outline-none"
//                                     aria-label={`Go to product slide ${idx + 1}`}
//                                 >
//                                     <span
//                                         className={`h-1.5 rounded-full transition-all duration-500 ease-out block ${isActive
//                                             ? "bg-forest w-7"
//                                             : "bg-forest/20 group-hover/dot:bg-forest/40 w-1.5 group-hover/dot:scale-125"
//                                         }`}
//                                     />
//                                 </button>
//                             );
//                         })}
//                     </div>
//                 </div>

//             </div>
//         </section>
//     );
// }





"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";
import { Leaf, ArrowRight, Star } from "lucide-react";

const API_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/product/public/store/Drymato`;

// The backend filters by isTopRated, so one request is enough.
async function fetchTopRated(signal) {
    const res = await fetch(`${API_URL}?isTopRated=true&page=1&limit=12`, { signal });
    if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
    const json = await res.json();
    return (json.data?.products || []).filter((p) => p.status === "Active" && p.isTopRated === true);
}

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
                <h3 className="font-serif text-[15px] font-semibold text-foreground leading-snug line-clamp-1">
                    <Link href={href}>{title}</Link>
                </h3>
                <p className="mt-1 min-h-[2.5rem] text-[11px] leading-5 text-gray-400 line-clamp-2">
                    {details.join(" · ")}
                </p>

                {product.totalReviews > 0 && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-forest">
                        <Star className="w-3.5 h-3.5 fill-mustard text-mustard" />
                        {Number(product.averageRating).toFixed(1)}
                        <span className="font-normal text-forest/60">({product.totalReviews} reviews)</span>
                    </p>
                )}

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

export default function OurProducts() {
    const sectionRef = useRef(null);

    const [products, setProducts] = useState([]);
    const [status, setStatus] = useState("loading");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(5);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [isPaused, setIsPaused] = useState(false);

    const total = products.length;
    const canSlide = total > visibleCount;
    const slides = canSlide ? [...products, ...products.slice(0, visibleCount)] : products;

    useEffect(() => {
        const controller = new AbortController();
        fetchTopRated(controller.signal)
            .then((list) => {
                setProducts(list);
                setStatus("ready");
            })
            .catch((error) => {
                if (error.name === "AbortError") return;
                console.warn("Top rated products could not be loaded:", error.message);
                setStatus("error");
            });
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            setVisibleCount(width < 640 ? 1 : width < 860 ? 2 : width < 1100 ? 3 : width < 1280 ? 4 : 5);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        if (isPaused || !canSlide) return;
        const interval = setInterval(() => {
            setIsTransitioning(true);
            setCurrentIndex((prev) => (prev >= total ? prev : prev + 1));
        }, 2500);
        return () => clearInterval(interval);
    }, [isPaused, canSlide, total]);

    useEffect(() => {
        if (!canSlide || currentIndex < total) return;
        const timer = setTimeout(() => {
            setIsTransitioning(false);
            setCurrentIndex(0);
        }, 800);
        return () => clearTimeout(timer);
    }, [currentIndex, canSlide, total]);

    // Intro animation for the green panel and divider
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const el = sectionRef.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                el.querySelectorAll(".intro-animate"),
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    stagger: 0.08,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        end: "bottom 15%",
                        toggleActions: "play reverse play reverse",
                    },
                }
            );
        }, el);

        return () => ctx.revert();
    }, []);

    const showRange = status === "loading" || total > 0;

    return (
        <section ref={sectionRef} className="relative bg-white px-4 md:px-8 lg:px-10 py-12 md:py-6 overflow-hidden">

            <div className="relative max-w-[1380px] mx-auto z-10">

                {/* ── INTRO PANEL ── */}
                <div className="intro-animate relative rounded-[40px] bg-forest px-6 py-8 md:px-10 md:py-8 lg:px-14 lg:py-8 overflow-hidden lg:max-h-[50vh]">

                    {/* Single Leaf Accent */}
                    <div className="absolute -top-8 -right-10 pointer-events-none select-none z-10 p-2 md:p-4">
                        <Image
                            src="/lefttree.png"
                            alt="Leaf Accent"
                            width={90}
                            height={90}
                            className="w-20 h-20 md:w-75 md:h-75 object-contain rotate-[175deg] opacity-90 drop-shadow-md"
                        />
                    </div>

                    <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-10 h-full">

                        {/* LEFT Image */}
                        <div className="w-full lg:w-[39%] flex items-end justify-start shrink-0 -translate-x-4 lg:-translate-x-6">
                            <Image
                                src="/images/banana-chips-packate.png"
                                alt="Drymato Foods India dehydrated products"
                                width={680}
                                height={680}
                                className="w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[720px] h-auto max-h-[28vh] lg:max-h-[68vh] object-contain object-left-bottom"
                                style={{ filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.3))" }}
                            />
                        </div>

                        {/* RIGHT Header details */}
                        <div className="w-full lg:w-[58%] flex flex-col items-center lg:items-start text-center lg:text-left py-2">
                            <div className="flex items-center gap-2 mb-3">
                                <Leaf className="w-4 h-4 text-sage" strokeWidth={2} />
                                <span className="text-xs font-bold tracking-[0.2em] uppercase text-sage">
                                    Our Products
                                </span>
                            </div>

                            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.18] tracking-tight">
                                Premium Supply for HoReCa
                                <br />
                                <span className="italic text-mustard">&amp; Global Food Brands</span>
                            </h2>

                            <p className="mt-4 text-sm md:text-base text-white/75 leading-relaxed max-w-2xl font-sans">
                                Drymato Foods India delivers farm-fresh, ultra-consistent dehydrated and marinated vegetables solutions crafted for commercial kitchens, food manufacturers, and enterprise distributors worldwide.
                            </p>

                            <Link
                                href="/product"
                                className="group/btn mt-6 inline-flex items-center gap-2.5 bg-white hover:bg-mustard text-forest px-6 py-2.5 rounded-full text-xs font-extrabold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg"
                            >
                                View Wholesale Catalogue
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2.5} />
                            </Link>
                        </div>
                    </div>
                </div>

                {showRange && (
                    <>
                        {/* Section Divider */}
                        <div className="intro-animate flex items-center gap-3 mt-10 mb-6">
                            <span className="text-xs font-bold tracking-[0.2em] uppercase text-forest">
                                Explore Our Range
                            </span>
                            <span className="flex-1 h-px bg-sage/30" />
                        </div>

                        {status === "loading" ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 min-[1100px]:grid-cols-4 xl:grid-cols-5 gap-4 py-4">
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <div key={i} className="aspect-[3/4] rounded-tl-[36px] rounded-br-[36px] bg-surface animate-pulse" />
                                ))}
                            </div>
                        ) : (
                            <div
                                className="relative w-full overflow-hidden px-1"
                                onMouseEnter={() => setIsPaused(true)}
                                onMouseLeave={() => setIsPaused(false)}
                            >
                                <div
                                    className="flex py-4"
                                    style={{
                                        transform: `translateX(-${canSlide ? currentIndex * (100 / visibleCount) : 0}%)`,
                                        transition: isTransitioning ? "transform 750ms cubic-bezier(0.25, 1, 0.5, 1)" : "none",
                                    }}
                                >
                                    {slides.map((product, index) => (
                                        <div
                                            key={`${product._id}-${index}`}
                                            className="shrink-0 px-2"
                                            style={{ width: `${100 / visibleCount}%` }}
                                        >
                                            <ProductCard product={product} />
                                        </div>
                                    ))}
                                </div>

                                {canSlide && (
                                    <div className="flex flex-wrap justify-center items-center gap-1 mt-4">
                                        {products.map((product, idx) => (
                                            <button
                                                key={product._id}
                                                type="button"
                                                onClick={() => {
                                                    setIsTransitioning(true);
                                                    setCurrentIndex(idx);
                                                }}
                                                className="p-1.5 cursor-pointer"
                                                aria-label={`Go to product slide ${idx + 1}`}
                                            >
                                                <span
                                                    className={`block h-1.5 rounded-full transition-all duration-500 ${currentIndex % total === idx ? "bg-forest w-7" : "bg-forest/20 w-1.5"}`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                )}

            </div>
        </section>
    );
}