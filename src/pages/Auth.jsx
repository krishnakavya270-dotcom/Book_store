import { useFormik } from 'formik'
import { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import { googleLoginAPI, loginAPI, registerAPI } from '../services/allAPI'
import { ToastContainer, toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth({ insideRegister }) {
  const [togglePasswordType, setTogglePasswordType] = useState(false)
  const navigate = useNavigate()
  const formik = useFormik({
    initialValues: {
      username: "Demo",
      email: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, "must be atleast 3 characters").required("required"),
      email: Yup.string().email("invalid email").required("required"),
      password: Yup.string().required("required")
    }),
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      if (insideRegister) {
        handleRegister(values)
      } else {
        console.log("Login API call");
        handleLogin(values)
      }
      resetForm()
    }
  })
  const handleLogin = async (userData) => {
    const result = await loginAPI(userData)
    console.log(result);
    if (result.status == 200) {
      toast.success("login success")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("users", JSON.stringify(result.data.user))
      setTimeout(() => {
        if (result.data.user.role == 'admin') {
          navigate('/admin')
        } else {
          navigate('/')
        }
      }, 2500);
    } else {
      toast.error(result.response)
    }
  }

  const handleRegister = async (userData) => {
    const result = await registerAPI(userData)
    console.log(result);

    if (result.status == 201) {
      toast.success("Register successful...please login")
    } else {
      toast.error(result.response)
    }
    navigate('/login')
  }



  const handleGoogleLogin = async (credentialResponse) => {
    console.log(credentialResponse);

    const {email,name,picture} = jwtDecode(credentialResponse.credential)
    console.log(email,name,picture);
    //api call
    const result = await googleLoginAPI({username:name,email,picture,password:"google password"})
    if(result.status==200){
      toast.success("login success")
      sessionStorage.setItem("token",result.data.token)
      sessionStorage.setItem("users",JSON.stringify(result.data.user))
      setTimeout(()=>{
        if(result.data.user.role=='admin'){
        navigate('/admin')
      }else{
        navigate(('/'))
      }
      },2500)
      }
    }

  return (
    <div className='w-full min-h-screen flex justify-center items-center  bg-[url(/img2.png)] bg-cover bg-center text-white'>
      <div className='p-10'>
        <h1 className=' font-bold text-3xl text-center'>BOOK STORE</h1>
        <div style={{ width: '400px' }} className='bg-black text-white p-5 flex justify-center items-center flex-col my-5'>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%' }} className='border mb-5 flex justify-center items-center'> <FaUser className='text-3xl' />
          </div>
          <h1 className='text-2xl'>{insideRegister ? "Register" : "Login"}</h1>
          <form onSubmit={formik.handleSubmit} className='my-5 w-full'>
            {/* username */}

            {
              insideRegister &&
              <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange} type="text" placeholder='username' className='bg-white text-black p-2 my-5 w-full rounded' />

                <div className='text-yellow-400 text-xs mb-4'>{formik.errors.username}</div>
              </>
            }
            {/* Email */}
            <input name='email' value={formik.values.email} onChange={formik.handleChange} type="email" placeholder='E mail' className='bg-white text-black p-2 my-5 w-full rounded' />
            <div className='text-yellow-400 text-xs mb-4'>{formik.errors.email}</div>

            {/* password */}
            <div className='flex items-center'>
              <input name='password' value={formik.values.password} onChange={formik.handleChange} type={togglePasswordType ? "text" : "password"} placeholder='password' className='bg-white text-black p-2 my-5 w-full rounded' />

              {
                togglePasswordType ?
                  <FaEyeSlash onClick={() => setTogglePasswordType(!togglePasswordType)} className='text-gray-500 cursor-pointer  ' style={{ marginLeft: '-25px', marginTop: '-5px' }} />

                  :
                  <FaEye onClick={() => setTogglePasswordType(!togglePasswordType)} className='text-gray-500 cursor-pointer  ' style={{ marginLeft: '-25px', marginTop: '-5px' }} />

              }
            </div>
            <div className='text-yellow-400 text-xs mb-4'>{formik.errors.password}</div>

            {/* forgot password */}
            <div className='flex justify-between gap-5'>
              <p className='text-xs text-orange-300'> * Never Share your password with others</p>
              {!insideRegister &&
                <button className='text-xs underline'>Forgot Password</button>
              }
            </div>

            {/* login or register button */}
            <div className='my-5 text-center'>
              {
                insideRegister ?
                  <button type='submit' className='bg-green-500 w-full p-2'>Register</button>
                  :
                  <button type='submit' className='bg-green-500 w-full p-2'>Login</button>
              }

            </div>

            {/* google authentication */}
            {
              !insideRegister &&
              <div className='text-center my-5'>
                <p>--------------------------OR------------------------</p>
                <div className='flex justify-center items-center w-full m-2'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                     handleGoogleLogin(credentialResponse);
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>
              </div>
            }

            <div className='text-center'>
              {
                insideRegister ?
                  <p className='text-blue-500'>Existing User? <Link to={'/login'} className='ms-4 underline'>Login</Link> </p>
                  :
                  <p className='text-blue-500'>New User? <Link to={'/register'} className='ms-4 underline'>Register</Link> </p>
              }

            </div>

          </form>

        </div>
      </div>
      <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </div>
  )
}

export default Auth
