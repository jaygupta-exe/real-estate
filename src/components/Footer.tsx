import React from "react";

const Footer = () => {
    return (
        <footer className="bg-zinc-950 pt-24 pb-12 px-8 md:px-20 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* Brand Column */}
                    <div className="space-y-8 flex flex-col items-start lg:col-span-1">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center font-bold text-zinc-950 tracking-tighter">
                                EE
                            </div>
                            <span className="text-xl font-semibold tracking-[0.2em] text-white">
                                ESTATE <span className="text-gold">ELITE</span>
                            </span>
                        </div>
                        <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                            Defining the future of luxury real estate through curated excellence and unparalleled market expertise.
                        </p>
                        <div className="flex gap-4">
                            {['FB', 'TW', 'IG', 'LI'].map((social) => (
                                <a key={social} href="#" className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 text-xs hover:border-gold hover:text-gold transition-all">
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-8">
                        <h4 className="text-white text-sm font-bold uppercase tracking-widest font-editorial">Company</h4>
                        <ul className="space-y-4 text-zinc-500 text-sm">
                            <li><a href="#" className="hover:text-gold transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Our Team</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Prime Press</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-8">
                        <h4 className="text-white text-sm font-bold uppercase tracking-widest font-editorial">Services</h4>
                        <ul className="space-y-4 text-zinc-500 text-sm">
                            <li><a href="#" className="hover:text-gold transition-colors">Property Management</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Investment Strategy</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Legal Assistance</a></li>
                            <li><a href="#" className="hover:text-gold transition-colors">Interior Design</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-8">
                        <h4 className="text-white text-sm font-bold uppercase tracking-widest font-editorial">Newsletter</h4>
                        <p className="text-zinc-500 text-sm">Subscribe to receive curated luxury listings.</p>
                        <div className="flex gap-2 p-1 border border-zinc-800 focus-within:border-gold/50 transition-all">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="bg-transparent border-none text-white text-sm px-3 py-2 outline-none w-full"
                            />
                            <button className="bg-gold px-4 py-2 text-zinc-950 font-bold text-xs uppercase tracking-widest">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-zinc-600 text-xs uppercase tracking-widest">
                        © 2026 ESTATE ELITE. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-8 text-zinc-600 text-[10px] uppercase font-bold tracking-widest">
                        <a href="#" className="hover:text-gold transition-all">Privacy Policy</a>
                        <a href="#" className="hover:text-gold transition-all">Terms of Service</a>
                        <a href="#" className="hover:text-gold transition-all">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
