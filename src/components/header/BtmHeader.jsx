import { useEffect, useState } from 'react'
import { IoMenu } from "react-icons/io5";
import { MdArrowDropDown } from "react-icons/md";
import { Link, useLocation } from 'react-router-dom'
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";



const NavLinks = [
    {title: 'Home', path: '/'},
    {title: 'About', path: '/about'},
    {title: 'Accessories', path: '/accessories'},
    {title: 'Blog', path: '/blog'},
    {title: 'Contact', path: '/contact'}
]

function BtmHeader() {
    const location = useLocation()
    const [categories, setCategories] = useState([])

    const [isCategoryOpen, setIsCategoryOpen] = useState(false)


    useEffect( () => {
        fetch('https://dummyjson.com/products/categories')
        .then(res => res.json())
        .then((data) => setCategories(data))
    },[])

    console.log(isCategoryOpen)

  return (
    <div className='btm-header'>
        

        <div className='container'>
            <nav className='nav'>
                
                
                <div className='category_nav'>
                    <div className="category_btn" onClick={() => setIsCategoryOpen(!isCategoryOpen)}>
                        <IoMenu />
                        <p>Browse Category</p>
                        <MdArrowDropDown />
                    </div>

                    <div className={`category_nav_list ${isCategoryOpen ? 'active' : ''}`}>
                        {categories.map((category) => (
                            <Link key={category.slug} to={category.slug}> {category.name} </Link>
                        ))}
                    </div>
                </div>

                <div className="nav_links">
                    
                    {NavLinks.map((item) => (

                        <li key={item.path} className={location.pathname === item.path  ? 'active' : ''}> <Link to={item.path}>{item.title}</Link> </li>

                    ))}
                </div>



            </nav>

            <div className="sing_regs_icon">
                <Link to="/"> <PiSignInBold /> </Link>
                <Link to="/"> <FaUserPlus /> </Link>
            </div>
        </div>
      
    </div>
  )
}

export default BtmHeader

