import Image from "next/image";
import ImageSpotlightWrapper from "./ImageSpotlightWrapper";

const projects = [
    {
        name: "The Obsidian Tower",
        type: "Residential Skyscraper",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
        status: "Ongoing"
    },
    {
        name: "Emerald Bay Resort",
        type: "Luxury Hospitality",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200",
        status: "Completed"
    }
];

const Projects = () => {
    return (
        <section className="py-32 px-8 md:px-20 bg-zinc-950">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-12 bg-gold" />
                            <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">Iconic Developments</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                            Signature <span className="italic">Projects</span>
                        </h2>
                    </div>
                    <button className="px-8 py-4 border border-zinc-800 text-white hover:border-gold transition-all text-xs uppercase tracking-widest font-bold">
                        View Development Portfolio
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {projects.map((project, i) => (
                        <div key={i} className="group relative h-[500px] overflow-hidden">
                            <ImageSpotlightWrapper>
                                <Image
                                    src={project.image}
                                    alt={project.name}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                            </ImageSpotlightWrapper>
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />

                            <div className="absolute bottom-10 left-10 p-2">
                                <div className="flex flex-col gap-2">
                                    <span className="text-gold uppercase tracking-[0.2em] text-xs font-bold">{project.type}</span>
                                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{project.name}</h3>
                                    <div className="flex items-center gap-4">
                                        <span className="px-4 py-1.5 bg-gold/10 border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest">
                                            {project.status}
                                        </span>
                                        <button className="text-white text-xs uppercase tracking-widest font-bold border-b border-white hover:text-gold hover:border-gold transition-all pb-1">
                                            Learn More
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
