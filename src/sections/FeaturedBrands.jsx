import { brands } from "../datas/brands";

export default function FeaturedBrands () {
    return(
        <section className="mb-12">
            <h2 className="text-2xl font-semibold text-center lg:text-left mb-6">Featured Brands</h2>

            <div className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-4 scroll-smooth snap-x snap-mandatory justify-start lg:justify-between">
                {brands.map ((brand, i) => (
                    <div 
                        key={i}
                        className="flex-shrink-0 w-32 sm:w-36 h-24 flex items-center justify-center bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 snap-start"
                    >
                        <img 
                            src={brand.img} 
                            alt={brand.title} 
                            className="w-24 sm:w-28 h-16 object-contain"
                        />
                    </div>
                ))}
            </div>
        </section>
    )
}