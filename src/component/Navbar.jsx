import { useState } from 'react'
import logo from '../assets/logo.png'
import { FaCaretDown, FaCaretUp, FaSearch } from "react-icons/fa";
import { MdMenu } from "react-icons/md";

export default function Navbar () {
    const [open, setOpen] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [selectedCountry, setSelectedCountry] = useState({
        name: "Singapore",
        flag: "https://flagcdn.com/w40/sg.png"
    })

    const countries = [
        {name: "Singapore", flag: "https://flagcdn.com/w40/sg.png"},
        {name: "China", flag: "https://flagcdn.com/w40/cn.png"},
        {name: "Malaysia", flag: "https://flagcdn.com/w40/my.png"},
        {name: "Indonesia", flag: "https://flagcdn.com/w40/id.png"},
        {name: "Myanmar", flag: "https://flagcdn.com/w40/mm.png"},
    ]

    const menus = [
        "Home", 
        "About Us", 
        "Career", 
        "Promotions", 
        "News & Events", 
        "Webinars", 
        "Our Networks"
    ]

    return(
        <header>
            <nav className='relative bg-main px-6 sm:px-10 lg:px-20 py-4'>
                <div className='flex justify-between items-center text-white'>
                    <img 
                        src={logo} 
                        alt="Gaiascience"
                        className='h-16 sm:h-20 object-cover'
                    />
    
                    {/* Nav links */}
                    <ul className='hidden sm:flex gap-6 text-lg font-bold '>
                        <li><a href="#product" className="hover:text-accent transition">Products</a></li>
                        <li><a href="#brands" className="hover:text-accent transition">Brands</a></li>
                        <li><a href="#services" className="hover:text-accent transition">Services</a></li>
                        <li><a href="contact" className="hover:text-accent transition">Contact Us</a></li>
                    </ul>
    
                    {/* Right section */}
                    <div className='flex items-center gap-3 sm:gap-4 mt-4 sm:mt-0'>
    
                        {/* Search */}
                        <div className='flex items-center border-gray-500 text-gray-600 rounded-lg bg-white overflow-hidden'>
                            <input 
                                type="search" 
                                className='text-sm px-2 outline-none w-32 sm:w-40'
                                placeholder='Search products...'
                            />
                            <button className='bg-accent p-2 rounded-lg'>
                                <FaSearch size= {18}/>
                            </button>
                        </div>
    
                        {/* Country dropdown */}
                        <div className='relative'>
                            <button
                                onClick={() => setOpen(!open)}
                                className='flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-600 transition'
                            >
                                <img src={selectedCountry.flag} alt={selectedCountry.name} className='w-6 h-4 object-cover rounded-sm'/>
                                {!open ? (<FaCaretDown />) : (<FaCaretUp />)}
                            </button>
    
                            {open && (
                                <ul className='absolute right-0 mt-2 w-44 bg-white text-black rounded-lg shadow-lg overflow-hidden z-50'>
                                    {countries.map((country, i) => (
                                        <li
                                            key={i}
                                            onClick={() => {
                                                setSelectedCountry(country)
                                                setOpen(false)}}
                                            className='flex items-center gap-2 p-2 hover:bg-gray-100 hover:rounded-lg transition cursor-pointer'
                                        >
                                            <img src={country.flag} alt={country.name} className='w-6 h-4 object-cover rounded-sm'/>
                                            <span>{country.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        
                        {/* Hamburger menu */}
                        <div className='relative'>
                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className='flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-600 transition'
                            >
                                <MdMenu size={24}/>
                            </button>
    
                            {menuOpen && (
                                <ul className='absolute right-0 mt-2 w-52 bg-white text-black rounded-lg shadow-lg overflow-hidden z-50'>
                                    {menus.map ((menu, i) => (
                                        <li
                                            key={i}
                                            onClick={() => setMenuOpen(!menuOpen)}
                                            className='p-2 hover:bg-gray-100 hover:rounded-lg transition cursor-pointer'
                                        >
                                            {menu}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
            <div className='bg-accent h-2'></div>
        </header>
    )
}