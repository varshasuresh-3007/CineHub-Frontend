import React, { useEffect, useState } from 'react'
import UserHeader from './UserHeader'
import Footer from '../../components/Footer'
import { Link, useParams } from 'react-router-dom'
import { getAContentAPI } from '../../services/allAPIs'

const ViewContent = () => {
    const [viewContent,setViewContent]=useState("")
    const {id} =useParams()
    // console.log(id);

    const ViewAContent=async(id)=>{
        const result=await getAContentAPI(id)
        console.log(result);
       
        if(result.status==200){
             setViewContent(result.data)
        }
        
    }
    // handle download
    const handleDownload = () => {
  if (!viewContent?.uploadimg?.length) {
    alert("No file available")
    return
  }

  const fileName = viewContent.uploadimg[0]

  // ⚠️ match your backend route (/upload)
  const fileUrl = `http://localhost:4000/upload/${fileName}`

  // create download link
  const link = document.createElement('a')
  link.href = fileUrl
  link.setAttribute('download', fileName)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

    useEffect(()=>{
        ViewAContent(id)
    
    },[])
    
  return (
    <>
    <UserHeader/>
     <div className="bg-white p-6 rounded-lg shadow-md flex gap-6 max-w-5xl mx-auto mt-6 mb-7">
      
      {/* LEFT: Image */}
      <div className="w-1/4">
        <img 
          src={viewContent?.imageurl}
          alt=""
          className="w-full h-auto object-cover rounded"
        />
      </div>

      {/* RIGHT: Details */}
      <div className="flex-1 flex flex-col justify-between">
       
        <div>
          <h1 className="text-2xl font-semibold"></h1>
          <p className="text-gray-500 mb-4">Creator:{viewContent?.creator} </p>

          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <p><span className="font-semibold">Title:{viewContent?.title} </span> </p>
            <p><span className="font-semibold">Language:{viewContent?.language}</span> </p>
            <p><span className="font-semibold">Description:{viewContent?.description}</span> </p>
           
          
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-6 flex gap-4">
            <Link to={'/allworks'}>
             <button 
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            
          >
            Back
          </button></Link>
         

          <button onClick={handleDownload}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            
          >
            Download
          </button>
        </div>
      </div>

    </div>
    <Footer/>
    </>
    
  )
}

export default ViewContent