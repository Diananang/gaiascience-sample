import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
    return(
        <footer className="px-6 sm:px-10 lg:px-20 py-12 bg-[#1e1e1e] text-white">
            <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">

                {/* Left section */}
                <div className="flex flex-wrap gap-8 w-full lg:w-4/5">
                    <div className="flex flex-col gap-4 w-40">
                        <h3 className="text-base font-semibold">Quick Links</h3>
                        <ul className="flex flex-col gap-2 text-sm">
                            <li className="hover:text-accent transition cursor-pointer"><a href="#home">Home</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#products">Products</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#about-us">About Us</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#brands">Brands</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#careers">Careers</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#services">Services</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#contact">Contact Us</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#promotions">Promotions</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#news&event">News & Events</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#webinars">Webinars</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#our-network">Our Networks</a></li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 w-40">
                        <h3 className="text-base font-semibold">Products</h3>
                        <ul className="flex flex-col gap-2 text-sm">
                            <li className="hover:text-accent transition cursor-pointer"><a href="#general-laboratory">General Laboratory</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#life-science">Life Science</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#bio-reagents&consumables">Bio Reagents & Consumables</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#analytical-science">Analytical Science</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#material-science&nanotechnology">Material Science & Nanotechnology</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#pharmaticals">Pharmaceuticals</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#medical">Medical</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#safety-equipment">Safety Equipment</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#customizations-products">Customizations Products & Turnkey Projects</a></li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4 w-40">
                        <h3 className="text-base font-semibold">Customer Services</h3>
                        <ul className="flex flex-col gap-2 text-sm">
                            <li className="hover:text-accent transition cursor-pointer"><a href="#enquiry">Enquiry</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#help&faq">Help & FAQ</a></li>
                            <li className="hover:text-accent transition cursor-pointer"><a href="#terms&conditions">Terms and Conditions</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col gap-8 items-center lg:items-start">
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-fit p-2 items-center sm:items-start">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15955.315207726822!2d103.795413!3d1.276092!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da1bb92c11911b%3A0x9838aa53b27b2ee0!2sGaia%20Science%20Pte%20Ltd!5e0!3m2!1sen!2sus!4v1760847230580!5m2!1sen!2sus" 
                            frameBorder="0" 
                            width="300" 
                            height="200" 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            >
                        </iframe>
                        <div className="flex flex-col gap-2 text-sm text-center sm:text-left max-w-[300px]">
                            <p>Block 102 E Pasir Panjang Road #02-07, Singapore-118529</p>
                            <p>+65 6897 2772</p>
                            <p>+65 6270 8884</p>
                            <a href="mailto:enquiry@gaiascience.com.sg">enquiry@gaiascience.com.sg</a>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 p-2 w-[300px] sm:w-[350px]">
                        <h3 className="text-base font-semibold ">Subscribe Email</h3>
                        <input 
                            type="text" 
                            placeholder="Your Full Name" 
                            className="p-2 rounded-lg bg-white text-sm text-gray-600"
                        />
                        <input 
                            type="email" 
                            placeholder="Your Email"
                            className="p-2 rounded-lg bg-white text-sm text-gray-600" 
                        />
                        <button className="bg-accent p-2 rounded-lg font-semibold text-gray-600 hover:bg-accent/80 transition">Subscribe</button>
                    </div>

                    <div className="flex justify-center sm:justify-between gap-4 flex-wrap p-2 w-[300px] sm:w-[350px]">
                        <a href="#facebook" className="bg-main p-2 rounded-full"><FaFacebook size={24}/></a>
                        <a href="#instagram" className="bg-main p-2 rounded-full"><FaInstagram size={24}/></a>
                        <a href="#linkedin" className="bg-main p-2 rounded-full"><FaLinkedin size={24}/></a>
                        <a href="#tiktok" className="bg-main p-2 rounded-full"><FaTiktok size={24}/></a>
                        <a href="#twitter" className="bg-main p-2 rounded-full"><FaXTwitter size={24}/></a>
                        <a href="#youtube" className="bg-main p-2 rounded-full"><FaYoutube size={24}/></a>
                    </div>
                </div>
            </div>

            <span className="block border-t border-gray-700 text-center text-sm mt-8 pt-4">Copyright &copy; 2025 Gaiascience Pte. Ltd. All Rights Reserved.</span>
        </footer>
    )
}