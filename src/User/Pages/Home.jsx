import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../../Components/Footer'
import { FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { getHomePageBookAPI } from '../../services/allAPI'

function Home() {

  const [homeBooks,setHomeBooks] = useState([])
  console.log(homeBooks);

  useEffect(()=>{
    getHomePageBooks()
  },[])


  const getHomePageBooks = async () =>{
    const result = await getHomePageBookAPI()
    if(result.status==200){
      setHomeBooks(result.data)
    }
  }

  return (
    <>
      <Header />
      {/* hero section */}
      <div style={{ height: "600px" }} className='flex flex-col justify-center items-center bg-[url(/img2.png)] bg-cover text-white '>
        <div style={{ height: "600px", backgroundColor: "rgba(0,0,0,0.6)" }} className='w-full flex flex-col justify-center items-center'>
          <h1 className='text-6xl font-bold p-5'>WonderFul Gifts</h1>
          <p>Gift Your Family and Friends a Book</p>
          <div className='mt-9 flex items-center'>
            <input type="text" placeholder='Search a Book' className='bg-white text-black rounded-3xl w-100 p-2' />
            <FaSearch className='text-gray-500 cursor-pointer' style={{ marginLeft: "-40px" }} />
          </div>
        </div>
      </div>

      {/* New arrivals */}
      <section className='flex flex-col justify-center items-center p-5 my-5 md:px-40'>
        <h1 className='text-3xl font-bold'>NEW ARRIVALS</h1>
        <h1 className='text-4xl my-2'>Explore Our Latest Collection</h1>
        <div className='md:grid grid-cols-4 w-full my-10'>
          {/* //duplicate  */}
         {
          homeBooks.length>0 ?
          homeBooks?.map(book=>(
             <div className='shadow rounded p-3 m-4 md:my:0'>
            <img width={'100%'} height={'300px'} src={book?.imageUrl} alt="book" />
            <div className='flex flex-col justify-center items-center mt-4'>
              <h2 className='text-blue-700 font-bold text-xl'>{book?.author}</h2>
              <h3 className='text-lg font-bold'> {book?.title} </h3>
              <p className='font-bold text-red-500'> $ {book?.discountprice} </p>
            </div>
          </div>
          ))
          :
          <p className='font-bold text-center my-3'>Loading...</p>
         }
        </div>

        <div>
          <Link to={'/books'} className='bg-black p-3 text-white rounded'>Explore More .. </Link>
        </div>
      </section>

      {/* Authors */}
      <section className='md:grid grid-cols-2 items-center gap-10 p-5 md:px-40 my-5'>
        <div className='text-center'>
          <h2 className='font-bold text-xl'>FEATURED AUTHORS</h2>
          <h3 className='text-xl'>Captivates With Every Word</h3>
          <p className='text-justify my-5'>Welcome to the Author Spotlight section of our bookstore website! This feature is designed to celebrate writers, showcase their creative journeys, and help readers discover the minds behind their favorite books.</p>
          <p className='text-justify'>Our Author Features include:</p>
          <p className='text-justify my-4'><span className='font-bold'>✨ Author Profiles : </span>Get to know each author through detailed profiles that highlight their biography, writing style, achievements, and personal inspirations.</p>
          <p className='text-justify'> <span className='font-bold'>📖 Published Works : </span>Explore a curated list of books written by the author with quick access to book details, reviews, and purchase options.  </p>
          <p className='text-justify my-4'><span className='font-bold'>🎤 Interviews & Insights : </span>Exclusive interviews, behind-the-scenes stories, and writing tips that offer a deeper look into the author’s creative world.</p>
        </div>

        <div className='p-5'>
          <img src="https://images.squarespace-cdn.com/content/v1/64bfd6aa127fba0754a78d65/1690617601186-7MS4W32UWBXKFKZTCQ14/authorphotos5-1024x683.jpg" alt="" />
        </div>

      </section>
    {/* Testimonials */}
       <section className='flex flex-col justify-center items-center p-5 my-5 md:px-40'>
        <h1 className='text-3xl font-bold'>TESTIMONIALS</h1>
        <h1 className='text-4xl my-2'>See What Others Are Saying</h1>
        <div className='my-5 flex flex-col justify-center items-center'>
          <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg" alt="" />
          <h1 className='my-5'>Luther King</h1>
          <p>This bookstore has completely changed the way I discover new books. The recommendations are always spot-on, and the delivery is super fast. I love the clean interface and the huge collection! The user experience is amazing! Easy navigation, great deals, and beautifully organized categories. I appreciate how quickly customer support responds too.</p>
          
        </div>
        
      </section>

      <Footer />
    </>
  )
}

export default Home
