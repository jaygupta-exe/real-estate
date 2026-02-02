import React from "react";

const Contact = () => {
    return (
        <section className="py-32 px-8 md:px-20 bg-zinc-950 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Left: Contact Info */}
                    <div className="space-y-12">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-12 bg-gold" />
                                <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">Get In Touch</span>
                            </div>
                            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                                Let's Find Your <br />
                                <span className="italic">Dream Estate</span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <h4 className="text-gold uppercase tracking-widest text-xs font-bold">Office Address</h4>
                                <p className="text-zinc-400 leading-relaxed">
                                    123 Luxury Lane, Golden Heights<br />
                                    Beverly Hills, CA 90210
                                </p>
                            </div>
                            <div className="space-y-4">
                                <h4 className="text-gold uppercase tracking-widest text-xs font-bold">Contact Details</h4>
                                <p className="text-zinc-400 leading-relaxed">
                                    +1 (555) 000-8888<br />
                                    concierge@estateelite.com
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6">
                            <button className="flex-1 px-8 py-5 bg-gold text-zinc-950 font-bold uppercase tracking-widest text-sm hover:bg-[#F1D382] transition-all flex items-center justify-center gap-3">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.63 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                WhatsApp Us
                            </button>
                            <button className="flex-1 px-8 py-5 border border-zinc-800 text-white font-bold uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-all flex items-center justify-center gap-3">
                                Send Inquiry
                            </button>
                        </div>
                    </div>

                    {/* Right: Map Placeholder */}
                    <div className="relative h-[500px] lg:h-auto min-h-[400px] border border-zinc-800 p-2 group">
                        <div className="absolute inset-0 bg-zinc-900 flex flex-col items-center justify-center gap-4 group-hover:bg-zinc-800/50 transition-colors">
                            <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <span className="text-zinc-500 uppercase tracking-widest text-xs font-bold">Interactive Map Preview</span>
                            {/* Google Maps Iframe Placeholder */}
                            <div className="absolute inset-0 opacity-20 pointer-events-none grayscale contrast-125">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight={0}
                                    marginWidth={0}
                                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Beverly%20Hills,CA+(Estate%20Elite)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
