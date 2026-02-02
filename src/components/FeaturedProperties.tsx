import Image from "next/image";
import ImageSpotlightWrapper from "./ImageSpotlightWrapper";

const properties = [
    {
        title: "Azure Marina Villa",
        location: "Malibu, CA",
        price: "$8,500,000",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
        category: "Villa"
    },
    {
        title: "Golden Hour Penthouse",
        location: "Manhattan, NY",
        price: "$12,400,000",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
        category: "Penthouse"
    },
    {
        title: "The Glass House",
        location: "Beverly Hills, CA",
        price: "$15,200,000",
        image: "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&q=80&w=800",
        category: "Modern"
    },
    {
        title: "Celestial Heights",
        location: "Dubai, UAE",
        price: "$9,800,000",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800",
        category: "Estate"
    }
];

const PropertyCard = ({ property }: { property: (typeof properties)[0] }) => {
    return (
        <div className="group flex flex-col gap-5 border border-zinc-900 bg-zinc-900/20 p-4 transition-all hover:border-gold/30">
            <div className="relative aspect-[4/3] overflow-hidden">
                <ImageSpotlightWrapper>
                    <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                </ImageSpotlightWrapper>
                <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-zinc-950/80 backdrop-blur-md text-gold text-[10px] uppercase font-bold tracking-widest border border-gold/30">
                        {property.category}
                    </span>
                </div>
            </div>

            <div className="flex flex-col gap-2 px-1">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-xl font-medium text-white group-hover:text-gold transition-colors">{property.title}</h3>
                        <p className="text-zinc-500 text-sm flex items-center gap-1">
                            <span className="w-1 h-1 bg-gold rounded-full" />
                            {property.location}
                        </p>
                    </div>
                    <div className="text-right">
                        <span className="text-gold font-bold text-lg">{property.price}</span>
                    </div>
                </div>

                <button className="mt-4 w-full py-3 border border-zinc-800 text-zinc-400 text-xs uppercase font-bold tracking-[0.2em] transition-all group-hover:bg-zinc-100 group-hover:text-zinc-950 group-hover:border-white">
                    View Property Details
                </button>
            </div>
        </div>
    );
};

const FeaturedProperties = () => {
    return (
        <section className="py-32 px-8 md:px-20 bg-zinc-950">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-12 bg-gold" />
                            <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">Curated Listings</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                            Featured <span className="italic">Properties</span>
                        </h2>
                    </div>
                    <p className="max-w-xs text-zinc-500 text-sm leading-relaxed">
                        Exploration of architectural excellence and premium living spaces across the globe's most prestigious locations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {properties.map((prop, i) => (
                        <PropertyCard key={i} property={prop} />
                    ))}
                </div>

                <div className="mt-20 flex justify-center">
                    <button className="group flex items-center gap-4 text-gold uppercase tracking-[0.3em] font-bold text-sm">
                        Explore All Listings
                        <span className="w-12 h-px bg-gold transition-all group-hover:w-20" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProperties;
