
// "use client";

// import Image from "next/image";
// import Link from "next/link";

// export default function PreFooterBanner() {
//     return (
//         <section className="relative w-full flex bg-surface justify-between items-center overflow-hidden">
//             {/* Background Botanical Line Art */}
//             <div className="absolute left-0 top-0 h-full w-[30%] pointer-events-none select-none opacity-15">
//             </div>
//             <div className="absolute right-0 top-0 h-full w-[30%] pointer-events-none select-none opacity-15">
//             </div>

//             {/* Floating Organic Elements */}
//             <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
//                 <div className="absolute left-[3%] top-[25%] w-10 h-10 rotate-[15deg] opacity-90 transition-transform duration-500 hover:rotate-[30deg]">
//                 </div>
//             </div>

//             <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center px-4 sm:pl-12 lg:pl-24 sm:pr-0 relative z-10">

//                 {/* Left Half */}
//                 <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-8 text-center sm:text-left py-10 sm:py-12 md:py-16 z-20">
//                     <div className="relative w-36 h-36 xs:w-44 xs:h-44 sm:w-56 sm:h-56 lg:w-104 lg:h-84 shrink-0 flex items-center justify-center group/jar">
//                         <div className="absolute w-64 h-64 sm:w-70 sm:h-70 bg-sage/20 rounded-full filter blur-xl -z-10 group-hover:scale-110 transition-transform duration-700"></div>
//                         <Image
//                             src="/images/banana-chips-packate.png"
//                             alt="Dehydrated produce bowl"
//                             width={256}
//                             height={256}
//                             className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)]"
//                         />
//                     </div>

//                     {/* Text and CTA buttons */}
//                     <div className="space-y-4 sm:space-y-5 w-full">
//                         <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[52px] font-bold text-foreground leading-[1.17] tracking-tight font-sans">
//                             Let&apos;s Build Your <br />
//                             Ingredient Supply.
//                         </h2>
//                         <p className="text-xs xs:text-sm sm:text-base text-foreground/70 font-semibold max-w-sm mx-auto sm:mx-0">
//                             From our farms and selected sources to your kitchen, factory, warehouse or global market.
//                         </p>
//                         <div className="flex items-center gap-4 justify-center sm:justify-start pt-1 pb-1">
//                             <div className="leading-tight">
//                                 <p className="text-[9px] xs:text-[10px] sm:text-xs text-foreground/50 font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase">
//                                     Fruits · Vegetables · Herbs · Powders
//                                 </p>
//                             </div>
//                         </div>

//                         {/* Button Container */}
//                         <div className="flex flex-row items-center justify-center sm:justify-start gap-2 xs:gap-3 sm:gap-4 pt-2 w-full">
//                             <Link
//                                 href="/product"
//                                 className="group/btn relative overflow-hidden bg-forest border-2 border-forest text-white flex-1 sm:flex-none min-w-0 sm:min-w-[200px] px-3 xs:px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl text-[10px] xs:text-xs font-extrabold tracking-[0.08em] sm:tracking-[0.12em] uppercase whitespace-nowrap text-center hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-[0_6px_20px_rgba(36,56,34,0.12)] hover:shadow-[0_8px_25px_rgba(36,56,34,0.22)] active:shadow-[0_4px_12px_rgba(36,56,34,0.15)] cursor-pointer z-10"
//                             >
//                                 <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[125%] aspect-square rounded-t-[50%] bg-white translate-y-full transition-transform duration-[750ms] ease-in-out z-0 group-hover/btn:translate-y-[12%]" />

//                                 <span className="relative z-10 whitespace-nowrap transition-colors duration-300 group-hover/btn:text-forest">
//                                     EXPLORE PRODUCTS
//                                 </span>
//                             </Link>

//                             <Link
//                                 href="/quote"
//                                 className="group/btn2 relative overflow-hidden bg-transparent border-2 border-foreground text-foreground flex-1 sm:flex-none min-w-0 sm:min-w-[200px] px-3 xs:px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl text-[10px] xs:text-xs font-extrabold tracking-[0.08em] sm:tracking-[0.12em] uppercase whitespace-nowrap text-center hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer z-10"
//                             >
//                                 <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[125%] aspect-square rounded-t-[50%] bg-foreground translate-y-full transition-transform duration-[750ms] ease-in-out z-0 group-hover/btn2:translate-y-[12%]" />

//                                 <span className="relative z-10 whitespace-nowrap transition-colors duration-300 group-hover/btn2:text-white">
//                                     REQUEST A QUOTE
//                                 </span>
//                             </Link>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Right Half */}
//                 <div className="w-full h-full min-h-[100px] lg:min-h-[200px] relative flex justify-end items-stretch z-15">
//                     <Image
//                         src="/images/tomato-packates.png"
//                         alt="Dishes made with Drymato Foods India ingredients"
//                         fill
//                         sizes="(max-width: 504px) 70vw, 30vw"
//                         className="w-full h-full object-cover object-left"
//                     />
//                 </div>

//             </div>

//         </section>
//     );
// }




