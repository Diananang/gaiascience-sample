import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import banner1 from'../assets/hero/banner1.png'
import banner2 from'../assets/hero/banner2.png'
import banner3 from'../assets/hero/banner3.png'
import banner4 from'../assets/hero/banner4.png'
import banner5 from'../assets/hero/banner5.png'
import banner6 from'../assets/hero/banner6.png'
import banner7 from'../assets/hero/banner7.png'
import banner8 from'../assets/hero/banner8.png'

export default function Hero(){
    const banners = [
        {title: "2025 End Year Sale", img: banner1},
        {title: "IKA Ready Stock", img: banner2},
        {title: "Hettich", img: banner3},
        {title: "Akoya Bioscience", img: banner4},
        {title: "Autoclave", img: banner5},
        {title: "Mycoplasma Detection Kits & Reagents", img: banner6},
        {title: "Kakuhunter", img: banner7},
        {title: "Cellink", img: banner8},
    ]

    const settings = {
        dots: true, 
        infinite: true, 
        speed: 500, 
        slidesToShow: 1, 
        slidesToScroll: 1, 
        autoplay: true,
        autoplaySpeed: 3000, 
        arrows: false, 
    }

    return (
        <section className="w-full">
            <Slider {...settings}>
                {banners.map ((ban, i) => (
                    <div key={i} className="relative">
                        <img 
                            src={ban.img} 
                            alt={ban.title} 
                            className="w-full object-contain"
                        />
                    </div>
                ))}
            </Slider>
        </section>
    )
}