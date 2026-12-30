import React, { useEffect, useState } from 'react'
import { FaPen, FaUserEdit } from 'react-icons/fa'
import { FaX } from 'react-icons/fa6'
import axiosInstance from '../../API/axiosInstance'
import { ToastContainer, toast } from 'react-toastify';
import { userUpdateAPI } from '../../services/allAPI';
import { useNavigate } from 'react-router-dom';

function Edit() {
  const navigate = useNavigate()
  const [offCanvas,setOffCanvas] = useState(false)
  const [userDetails,setUserDetails] = useState({ username:"",password:"",cpassword:"",picture:"",role:"",bio:"",id:"" })
  const [existingPicture,setExistingPicture] = useState("")
  const [preview,setPreview] = useState("")
  const [imageFiletype,setImageTypeFile] = useState(true)
  const [passwordMatch,setPasswordMatch] = useState(false)

  useEffect(()=>{
    if(sessionStorage.getItem("users")){
      const user = JSON.parse(sessionStorage.getItem("users"))
      setUserDetails({...userDetails,username:user.username,role:user.role,bio:user.bio,id:user._id})
      setExistingPicture(user?.picture)
    }
  },[])

  const handleFileUpload = (e) => {
    const imageFile = e.target.files[0]
    if (!imageFile) return
    if (imageFile.type.startsWith("image/")) {
        setUserDetails(prev => ({
            ...prev,
            picture: imageFile
        }))
        const url = URL.createObjectURL(imageFile)
        setPreview(url)
        setImageTypeFile(false)
    } else {
        setImageTypeFile(true)
        toast.error("Please upload an image file")
    }
}
const checkPasswordMatch = (data) => {
    setUserDetails(prev => ({
        ...prev,
        cpassword: data
    }))

    setPasswordMatch(userDetails.password !== data)
}
   const resetProfileForm = () =>{
    const users = JSON.parse(sessionStorage.getItem("users"))
    setUserDetails({username:users.username,role:users.role,bio:users.bio,id:users._id,password:"",cpassword:"",picture:""})
       setExistingPicture(users.picture)
    setPreview("")
    setImageTypeFile(true)
    setPasswordMatch(false)
    toast.info("Profile form has been reset!")
}
const handleUserUpdate = async () => {
    const { username, password, cpassword, bio, id, picture } = userDetails
    if (!username || !password || !cpassword || !bio) {
        toast.info("Please fill out the form completely")
        return
    }
    if (password !== cpassword) {
        toast.error("Password and confirm password must be same")
        return
    }
    const reqBody = new FormData()
    for (let key in userDetails) {
        if (key !== "picture") {
            reqBody.append(key, userDetails[key])
        } else {
            preview ? reqBody.append("picture", picture) : reqBody.append("picture", existingPicture)
        }
    }
    // API call
    const result = await userUpdateAPI(id, reqBody)
    console.log(result)
    if (result.status === 200) {
        toast.success("Profile updated successfully!")
        setTimeout(()=>{
          sessionStorage.clear()
          navigate('/login')
        },1500)
    } else {
        toast.error("Profile update failed!")
    }
}
  return (
    <div>
        {/* Button */}
      <button onClick={()=>setOffCanvas(true)} className='bg-black text-white p-2 rounded font-bold flex items-center border hover:bg-white hover:text-black cursor-pointer justify-center '><FaUserEdit className='text-2xl me-2'/> Edit</button>
      {/* off Canvas */}
     { offCanvas &&
     <div>
        <div className='bg-gray-500 inset-0 fixed w-full h-full'></div>
        <div className='bg-white h-full z-50 fixed w-90 top-0 left-0'>
          {/* Head */}
          <div className='flex justify-between bg-black text-white p-3 text-2xl'>
            <h1>Update User Profile</h1>
            <FaX onClick={()=>setOffCanvas(false)}/>
          </div>
          {/* body */}
          <div className='flex justify-center items-center my-5 flex-col'>
            <label htmlFor="userprofile">
              <input onChange={e=>handleFileUpload(e)} type="file" id='userprofile' hidden/>
              {
                existingPicture == ""?
                <img style={{height:'100px',width:'100px',borderRadius:'50%'}} src={preview?preview:"https://img.magnific.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg"} alt="user" />
                :
                existingPicture.startsWith("https://lh3.googleusercontent.com")?
                <img style={{height:'100px',width:'100px',borderRadius:'50%'}} src={preview?preview:existingPicture} alt="user" />
                :
                <img style={{height:'100px',width:'100px',borderRadius:'50%'}} src={preview?preview:`${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} alt="" />
              }
              <button style={{marginLeft:'70px',marginTop:'-35px'}} className='bg-black text-white px-2 py-2 rounded z-52 fixed'><FaPen/></button>
            </label>
            {imageFiletype &&<div className='mt-5 text-yellow-500 text-sm'>please upload image file</div>}
            {/* username */}
            <div className='mt-10 mb-3 w-full px-5'>
              <input value={userDetails.username} onChange={e=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder='Username' className='w-full bg-gray-200 rounded p-2' />
            </div>
            {/* password */}
             <div className='mb-3 w-full px-5'>
              <input value={userDetails.password} onChange={e=>setUserDetails({...userDetails,password:e.target.value})}  type="password" placeholder='New password' className='w-full bg-gray-200 rounded p-2' />
            </div>
            {/* new password */}
             <div className=' mb-3 w-full px-5'>
              <input value={userDetails.cpassword} onChange={e=>checkPasswordMatch(e.target.value)}  type="password" placeholder='confirm passsword' className='w-full bg-gray-200 rounded p-2' />
            </div>

           {passwordMatch &&
    <div className='text-sm text-red-500 mb-3'>
        Password and confirm password must be same
    </div>
}
            {/* bio */}
             <div className=' mb-3 w-full px-5'>
              <input value={userDetails.bio} onChange={e=>setUserDetails({...userDetails,bio:e.target.value})}  type="text" placeholder='Bio' className='w-full bg-gray-200 rounded p-2' />
            </div>
            {/* reset and update */}
            <div className='flex justify-end w-full mt-5 px-5 w-full'>
              <button onClick={(resetProfileForm)} className='bg-yellow-600 text-white px-5 py-1 font-bold rounded'>RESET</button>
               <button onClick={handleUserUpdate} className='bg-green-600 text-white px-5 py-1 font-bold rounded ms-3'>UPDATE</button>
  
            </div>
          </div>
        </div>
     </div>
      }
      <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </div>
  )
}

export default Edit
