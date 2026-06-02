import React, { useEffect, useRef, useState } from 'react'
import Footer from '../../components/Footer'
import UserHeader from '../../users/component/UserHeader'
import { AdminSettingsAPI, getAdminContentAPI, getAllUsersAPI, getApproveContentAPI } from '../../services/allAPIs';
import { Link } from 'react-router-dom';
import { BarChart, Legend, XAxis, YAxis,CartesianGrid, Tooltip, Bar,ResponsiveContainer, PieChart,Pie} from 'recharts';



const AdminHome = () => {
  const data = [
  {
    name: 'Page A',
    uv: 4000,
    pv: 2400,
  },
  {
    name: 'Page B',
    uv: 3000,
    pv: 1398,
  },
  {
    name: 'Page C',
    uv: 2000,
    pv: 9800,
  },
  {
    name: 'Page D',
    uv: 2780,
    pv: 3908,
  },
  {
    name: 'Page E',
    uv: 1890,
    pv: 4800,
  },
  {
    name: 'Page F',
    uv: 2390,
    pv: 3800,
  },
  {
    name: 'Page G',
    uv: 3490,
    pv: 4300,
  },
];
   const [token, setToken] = useState("");
  const [allContent, setAllContent] = useState([]);
   const [allUser, setAllUser] = useState([]);
  const [activePage, setActivePage] = useState("home");
  const [adminSettings,setAdminSettings]=useState({
    email:"",password:"",cpassword:"",profile:""
  })
  console.log(adminSettings);
  const [preview,setPreview]=useState("")
  const fileInputRef = useRef(null);
  
// function for get all content start here
const getAllContentAdmin=async(token)=>{
    const reqHeader = {
     Authorization: `Bearer ${token}`,
  };
  const result=await getAdminContentAPI(reqHeader)
  console.log(result.data);
  if(result.status==200){
    setAllContent(result.data)
  }
}
// function for get all content ends here

// function for approving content start here

const ApproveBook = async (data) => {
  const reqHeader = {
    Authorization: `Bearer ${token}`,
  };

  const result = await getApproveContentAPI(data, reqHeader);
  console.log(result.data);
  getAllContentAdmin(token);
};
// function for approving content ends here


// function for get all user strat here
const getAllUser=async(token)=>{
     const reqHeader = {
     Authorization: `Bearer ${token}`,
  };
  const result=await getAllUsersAPI(reqHeader)
if(result.status==200){
  setAllUser(result.data)
}
}
// function for get all user ends here

// function for admin profile reset starts here
const handleReset = () => {
  setAdminSettings({
    email: "",
    password: "",
    cpassword: "",
    profile: ""
  });

  setPreview("");

  if (fileInputRef.current) {
    fileInputRef.current.value = ""; // ✅ THIS IS THE KEY
  }
};
// function for admin profile reset ends here

const handleProfile = (e) => {
  const file = e.target.files[0]; // get the file from event
  if (file) {
    setAdminSettings({
      ...adminSettings,
      profile: file
    });

    const url = URL.createObjectURL(file); // use file directly
    setPreview(url);
    console.log(url);
    

    
  }
};

// handleupdate strats here
const handleUpdate=async()=>{
  const {email,password,cpassword,profile}=adminSettings
  if(!email|| !password || !cpassword ||!profile){
    alert("please enter the details")
  }
  else{
  const reqHeader = {
     Authorization: `Bearer ${token}`,
  };
 const reqBody = new FormData()
reqBody.append("email", email)
reqBody.append("password", password)
reqBody.append("profile", profile)
    const result =await AdminSettingsAPI(reqBody,reqHeader)
    console.log(result);
    if(result.status==200){
      alert("updated successfully")
       setAdminSettings({
    email: "",
    password: "",
    cpassword: "",
    profile: ""
  });
  setPreview("");
    }
    else{
      alert("something went wrong")
         setAdminSettings({
    email: "",
    password: "",
    cpassword: "",
    profile: ""
  });
  setPreview("");
    }
    
  }
}

// useeffect starts here
      useEffect(()=>{
        if(sessionStorage.getItem("token")){
            const tok=sessionStorage.getItem("token")
              setToken(tok)
              getAllContentAdmin(tok)
               getAllUser(tok);
          }
        },[])
// useeffect ends here  



      // pie chart section start here
const data01 = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
  { name: 'Group D', value: 200 },
];
const data02 = [
  { name: 'A1', value: 100 },
  { name: 'A2', value: 300 },
  { name: 'B1', value: 100 },
  { name: 'B2', value: 80 },
  { name: 'B3', value: 40 },
  { name: 'B4', value: 30 },
  { name: 'B5', value: 50 },
  { name: 'C1', value: 100 },
  { name: 'C2', value: 200 },
  { name: 'D1', value: 150 },
  { name: 'D2', value: 50 },
];
 // pie chart section ends here


  return (
    <>
      <UserHeader />

      <div className="bg-[#1B1F3B] text-white p-6 min-h-screen">
        <div className="flex gap-6">

          {/* LEFT MENU */}
          <div className="w-full md:w-[30%] bg-[#22275a] p-5 rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Admin Panel</h2>

            <div className="space-y-4">
              <button
                className="w-full text-left"
                onClick={() => setActivePage("home")}
              >
                Home
              </button>

              <button
                className="w-full text-left"
                onClick={() => setActivePage("contents")}
              >
                All Contents
              </button>
              <button
                className="w-full text-left"
                onClick={() => setActivePage("User")}
              >
                User Details
              </button>

              <button
                className="w-full text-left"
                onClick={() => setActivePage("settings")}
              >
                Settings
              </button>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full md:w-[70%]">

            {/* 🏠 HOME / DASHBOARD */}
            {activePage === "home" && (
              <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#22275a] p-6 rounded-xl">
                  <p>Total Contents</p>
                  <h2 className="text-3xl font-bold">{allContent.length}</h2>
                </div>

                <div className="bg-[#22275a] p-6 rounded-xl">
                  <p>Pending Approval</p>
                  <h2 className="text-3xl font-bold">
                    {allContent.filter(i => i.status === "Pending").length}
                  </h2>
                </div>

                <div className="bg-[#22275a] p-6 rounded-xl">
                  <p>Approved</p>
                  <h2 className="text-3xl font-bold">
                    {allContent.filter(i => i.status === "approved").length}
                  </h2>
                </div>
                 <div className="bg-[#22275a] p-6 rounded-xl">
                  <p>Total Users</p>
                  <h2 className="text-3xl font-bold">{allUser.length}
                  </h2>
                </div>
                <div className="bg-[#22275a] p-6 rounded-xl">
                  <p>Subscribed Users</p>
                  <h2 className="text-3xl font-bold">{allUser.filter(i=>i.isSubscribed ===true).length}
                  </h2>
                </div>
              

              </div>
              <div className="bg-[#22275a] p-6 rounded-xl h-[350px] mt-6">
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="pv" fill="#8884d8" />
      <Bar dataKey="uv" fill="#82ca9d" />
    </BarChart>
  </ResponsiveContainer>
</div>
<div className="bg-[#22275a] p-6 rounded-xl h-[350px] mt-6">
  <ResponsiveContainer width="100%" height="100%">
    <PieChart>
      <Pie
        data={data01}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius="50%"
        fill="#8884d8"
      />
      <Pie
        data={data02}
        dataKey="value"
        cx="50%"
        cy="50%"
        innerRadius="60%"
        outerRadius="80%"
        fill="#82ca9d"
        label
      />
      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
</div>
              </>
              
            )}

          {/* 📋 ALL CONTENTS */}
{activePage === "contents" && (
  <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-5">
    {allContent.map(item => (
      <div
        key={item._id}
        className="border-2 border-yellow-500 rounded p-4"
      >
        <img
          src={item.imageurl}
          alt=""
          className="w-full h-[250px] object-cover"
        />
        <p>{item.creator}</p>
        <p>{item.title}</p>

        {/* Show Approve button only if pending */}
        {item.status.toLowerCase() === "pending" && (
          <button
            className="bg-green-700 w-full mt-3 p-2 rounded"
            onClick={() => ApproveBook(item)}
          >
            Approve
          </button>
        )}

        {/* Show approved image only if approved */}
        {item.status.toLowerCase() === "approved" && (
          <div className="flex justify-center mt-3">
            <img
              src="https://cdn.vectorstock.com/i/500p/49/97/approved-checkmark-symbol-business-badge-logo-vector-56334997.jpg"
              alt="approved"
              className="w-20 h-20"
            />
          </div>
        )}

        <Link to={`/viewcontent/${item._id}`}>
          <button className="bg-blue-700 w-full mt-2 p-2 rounded">
            View
          </button>
        </Link>
      </div>
    ))}
  </div>
)}

 {/* user details */}
{activePage === "User" && (
  <>
    <h2 className="text-xl mb-2">User Details</h2>

    {allUser.map((item) => (
      <div
        key={item._id}
        className="bg-[#22275a] p-6 rounded-xl mb-4"
      >
        <div>
          <p>ID: {item._id}</p>
          <p>Full Name: {item.fullname}</p>
          <p>Email: {item.email}</p>
          <p>Password: {item.password}</p>
          <p>Subscribed: {item.isSubscribed ? "Yes" : "No"}</p>
        </div>
      </div>
    ))}
  </>
)}

          

            {/* ⚙️ SETTINGS */}
           {activePage === "settings" && (
  <div className="bg-[#22275a] p-8 rounded-xl">
    <h2 className="text-2xl font-semibold mb-6">Settings</h2>

    <div className="grid md:grid-cols-2 gap-10 items-center">
      
      {/* LEFT CONTENT */}
      <div className="text-gray-300 text-sm leading-relaxed">
        <p className="mb-4">
          Manage your admin profile settings here. You can update your username,
          change your password, and secure your account.
        </p>
        <p className="mb-4">
          Make sure to use a strong password that includes uppercase letters,
          numbers, and special characters.
        </p>
        <p>
          These settings help keep your admin account safe and personalized.
        </p>
      </div>

      {/* RIGHT FORM */}
      <div className="bg-[#1B1F3B] p-6 rounded-xl shadow-lg">
        
        {/* PROFILE IMAGE */}
        <div className="relative flex justify-center mb-6">
         <div className="w-28 h-28 rounded-full bg-gray-400 overflow-hidden flex items-center justify-center">
  {preview ? (
    <img
      src={preview}
      alt="Profile Preview"
      className="w-full h-full object-cover"
    />
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-14 h-14 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5.121 17.804A9 9 0 1118.88 6.197 9 9 0 015.12 17.804z"
      />
    </svg>
  )}
</div>



          {/* EDIT ICON */}

{/* Hidden file input */}
<input type="file" id="profileInput" ref={fileInputRef} className="hidden" onChange={handleProfile}
/>

{/* Button triggers file input */}
<button
  type="button"
  onClick={() => document.getElementById("profileInput").click()} className="absolute bottom-2 right-[38%] bg-yellow-500 p-2 rounded-full hover:bg-yellow-400"
>✏️</button>
        </div>

        {/* FORM */}
        <div className="space-y-4">
          <input value={adminSettings.email} onChange={(e)=>setAdminSettings({...adminSettings,email:e.target.value})}
            type="text"
            placeholder="email"
            className="w-full p-3 rounded bg-gray-200 text-black focus:outline-none"
          /><br/><br/>

          <input value={adminSettings.password} onChange={(e)=>setAdminSettings({...adminSettings,password:e.target.value})}
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded bg-gray-200 text-black focus:outline-none"
          /><br/><br/>

          <input value={adminSettings.cpassword} onChange={(e)=>setAdminSettings({...adminSettings,cpassword:e.target.value})}
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 rounded bg-gray-200 text-black focus:outline-none"
          />

          {/* BUTTONS */}
          <div className="flex justify-between mt-6">
            <button type="button" className="bg-orange-500 px-6 py-2 rounded text-white hover:bg-orange-600" onClick={handleReset}>
              Reset
            </button>

            <button type='button' onClick={handleUpdate} className="bg-green-500 px-6 py-2 rounded text-white hover:bg-green-600">
              Update
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
)}


          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default AdminHome