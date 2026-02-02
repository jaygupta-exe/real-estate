import Image from "next/image";
import ImageSpotlightWrapper from "./ImageSpotlightWrapper";

const ChromaGrid = () => {
    const images = [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    ];

    return (
        <div className="relative group w-full h-full p-8 grid grid-cols-2 gap-4">
            {images.map((src, i) => (
                <div
                    key={i}
                    className={`relative overflow-hidden transition-all duration-700 ease-out border border-zinc-800/50 
            ${i === 0 ? "rounded-tl-[80px]" : ""} 
            ${i === 3 ? "rounded-br-[80px]" : ""}
            hover:border-gold/30 hover:scale-[1.02]`}
                >
                    <ImageSpotlightWrapper>
                        <Image
                            src={src}
                            alt={`Luxury Property ${i + 1}`}
                            fill
                            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                    </ImageSpotlightWrapper>
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent pointer-events-none" />
                </div>
            ))}

            {/* Dynamic Gold Accent Lines */}
            <div className="absolute -top-4 -right-4 w-32 h-32 border-t-2 border-r-2 border-gold/40 pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-2 border-l-2 border-gold/40 pointer-events-none" />
        </div>
    );
};

const Hero = () => {
    return (
        <section className="relative min-h-screen pt-20 flex flex-col md:flex-row items-center bg-zinc-950 overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #333 1px, transparent 0)", backgroundSize: "40px 40px" }} />

            {/* Left Content */}
            <div className="flex-1 w-full px-8 md:px-20 z-10 flex flex-col justify-center gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="h-px w-12 bg-gold" />
                        <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">Premium Living Experience</span>
                    </div>
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-white italic">
                        Discover <br />
                        <span className="gold-text-gradient">Premium</span> <br />
                        Properties
                    </h1>
                    <p className="max-w-md text-zinc-400 text-lg md:text-xl font-light leading-relaxed">
                        Luxury homes &bull; Verified listings &bull; Trusted advisors.
                        Redefining high-end living in the heart of the city.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                    <button className="px-10 py-5 bg-gold text-zinc-950 font-bold uppercase tracking-widest text-sm hover:bg-[#F1D382] transition-all transform hover:-translate-y-1 shadow-lg shadow-gold/10">
                        Call Now
                    </button>
                    <button className="px-10 py-5 border border-zinc-800 text-white font-bold uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-all backdrop-blur-sm">
                        WhatsApp &ndash; Book Visit
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-8 pt-12 border-t border-zinc-900">
                    <div>
                        <div className="text-2xl font-bold text-white">500+</div>
                        <div className="text-zinc-500 text-xs uppercase tracking-widest">Listings</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-white">150+</div>
                        <div className="text-zinc-500 text-xs uppercase tracking-widest">Happy Clients</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-white">25+</div>
                        <div className="text-zinc-500 text-xs uppercase tracking-widest">Awards</div>
                    </div>
                </div>
            </div>

            {/* Right Content - ChromaGrid */}
            <div className="flex-1 w-full h-[60vh] md:h-screen relative flex items-center justify-center p-4">
                <ChromaGrid />
            </div>

            {/* Vertical Brand Text */}
            <div className="absolute right-8 bottom-24 hidden lg:block overflow-hidden h-32">
                <span className="rotate-90 origin-bottom-right text-[10rem] font-bold text-white/[0.02] select-none uppercase tracking-tighter whitespace-nowrap">
                    ESTATE ELITE
                </span>
            </div>
        </section>
    );
};

export default Hero;
