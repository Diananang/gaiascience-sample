import { products } from "../datas/products";

export default function Products() {
    return (
        <section>
            <h2 className="text-2xl font-semibold text-center lg:text-left mb-6">Our Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {products.map((prod, i) => (
                    <div 
                        key={i} 
                        className="flex flex-col items-center bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300"
                    >
                        <img 
                            src={prod.img} 
                            alt={prod.title} 
                            className="w-48 h-48 object-contain mb-4"
                        />
                        <span className="text-base font-medium text-center">{prod.title}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}