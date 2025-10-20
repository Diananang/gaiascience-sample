import { featuredProducts } from "../datas/featuredProducts";

export default function FeaturedProducts() {
    return (
        <section>
            <h2 className="text-2xl font-semibold text-center lg:text-left mb-6">Featured Products</h2>

            <div className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-4 scroll-smooth snap-x snap-mandatory">
                {featuredProducts.map((feat, i) => (
                    <div 
                        key={i} 
                        className="flex flex-col flex-shrink-0 justify-between w-52 h-56 shadow rounded-lg overflow-hidden bg-white transition-transform hover:-translate-y-1 hover:shadow-md snap-start"
                    >
                        <div className="h-40 flex items-center justify-center">
                            <img
                                src={feat.img}
                                alt={feat.title}
                                className="h-3/4 w-full object-contain rounded-md"
                            />
                        </div>
                        <span className="h-1/4 w-full flex items-center justify-center bg-accent rounded-b-lg">
                            <p className="w-full text-center text-sm font-medium px-4 truncate">
                                {feat.title}
                            </p>
                        </span>
                    </div>
                ))}
            </div>
        </section>
    )
}