"use client";

import Image from "next/image";
import Link from "next/link";

export default function PreFooterBanner() {
    return (
        <section className="relative w-full bg-surface overflow-hidden">

            <div className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 lg:grid-cols-[1fr_440px_1.25fr] xl:grid-cols-[1fr_460px_1.25fr] 2xl:grid-cols-[1fr_500px_1.25fr] items-center gap-y-5 sm:gap-y-6 lg:gap-x-6 xl:gap-x-8 px-4 sm:px-6 lg:px-4 xl:px-8 py-8 sm:py-10 lg:py-12 xl:py-16">

                {/* Left Image */}
                <div className="relative group/jar flex items-center justify-center w-[60%] sm:w-[45%] lg:w-full max-w-[230px] sm:max-w-[300px] lg:max-w-[440px] aspect-[1.35] justify-self-center">

                    {/* Background Glow */}
                    <div className="absolute w-[85%] aspect-square bg-sage/20 rounded-full blur-2xl -z-10 group-hover/jar:scale-110 transition-transform duration-700" />

                    <Image
                        src="/images/banana-chips-packate.png"
                        alt="Drymato dehydrated banana chips"
                        fill
                        sizes="(max-width: 640px) 60vw, (max-width: 1024px) 45vw, (max-width: 1536px) 28vw, 440px"
                        className="object-contain object-center transition-transform duration-500 group-hover/jar:scale-105 drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)]"
                    />
                </div>

                {/* Center Content */}
                <div className="relative z-20 w-full min-w-0 max-w-[500px] mx-auto space-y-4 sm:space-y-5 text-center lg:text-left">

                    <h2 className="text-[30px] sm:text-4xl md:text-[42px] lg:text-[40px] xl:text-[48px] 2xl:text-[52px] font-bold text-foreground leading-[1.17] tracking-tight font-sans">
                        Let&apos;s Build Your <br />
                        Ingredient Supply.
                    </h2>

                    <p className="text-sm sm:text-base text-foreground/70 font-semibold leading-relaxed max-w-[420px] mx-auto lg:mx-0">
                        From our farms and selected sources to your kitchen,
                        factory, warehouse or global market.
                    </p>

                    {/* Categories */}
                    <div className="flex items-center justify-center lg:justify-start py-1">
                        <p className="text-[9px] sm:text-[11px] xl:text-xs text-foreground/50 font-bold tracking-[0.16em] sm:tracking-[0.22em] uppercase leading-relaxed">
                            Fruits · Vegetables · Herbs · Powders
                        </p>
                    </div>

                    {/* Button Container */}
                    <div className="flex flex-row items-center justify-center lg:justify-start gap-2 sm:gap-4 pt-2 w-full max-w-[440px] mx-auto lg:mx-0">

                        <Link
                            href="/product"
                            className="group/btn relative overflow-hidden bg-forest border-2 border-forest text-white flex-1 min-w-0 px-2 sm:px-4 py-3 sm:py-3.5 rounded-xl text-[10px] sm:text-xs font-extrabold tracking-[0.06em] sm:tracking-[0.12em] uppercase whitespace-nowrap text-center hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-[0_6px_20px_rgba(36,56,34,0.12)] hover:shadow-[0_8px_25px_rgba(36,56,34,0.22)] active:shadow-[0_4px_12px_rgba(36,56,34,0.15)] cursor-pointer z-10"
                        >
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[125%] aspect-square rounded-t-[50%] bg-white translate-y-full transition-transform duration-[750ms] ease-in-out z-0 group-hover/btn:translate-y-[12%]" />

                            <span className="relative z-10 whitespace-nowrap transition-colors duration-300 group-hover/btn:text-forest">
                                EXPLORE PRODUCTS
                            </span>
                        </Link>

                        <Link
                            href="/quote"
                            className="group/btn2 relative overflow-hidden bg-transparent border-2 border-foreground text-foreground flex-1 min-w-0 px-2 sm:px-4 py-3 sm:py-3.5 rounded-xl text-[10px] sm:text-xs font-extrabold tracking-[0.06em] sm:tracking-[0.12em] uppercase whitespace-nowrap text-center hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer z-10"
                        >
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[125%] aspect-square rounded-t-[50%] bg-foreground translate-y-full transition-transform duration-[750ms] ease-in-out z-0 group-hover/btn2:translate-y-[12%]" />

                            <span className="relative z-10 whitespace-nowrap transition-colors duration-300 group-hover/btn2:text-white">
                                REQUEST A QUOTE
                            </span>
                        </Link>

                    </div>
                </div>

                {/* Right Image */}
                <div className="relative w-[80%] sm:w-[60%] lg:w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[560px] aspect-[1.3] justify-self-center">

                    <Image
                        src="/images/tomato-packates.png"
                        alt="Drymato dehydrated tomato packets"
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 60vw, (max-width: 1536px) 35vw, 560px"
                        className="object-contain object-center drop-shadow-[0_10px_20px_rgba(0,0,0,0.06)]"
                    />
                </div>

            </div>
        </section>
    );
}