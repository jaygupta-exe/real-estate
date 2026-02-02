import React from "react";

const testimonials = [
    {
        name: "Alexander Vance",
        role: "CEO, TechNova",
        quote: "Estate Elite redefined my expectation of luxury real estate. Their attention to detail and market insight is unparalleled.",
        rating: 5
    },
    {
        name: "Elena Rodriguez",
        role: "Investor",
        quote: "The end-to-end support I received made my international property investment seamless. Truly a world-class service.",
        rating: 5
    },
    {
        name: "Julian Brooks",
        role: "Architectural Designer",
        quote: "Finding properties with architectural character is rare. Estate Elite has a curated eye for the extraordinary.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="py-32 px-8 md:px-20 bg-[#0a0a0b]">
            <div className="max-w-7xl mx-auto text-center">
                <div className="mb-20">
                    <div className="inline-flex items-center gap-3 mb-6">
                        <span className="h-px w-8 bg-gold" />
                        <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">Client Voices</span>
                        <span className="h-px w-8 bg-gold" />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                        Trusted by the <span className="italic">Visionaries</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {testimonials.map((t, i) => (
                        <div key={i} className="glass-card p-10 flex flex-col gap-6 text-left relative group hover:border-gold/30 transition-all duration-500">
                            <div className="flex gap-1">
                                {[...Array(t.rating)].map((_, i) => (
                                    <svg key={i} className="w-4 h-4 text-gold fill-gold" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-zinc-300 text-lg font-light leading-relaxed italic">
                                "{t.quote}"
                            </p>
                            <div className="mt-auto">
                                <h4 className="text-white font-bold tracking-tight">{t.name}</h4>
                                <p className="text-gold/60 text-xs uppercase tracking-widest">{t.role}</p>
                            </div>

                            <div className="absolute top-6 right-8 text-white/5 group-hover:text-gold/10 transition-colors">
                                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM14.017 21C14.017 19.8954 13.1216 19 12.017 19H9.01701C7.91245 19 7.01701 19.8954 7.01701 21V23C7.01701 21.8954 7.91245 21 9.01701 21H12.017C13.1216 21 14.017 21.8954 14.017 21ZM5.01701 21L5.01701 18C5.01701 16.8954 5.91245 16 7.01701 16H10.017C11.1216 16 12.017 16.8954 12.017 18V21C12.017 22.1046 11.1216 23 10.017 23H7.01701C5.91245 23 5.01701 22.1046 5.01701 21Z" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
