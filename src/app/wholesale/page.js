// import WholesaleClient from "./WholesaleClient";
// import Image from "next/image";
// import Link from "next/link";

// export const metadata = {
//     title: "Drymato Foods India Wholesale | Bulk Sun-Dried Tomatoes & Dehydrated Produce B2B Supply",
//     description: "Scale your food business with Drymato Foods India direct factory wholesale. Premium bulk sun-dried tomatoes, dehydrated garlic, onion, okra, and tomato powders for HoReCa, food manufacturers, and stockists.",
//     openGraph: {
//         title: "Drymato Foods India Wholesale | Bulk Sun-Dried Tomatoes & Dehydrated Produce B2B Supply",
//         description: "Scale your food business with Drymato Foods India direct factory wholesale. Premium bulk sun-dried tomatoes, dehydrated garlic, onion, okra, and tomato powders for HoReCa, food manufacturers, and stockists.",
//         images: ["/wholesale_hero_banner.png"],
//     }
// };

// export default function HolesalePage() {
//     return (
//         <main className="flex-1 bg-[#fff8f0] min-h-screen relative overflow-hidden font-poppins">
//             Fixed Parallax Background Image
//             <div className="fixed top-15 left-0 w-full aspect-[1600/600] z-0 pointer-events-none">
//                 <Image
//                     src="/images/wholesale-banner.png"
//                     alt="Drymato Foods India Bulk Wholesale Sun-Dried Tomatoes Background"
//                     fill
//                     priority
//                     className="object-cover object-center"
//                 />
//             </div>

//             {/* Sub-hero Header banner */}
//             <section className="animate-slide-down relative text-white w-full min-h-[600px] flex items-center justify-center z-10 -mt-10 pt-[112px]">
//                 <div className="max-w-7xl mx-auto px-6 w-full flex justify-center items-center animate-left-to-right delay-500 relative">
//                     <div className="max-w-5xl text-center">

//                         {/* Main Heading */}
//                         <h1
//                             id="wholesale-heading"
//                             className="font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.08] tracking-tight mb-6">
//                             <span className="font-normal text-forest">
//                                 Bulk Supply.
//                             </span>{" "}

//                             <span className="italic font-light text-[#a50808]">
//                                 Global Sourcing.
//                             </span>{" "}

//                             <span className="font-normal text-forest">
//                                 One Reliable Partner.
//                             </span>
//                         </h1>

//                         {/* Red Divider */}
//                         <div className="w-16 h-[2px] bg-[#a50808] mx-auto mb-6" />

//                         {/* Description */}
//                         <p className="text-forest text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed font-medium font-poppins">
//                             Drymato Foods India supplies dehydrated fruits, vegetables, herbs and powders
//                             for wholesalers, distributors, food manufacturers and international buyers.
//                         </p>

//                         {/* Supply Features */}
//                         <p className="mt-6 text-sm sm:text-base font-semibold font-poppins tracking-wide text-white">
//                             <span className="text-[#a50808]">Bulk Supply</span>
//                             <span className="mx-2 text-white/60">•</span>

//                             <span className="text-forest">Private Label</span>
//                             <span className="mx-2 text-white/60">•</span>

//                             <span className="text-[#a50808]">Custom Packaging</span>
//                             <span className="mx-2 text-white/60">•</span>

//                             <span className="text-forest">Export</span>
//                         </p>

//                         {/* CTA */}
//                         <div className="flex justify-center mt-8">
//                             <Link
//                                 href="/contact"
//                                 className="inline-flex items-center justify-center px-8 py-4 rounded-sm bg-forest text-white font-poppins font-bold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 hover:-translate-y-1"
//                             >
//                                 Request a Quote
//                             </Link>
//                         </div>

//                     </div>
//                 </div>
//             </section>
//             {/* Main Content Wrapper */}
//             <div className="relative z-20 bg-[#fffaf5]">
//                 <WholesaleClient />
//             </div>
//         </main>
//     );
// }






import WholesaleClient from "./WholesaleClient";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Drymato Foods India Wholesale | Bulk Sun-Dried Tomatoes & Dehydrated Produce B2B Supply",
    description: "Scale your food business with Drymato Foods India direct factory wholesale. Premium bulk sun-dried tomatoes, dehydrated garlic, onion, okra, and tomato powders for HoReCa, food manufacturers, and stockists.",
    openGraph: {
        title: "Drymato Foods India Wholesale | Bulk Sun-Dried Tomatoes & Dehydrated Produce B2B Supply",
        description: "Scale your food business with Drymato Foods India direct factory wholesale. Premium bulk sun-dried tomatoes, dehydrated garlic, onion, okra, and tomato powders for HoReCa, food manufacturers, and stockists.",
        images: ["/wholesale_hero_banner.png"],
    }
};

