import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
  import { ToastContainer, toast } from 'react-toastify';
import { googleLoginAPI, loginAPI, registerAPI } from '../../services/allAPIs';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import Header from '../../components/Header';
import Footer from '../../components/Footer';



const Auth = ({register}) => {
  const [userDetails,setUserDetails]=useState({
    fullname:"",email:"",password:"",confirmpassword:""
  })
  const navigate=useNavigate()
  console.log(userDetails);
  // function for register
  const handleregister=async()=>{
    const {fullname,email,password,confirmpassword}=userDetails
    if(!fullname || !email || !password || !confirmpassword){
      toast.info("please fill the form completly")
    }
    else{
      // api call
      const result=await registerAPI({fullname,email,password,confirmpassword})
      console.log(result);
      if(result.status==200){
        toast.success("registration successfull")
        setUserDetails({
          fullname:"",
          email:"",
          password:"",
          confirmpassword:""
        })
        setTimeout(()=>{
          navigate('/login')

        },2000)
        
      }
      else if(result.status==401){
        toast.error("already registered")
      }
      else if(result.status==400){
        toast.error("password does not match")
      }
      else{
        toast.error("something went wrong")
        setUserDetails({
          fullname:"",
          email:"",
          password:"",
          confirmpassword:""
        })
      }
      
    }
  }

  // handle login
  const handleLogin=async()=>{
    const{email,password}=userDetails
    if(!email || !password){
      toast.info("please fill the form")
    }
    else{
      // api call
      const result=await loginAPI({email,password})
      console.log(result);
      
      if(result.status==200){
        toast.success("Login sucessful")
        sessionStorage.setItem("existingUser",JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token",result.data.token)
         setTimeout(()=>{
            if(result.data.existingUser.email=="varsha"){
              navigate('/adminhome')
            }
            else{
              navigate('/userhome')
            }

        },2000)
     
        // setUserDetails({
        //   email:"",
        //   password:""
          
        // })
       
             
      }
      else if(result.status==400){
        toast.error("invalid password")

      }
      else{
        toast.error("something went wrong")
        setUserDetails({
          email:"",
          password:""
          
        })
      }
    }
  }

  // handlegoogle login
 const handleGoogleLogin=async(credentialResponse)=>{
  const details=jwtDecode(credentialResponse.credential)
  console.log(details);
  const result= await googleLoginAPI({fullname:details.name,email:details.email,password:"1234578"})
  console.log(result);
  if(result.status==200){
    toast.success("Login successfull")
    sessionStorage.setItem("existingUser",JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token",result.data.token)
         setTimeout(()=>{
            if(result.data.existingUser.email=="varsha"){
              navigate('/adminhome')
            }
            else{
              navigate('/userhome')
            }

        },2000)
  }
  else{
    toast.error("something went wrong...")
  }
  
  

 }
return (
  <>
  <Header/>
    <div className="min-h-screen flex items-center justify-center bg-[url('https://i.pinimg.com/originals/21/cd/b8/21cdb894dc262b1b668d20c64dd488cd.gif')] bg-cover">

      <div className="backdrop-blur-lg bg-black border border-white/20 shadow-2xl rounded-2xl w-[90%] md:w-[400px] p-8 text-white">

        <h2 className="text-3xl font-bold text-center mb-6">
          {register ? "Create Account" : "Welcome Back"}
        </h2>

        {/* FORM */}
        <form className="space-y-4">

          {register && (
            <input
              value={userDetails.fullname}
              onChange={(e)=>setUserDetails({...userDetails,fullname:e.target.value})}
              type="text"
              placeholder="Full Name"
              className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-200 outline-none focus:ring-2 focus:ring-yellow-400 mb-4"
            />
          )}

          <input
            value={userDetails.email}
            onChange={(e)=>setUserDetails({...userDetails,email:e.target.value})}
            type="email"
            placeholder="Email Address"
            className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-200 outline-none focus:ring-2 focus:ring-yellow-400 mb-4"
          />

          <input
            value={userDetails.password}
            onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})}
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-200 outline-none focus:ring-2 focus:ring-yellow-400 mb-4"
          />

          {register && (
            <input
              value={userDetails.confirmpassword}
              onChange={(e)=>setUserDetails({...userDetails,confirmpassword:e.target.value})}
              type="password"
              placeholder="Confirm Password"
              className="w-full p-3 rounded-lg bg-white/20 placeholder-gray-200 outline-none focus:ring-2 focus:ring-yellow-400 mb-4"
            />
          )}

          {/* BUTTON */}
          <button
            type="button"
            onClick={register ? handleregister : handleLogin}
            className="w-full bg-yellow-400 text-black font-semibold py-2 rounded-lg hover:bg-yellow-500 transition duration-300"
          >
            {register ? "Register" : "Login"}
          </button>
        </form>

        {/* LINKS */}
        {!register ? (
          <>
            <p className="text-right text-sm mt-2 cursor-pointer hover:underline">
              Forgot Password?
            </p>

            <p className="text-center my-4 text-sm">OR</p>

            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={(credentialResponse) => handleGoogleLogin(credentialResponse)}
                onError={() => console.log("Login Failed")}
              />
            </div>

            <p className="text-center mt-4 text-sm">
              New user?{" "}
              <Link to="/register" className="text-yellow-400 hover:underline">
                Register
              </Link>
            </p>
          </>
        ) : (
          <>
            <p className="text-center my-4 text-sm">OR</p>

            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  console.log(credentialResponse);
                }}
                onError={() => console.log("Login Failed")}
              />
            </div>

            <p className="text-center mt-4 text-sm">
              Already registered?{" "}
              <Link to="/login" className="text-yellow-400 hover:underline">
                Login
              </Link>
            </p>
          </>
        )}
      </div>
    </div>

    <ToastContainer theme="colored" position="top-center" autoClose={3000} />
     <Footer />
 </>
);
}

export default Auth