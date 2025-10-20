import conserving from '../assets/conserving.jpg'
import promoting from '../assets/promoting.jpg'
import embracing from '../assets/embracing.jpg'
import bringing from '../assets/bringing.jpg'

export default function About() {
    const images = [
        {title: "Conserving", img: conserving},
        {title: "Promoting", img: promoting},
        {title: "Embracing", img: embracing},
        {title: "Bringing", img: bringing}
    ]
    return (
        <section className='flex flex-col gap-6 mt-8'>
            <h2 className='text-2xl font-semibold text-center lg:text-left'>About Us</h2>

            <div className='flex flex-col lg:flex-row justify-between gap-8 items-center lg:items-start'>
                <div className='flex flex-col gap-6 text-[15px] max-w-xl text-justify'>
                    <p>We have a professional team with a collective experience of more than 186 man-years in the Scientific Industry, supplying scientific and laboratory equipment to the universities, research institutions and industries. We are recognized as a team who brings cutting-edge technologies from our partners and principals to our valued customers.</p>
                    <button 
                        className='p-2 border border-accent bg-white hover:bg-accent rounded-lg transition cursor-pointer self-start'
                    >
                        Read more
                    </button>
                </div>

                <div className='grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 w-full lg:w-auto'>
                    {images.map ((item, i) => (
                        <img 
                            key={i} 
                            src={item.img} 
                            alt={item.title} 
                            className='rounded-lg object-cover w-full h-full max-h-48 sm:max-h-56 md:max-h-64'
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}