export default function HolesalePage() {
    return (
        <main className="flex-1 bg-[#fff8f0] min-h-screen relative overflow-hidden font-poppins">
            {/* =========================================================
                SECTION 1: WHOLESALE HERO
            ========================================================= */}

            <section className="relative isolate w-full overflow-hidden bg-[#243822] flex items-center justify-center min-h-[500px] sm:min-h-[520px] lg:min-h-[480px] xl:min-h-[520px] 2xl:min-h-[560px] z-10">

                {/* Responsive Background Banner */}
                <picture className="absolute inset-0 -z-20 block h-full w-full pointer-events-none select-none">
                    <source
                        media="(max-width: 767px)"
                        srcSet="/images/Drymato-Product-Hero-Mobile.png"
                    />

                    <Image
                        src="/images/wholesale-banner.png"
                        alt="Drymato Foods India bulk wholesale dehydrated ingredients and global supply"
                        fill
                        unoptimized
                        fetchPriority="high"
                        className="object-cover object-center"
                    />
                </picture>

                {/* Responsive Neutral Overlay */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 pointer-events-none
                        bg-black/50
                        md:bg-transparent
                        md:bg-[linear-gradient(90deg,rgba(0,0,0,0.30)_0%,rgba(0,0,0,0.42)_25%,rgba(0,0,0,0.50)_50%,rgba(0,0,0,0.42)_75%,rgba(0,0,0,0.30)_100%)]"
                />

                {/* Hero Content */}
                <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 py-12 sm:py-16 lg:py-14 flex items-center justify-center">

                    <div className="w-full max-w-[480px] md:max-w-[58%] lg:max-w-[54%] xl:max-w-[680px] text-center">

                        {/* Main Heading */}
                        <h1
                            id="wholesale-heading"
                            className="font-serif text-[34px] sm:text-[42px] md:text-[40px] lg:text-[48px] xl:text-[56px] 2xl:text-[62px] leading-[1.08] tracking-tight text-white text-balance"
                        >
                            <span className="font-medium">
                                Bulk Supply.
                            </span>{" "}

                            <span className="italic font-medium text-[#ffdfa1]">
                                Global Sourcing.
                            </span>{" "}

                            <span className="block font-medium mt-1">
                                One Reliable Partner.
                            </span>
                        </h1>

                        {/* Divider */}
                        <div className="w-12 sm:w-16 h-[2px] bg-[#ffdfa1] mx-auto my-5 sm:my-6" />

                        {/* Description */}
                        <p className="text-white/95 text-sm sm:text-base lg:text-[16px] xl:text-[17px] max-w-[560px] mx-auto leading-[1.75] font-medium font-poppins text-pretty">
                            Drymato Foods India supplies dehydrated fruits, vegetables,
                            herbs and powders for wholesalers, distributors, food
                            manufacturers and international buyers.
                        </p>

                        {/* Supply Features */}
                        <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm xl:text-[15px] font-semibold font-poppins tracking-wide">

                            <span className="text-[#ffdfa1] whitespace-nowrap">
                                Bulk Supply
                            </span>

                            <span className="text-white/60">•</span>

                            <span className="text-white whitespace-nowrap">
                                Private Label
                            </span>

                            <span className="hidden sm:inline text-white/60">
                                •
                            </span>

                            <div className="basis-full h-0 sm:hidden" />

                            <span className="text-[#ffdfa1] whitespace-nowrap">
                                Custom Packaging
                            </span>

                            <span className="text-white/60">•</span>

                            <span className="text-white whitespace-nowrap">
                                Export
                            </span>

                        </div>

                        {/* CTA Button */}
                        <div className="flex justify-center mt-7 sm:mt-8">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center px-8 sm:px-9 py-3.5 sm:py-4 rounded-sm bg-[#fff8f0] text-[#243822] font-poppins font-bold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 hover:-translate-y-1 active:translate-y-0 hover:bg-[#ffdfa1]"
                            >
                                Request a Quote
                            </Link>
                        </div>

                    </div>
                </div>
            </section>
            {/* Main Content Wrapper */}
            <div className="relative z-20 bg-[#fffaf5]">
                <WholesaleClient />
            </div>
        </main>
    );
}