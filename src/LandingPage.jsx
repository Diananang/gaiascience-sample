import Footer from "./component/Footer";
import Navbar from "./component/Navbar";
import About from "./sections/About";
import FeaturedBrands from "./sections/FeaturedBrands";
import FeaturedProducts from "./sections/FeaturedProducts";
import Hero from "./sections/Hero";
import Products from "./sections/Products";

export default function LandingPage() {
    return(
        <div className="font-roboto">
            <Navbar />
            <Hero /> 
            <div className="px-6 sm:px-10 lg:px-20 space-y-16">
                <About />
                <Products />
                <FeaturedProducts />
                <FeaturedBrands />
            </div>
            <Footer />
        </div>
    )
}