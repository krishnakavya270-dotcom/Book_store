import React, { useEffect, useState } from 'react'
import { FaBars, FaFacebook, FaInstagram, FaPowerOff, FaTwitter, FaUser, FaWhatsapp } from 'react-icons/fa'
import { FaGear } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import axiosInstance from '../../API/axiosInstance'

function Header() {
    const [toggle,setToggle] = useState(false)
    const [dp,setDp] = useState("")
    const [token,setToken] = useState("")
    const [dropDown,setDropdown] = useState(false)
    const [userId,setUserId] = useState("")
    useEffect(()=>{
        if(sessionStorage.getItem("token") && sessionStorage.getItem("users")){
            const userToken = sessionStorage.getItem("token")
            const user = JSON.parse(sessionStorage.getItem("users"))
            setDp(user.picture)
            setToken(userToken)
            setUserId(user?._id)
        }
    },[token])
    return (
        <>
            <div  className='grid grid-cols-3 p-3 bg-[#E8DCC8] text-[#3B2923]'>
                <div className='flex items-center'>
                    <img className='w-12 h-12' src="https://tse2.mm.bing.net/th/id/OIP.gDdy9NZqpXo3S44oMRdtowHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="logo" />
                    <h1 className='text-2xl ms-3 font-bold md:hidden'>Bookstore</h1>
                </div>
                <div className='md:flex justify-center items-center hidden'>
                    <h1 className='text-3xl font-bold'>Bookstore</h1>
                </div>
                <div className='md:flex items-center justify-end hidden gap-3'>
                    <FaInstagram />
                    <FaTwitter />
                    <FaFacebook />
                    <FaWhatsapp />
                   {!token ?  
                    <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white'><FaUser className='me-1' /> Login </Link>
                :
                <div>
                    {/* profile */}
                    <button onClick={() => setDropdown(!dropDown)} className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1'>
    <img
        width={'40px'}
        height={'40px'}
        style={{ borderRadius: '50%' }}
        src={dp === "" ? "https://static.vecteezy.com/system/resources/thumbnails/036/594/092/small_2x/man-empty-avatar-photo-placeholder-for-social-networks-resumes-forums-and-dating-sites-male-and-female-no-photo-images-for-unfilled-user-profile-free-vector.jpg" : dp.startsWith("https://lh3.googleusercontent.com") ? dp : `${axiosInstance.defaults.baseURL}/uploads/${dp}`}
        alt="profile icon"
    />
</button>
                    {/* dropdown */}
                   { dropDown &&
                    <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/9'>
                        {/* link */}
                        <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><FaGear className='me-1'/>Profile</Link>
                        {/* logout */}
                        <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff className='me-1'/>LogOut</button>
                    </div>}
                </div>
                }
                </div>
            </div>
            <nav className='bg-black w-full text-white md:flex justify-center items-center p-3'>

                <div className='flex justify-between items-center text-2xl md:hidden'>
                    <button onClick={()=>setToggle(!toggle)}><FaBars /></button>
                    {!token ?  
                    <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white'><FaUser className='me-1' /> Login </Link>
                :
                <div>
                    {/* profile */}
                    <button onClick={()=>setDropdown(!dropDown)} className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1'>
                        <img width={'40px'} height={'40px'} style={{borderRadius:'50%'}} src={dp==""?"https://tse2.mm.bing.net/th/id/OIP.U0lavRZhl9Y5-e_-UiptAwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3":dp}alt="profile" />
                    </button>
                    {/* dropdown */}
                   { dropDown &&
                    <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/9'>
                        {/* link */}
                        <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><FaGear className='me-1'/>Profile</Link>
                        {/* logout */}
                        <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff className='me-1'/>LogOut</button>
                    </div>}
                </div>
                }

                </div>
                <ul className={toggle? 'flex flex-col':'md:flex hidden'}>
                    <li><Link to={'/'} className='md:mx-4 mt-2'>HOME</Link></li>
                    <li><Link to={'/books'} className='md:mx-4 mt-2'>BOOKS</Link></li>
                    <li><Link to={'/contact'} className='md:mx-4 mt-2'>CONTACT</Link></li>
                </ul>
            </nav>
        </>
    )
}
export default Header
