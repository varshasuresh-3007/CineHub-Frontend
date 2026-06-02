import React, { useContext, useEffect, useState } from 'react'
import bg from '../../assets/background-img.png'
import UserHeader from './UserHeader'
import Footer from '../../components/Footer'
import horseVideo from '../../assets/horsevideo.mp4'
import { Link, useNavigate } from 'react-router-dom'
import { getHomeContentAPI } from '../../services/allAPIs'
import { searchKeyContext } from '../../context/Contextshare'




const UserHome = () => {
  const [token,settoken]=useState("")
  const [homeContent,setHomeContent]=useState([])
   const { searchKey, setSearchKey } = useContext(searchKeyContext)
   const navigate=useNavigate()
  const searchContent=()=>{
    const token=sessionStorage.getItem("token")
    if(searchKey==""){
      alert("please enter the title of any book")
    }
    else if(!token){
      alert("please login")
      navigate('/login')
    }
    else if(searchKey && token){
      navigate('/allworks')
    }
    else{
      alert("something went wrong")
    }
  }

    useEffect(()=>{
      if(sessionStorage.getItem("token")){
        const token=sessionStorage.getItem("token")
          settoken(token)
      }
      getHomeContent()
  
    },[])
    console.log(token);
    const getHomeContent = async () => {
  const result = await getHomeContentAPI()
  if (result.status === 200) {
    setHomeContent(result.data)
  }
}
  return (
    <>
    {! token ?
    <div className='text-center mt-5'>
      <p className='text-2xl text-white'>login first</p>
    <Link to={'/login'}><button className='bg-green-900 text-white p-2'>Login</button></Link>
    </div>
    
    :
    <>
    <UserHeader/>
     <div className="w-full bg-cover bg-center text-white" style={{ backgroundImage: `url(${bg})` }}>
      <div className='m-5'>
        <h3>Discover scripts, showcase your talent, and collaborate with creators.</h3>
        <div className="flex items-center gap-3 mb-6">
  <input
    type="text" onChange={(e)=>setSearchKey(e.target.value)}
    placeholder="Search by title or creator..."
    className="w-full px-4 py-2 rounded-lg bg-[#22275a] text-white
               border border-[#D4AF37] focus:outline-none
               focus:ring-2 focus:ring-[#D4AF37]"
  />
  <button onClick={searchContent}>Search</button>

</div>
        <h2>Trending on CineHub</h2>
        <div className='grid lg:grid-cols-3 md:grid-cols-1 gap-3'>
          {homeContent?.length >0?
          homeContent?.map((item)=>(
             <div className='border-2 border-[#D4AF37] rounded p-4'>
            <img src={item.imageurl} alt="" className='w-full h-[300px]' />
            <p>{item.creator}</p>
             <p>{item.title}</p>
             <Link to={`/viewcontent/${item._id}`}><button className='bg-green-900 w-full'>See More</button></Link>
           

          </div>
          ))
          :
          <p>Loading........</p>
          }
      
        
        </div>
      </div>
      
    </div>
    <Footer/>
    </>
    }
   
    </>
     
  )
}

export default UserHome