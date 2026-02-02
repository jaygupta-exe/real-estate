import React from "react";

const features = [
    {
        title: "Verified Listings",
        description: "Every property in our portfolio undergoes a rigorous 100-point verification process for legal and physical integrity.",
        icon: (
            <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "Prime Locations",
        description: "We focus exclusively on the most prestigious neighborhoods and emerging high-value real estate hubs.",
        icon: (
            <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        )
    },
    {
        title: "Trusted Advisors",
        description: "Our consultants provide end-to-end strategic advice, ensuring your investment is secure and profitable.",
        icon: (
            <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75" />
            </svg>
        )
    },
    {
        title: "End-to-End Support",
        description: "From initial paperwork to interior design and property management, we handle everything for you.",
        icon: (
            <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        )
    }
];

const WhyChooseUs = () => {
    return (
        <section className="py-32 px-8 md:px-20 bg-[#070708] border-y border-zinc-900">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <div className="inline-flex items-center gap-3 mb-6">
                        <span className="h-px w-8 bg-gold" />
                        <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">Why Estate Elite</span>
                        <span className="h-px w-8 bg-gold" />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                        Excellence in <span className="italic">Every Detail</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {features.map((feature, i) => (
                        <div key={i} className="flex flex-col gap-6 group">
                            <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center border border-zinc-800 group-hover:border-gold/50 group-hover:bg-gold/5 transition-all duration-500">
                                {feature.icon}
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                                <p className="text-zinc-500 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
