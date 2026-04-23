import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginAPI, registerAPI } from '../services/allAPI'

function Auth({register}) {
    const [userDetails, setUserDetails] = useState({ name: '', email: '', password: '' })
    const navigate=useNavigate()
 const handleRegister = async (e) => {
    e.preventDefault()

    console.log("inside handleRregister");
    const { name, email, password } = userDetails

    if (name && email && password) {
      try {

        const res = await registerAPI(userDetails)
        console.log(res);
        if (res.status == 200) {
          alert("registration successfull...please login")
          navigate('/login')
          setUserDetails({ name: '', email: '', password: '' })
        }
        else if (res.status == 409) {
         alert(res.response.data)
          navigate('/login')
          setUserDetails({ name: '', email: '', password: '' })

        }
        else {
          alert("Something went wrong..")
          setUserDetails({ name: '', email: '', password: '' })

        }

      }
      catch (err) {
        console.log(err);

      }

    }
    else {
     alert("fill the form completely")
    }


  }
   const handleLogin = async (e) => {
    e.preventDefault()

    const { email, password } = userDetails
    if (email && password) {

      // do api call
      const result = await loginAPI(userDetails)
      console.log(result);
      if (result.status == 200) {
        alert("login successfull")
        sessionStorage.setItem("user", JSON.stringify(result.data.user))
        sessionStorage.setItem("token", result.data.token)
      
          if (result.data.user.role == 'Admin') {
            navigate('/doc-dash')
          }
          else {
            navigate('/user-dash')
          }

        
      }
      else if (result.status == 401) {
       alert(result.response.data)
        setUserDetails({ name: '', email: '', password: '' })
      }
      else if (result.status == 404) {
       alert("invalid email/passwod")
        setUserDetails({ name: '', email: '', password: '' })
      }
      else {
        alert("something went wrong")
        setUserDetails({ name: '', email: '', password: '' })
      }


    }
    else {
     alert("Enter the field completely")
    }
  }
  return (
     <div className='w-full min-h-screen flex items-center justify-center  flex-col bg-[url("/backroundimage.jpg")] bg-cover'>

      <div className=''>
        <h1 className='text-3xl text-white font-bold my-5 text-center'>BOOK STORE</h1>
        <div className='bg-black  text-white p-5 flex flex-col justify-center items-center rounded w-90'>

          <div className='border border-white rounded-full flex items-center justify-center' style={{ height: '80px', width: '80px' }}>

           <i className="fa-soild fa-user text-xl text-white"></i>

          </div>
          <h3 className='mt-5 font-bold text-xl'>
            {register ? 'Register' : 'Login'}</h3>
           <form >
            {register &&
              <input value={userDetails.name} onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })} type="text" placeholder='User Name' className='bg-white w-full rounded p-1 placeholder-gray-500 my-2 text-black' />
            }
            <input value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} type="email" placeholder='Email Id' className='bg-white w-full rounded p-1 placeholder-gray-500 my-2  text-black' />
            <div className='flex items-center'>
              <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="password" placeholder='Password' className='bg-white w-full rounded p-1 placeholder-gray-500 my-2  text-black' />
              {/* {
                viewPasswordStatus ?
                  <FontAwesomeIcon onClick={() => setViewPasswordStatus(!viewPasswordStatus)} icon={faEyeSlash} className='text-gray-500 cursor-pointer' style={{ marginLeft: '-30px' }} />
                  :
                  <FontAwesomeIcon onClick={() => setViewPasswordStatus(!viewPasswordStatus)} icon={faEye} className='text-gray-500 cursor-pointer' style={{ marginLeft: '-30px' }} />
              } */}
            </div>
            <p className='text-yellow-500 text-xs text-left'>* Never share the password with others
              {
                register ?
                  <button className='w-full bg-green-800 rounded p-2 text-white font-bold my-4' onClick={(e) => handleRegister(e)}>Register</button>
                  :
                  <button className='w-full bg-green-800 rounded p-2 text-white font-bold my-4' onClick={(e) => handleLogin(e)}>Login</button>

              }
                                                                      </p>
         
            <div className='text-center mt-3'>
              {
                register ?
                  <p className='text-sm'>Are You Already a User? <Link className='text-blue-700 underline' to={'/login'}>Login</Link> </p>
                  :
                  <p className='text-sm'>Are You a New User? <Link className='text-blue-700 underline' to={'/reg'}>SignUp</Link> </p>
              }
            </div>
          </form>
        </div>


      </div>



    </div>
  )
}

export default Auth