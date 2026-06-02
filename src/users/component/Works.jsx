import React, { useContext, useEffect, useState } from 'react'
import UserHeader from './UserHeader'
import Footer from '../../components/Footer'
import { getAllContentAPI } from '../../services/allAPIs'
import { Link } from 'react-router-dom'
import { searchKeyContext } from '../../context/Contextshare'


const Works = () => {

  const [token,settoken]=useState("")

  const [allContent,setAllContent]=useState([])
  const [tempAllContent,setTempAllContent]=useState([])
 const { searchKey, setSearchKey } = useContext(searchKeyContext)

  

  const getAllContent=async(searchKey,token)=>{
    const reqHeader = {
     Authorization: `Bearer ${token}`,
  };
    const result=await getAllContentAPI(searchKey,reqHeader)
    console.log(result.data)
    if(result.status==200){
      setAllContent(result.data)
      setTempAllContent(result.data)

    }
  }

const filter = (data) => {
  if(data=="nofilter"){
    setAllContent(tempAllContent)
  }
  else{
    setAllContent(
    tempAllContent.filter(
      (item) => item.creator?.toLowerCase() === data.toLowerCase()
    )
  );
  }
  
};

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
        const tok=sessionStorage.getItem("token")
          settoken(tok)
          getAllContent(searchKey,tok)
      }
    

   

  },[searchKey])

  return (
    <>
      <UserHeader />
     {token  ? 
     <div className="bg-[#1B1F3B] text-white p-6">
        <div className="flex gap-6">

          {/* LEFT SIDE (30%) */}
          <div className="w-full md:w-[30%] bg-[#22275a] p-5 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Content Type</h2>
             <div className="space-y-4" onClick={()=>filter("nofilter")}>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" id='nofilter' name="filter" className="accent-green-600" />
                <span className="capitalize text-lg"></span>Show All
              </label>
            </div>

            <div className="space-y-4" onClick={()=>filter("writer")}>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" id='writer' name="filter" className="accent-green-600" />
                <span className="capitalize text-lg">Writer</span>
              </label>
            </div>

            <div className="space-y-4" onClick={()=>filter("director")}>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" id='director' name="filter" className="accent-green-600" />
                <span className="capitalize text-lg">Director</span>
              </label>
            </div>

            <div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input onClick={()=>filter("photographer")} type="radio" id='photographer' name="filter" className="accent-green-600" />
                <span className="capitalize text-lg">photographer</span>
              </label>
            </div>
          </div>

          {/* RIGHT SIDE (70%) */}

            {/* RIGHT SIDE (70%) */}
<div className="w-full md:w-[70%]">
  <div className="flex items-center gap-3 mb-6">
  <input value={searchKey} onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder="Search by title" className="w-full px-4 py-2 rounded-lg bg-[#22275a] text-white
               border border-[#D4AF37] focus:outline-none
               focus:ring-2 focus:ring-[#D4AF37]"
  />

 
</div>


  <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-5">
    {allContent.length > 0 ? (
      allContent.map((item) => (
        <div hidden={item?.status=="Pending" || item?.status=="sold"}
          key={item?._id}
          className="border-2 border-[#D4AF37] rounded p-4"
        >
          <img
            src={item?.imageurl}
            alt=""
            className="w-full h-[300px] object-cover"
          />
          <p>{item?.creator}</p>
          <p>{item?.title}</p>
          <Link  to={`/viewcontent/${item._id}`}><button className="bg-green-900 w-full mt-2">
            See More
          </button></Link>
          
        </div>
      ))
    ) : (
      <p>Loading........</p>
    )}
  </div>

</div>


       
        </div>
      </div> :
      <p>Login First</p>
      }
      

      <Footer />
    </>
  )
}

export default Works
