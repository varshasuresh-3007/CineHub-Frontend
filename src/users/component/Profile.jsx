import React, { useEffect, useState } from "react";
import UserHeader from "./UserHeader";
import Footer from "../../components/Footer";
import Subscribe from "./Subscribe";
import { makePaymentAPI, getSubscriptionStatusAPI, getContentAPI, getMyContentAPI, deleteContentAPI, editContentAPI } from "../../services/allAPIs";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [token, setToken] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const navigate=useNavigate()
  const [view, setView] = useState("upload"); // upload | mycontent
const [myContents, setMyContents] = useState([]);

  const [content,setContent] =useState({
    creator:"",
    title:"",
    language:"",
    description:"",
    imageurl:"",
    uploadedFiles:[]
  })
  console.log(content);
  const [preview,setPreview]=useState("")

const handleUpload = (e) => {
  const file = e.target.files[0];
  setContent({ ...content, uploadedFiles: [file] });
  setPreview(URL.createObjectURL(file));
};
  const handleReset=()=>{
    setContent({creator:"",
    title:"",
    language:"",
    description:"",
    imageurl:"",
    uploadedFiles:[]})
    setPreview("")

  }

  const [showModal, setShowModal] = useState(false)
const [selectedId, setSelectedId] = useState("")

const [editContent, setEditContent] = useState({
  creator: "",
  title: "",
  language: "",
  description: "",
  imageurl: "",
  file: null
})

const [editPreview, setEditPreview] = useState("")

const handleEdit = (item) => {
  setSelectedId(item._id)

  setEditContent({
    creator: item.creator,
    title: item.title,
    language: item.language,
    description: item.description,
    imageurl: item.imageurl,
    file: null
  })

  setEditPreview(item.imageurl) // show existing image
  setShowModal(true)
}
const handleEditFile = (e) => {
  const file = e.target.files[0]
  setEditContent({ ...editContent, file })
  setEditPreview(URL.createObjectURL(file))
}
const handleUpdate = async () => {
  const token = sessionStorage.getItem("token")

  const reqBody = new FormData()

  for (let key in editContent) {
    if (key !== "file") {
      reqBody.append(key, editContent[key])
    }
  }

  // ✅ only append file if selected
  if (editContent.file) {
    reqBody.append("file", editContent.file)
  }

  const reqHeader = {
    Authorization: `Bearer ${token}`
  }

  try {
    const result = await editContentAPI(selectedId, reqBody, reqHeader)

    if (result.status === 200) {
      toast.success("Updated successfully")
      setShowModal(false)
      getMyContents()
    } else {
      toast.error("Update failed")
    }
  } catch (err) {
    console.log(err)
  }
}

 const handleSubmit = async () => {
  const { creator, title, language, description, imageurl, uploadedFiles } = content;

  if (!creator || !title || !language || !description || !imageurl || uploadedFiles.length === 0) {
    toast.info("please fill the form");
    return;
  }

  const savedToken = sessionStorage.getItem("token");
  if (!savedToken) {
    toast.error("Please login again");
    return;
  }

  const reqHeader = {
    Authorization: `Bearer ${savedToken}`,
  };

  const reqBody = new FormData();
  for (let key in content) {
    if (key !== "uploadedFiles") {
      reqBody.append(key, content[key]);
    } else {
      reqBody.append("uploadedFiles", content.uploadedFiles[0]);
    }
  }

  const result = await getContentAPI(reqBody, reqHeader);
  console.log(result);

  if (result.status === 200) {
    toast.success("Content uploaded successfully");
    handleReset();
    setTimeout(()=>{
      navigate('/allworks')
    })
  } else if (result.response?.status === 400) {
    toast.warning(result.response.data);
  } else {
    toast.error("Upload failed");
  }
};

  

  // ✅ Get token & subscription status from backend on mount
  useEffect(() => {
    const savedToken = sessionStorage.getItem("token");
    if (!savedToken) return;

    setToken(savedToken);

    const fetchSubscriptionStatus = async () => {
      try {
        const response = await getSubscriptionStatusAPI({
          Authorization: `Bearer ${savedToken}`,
        });

        if (response?.status === 200 || response?.status === 201) {
          const { isSubscribed } = response.data;
          setIsSubscribed(isSubscribed);

          // update sessionStorage
          const storedUser = localStorage.getItem("existingUser");
          if (storedUser) {
            const user = JSON.parse(storedUser);
            user.isSubscribed = isSubscribed;
            localStorage.setItem("existingUser", JSON.stringify(user));
          }
        }
      } catch (err) {
        console.error("Failed to fetch subscription status:", err);
      }
    };

    fetchSubscriptionStatus();
  }, []);

  // 
  useEffect(() => {
  if (view === "mycontent") {
    getMyContents();
  }
}, [view]);

  // ✅ Handle Stripe subscription
  const handleSubscribe = async () => {
    try {
      const savedToken = sessionStorage.getItem("token");
      if (!savedToken) {
        alert("Login first");
        return;
      }

      const response = await makePaymentAPI(
        { plan: "premium" },
        { Authorization: `Bearer ${savedToken}` }
      );

      if (!response?.data?.url) {
        toast.error("Payment session failed");
        return;
      }

      // redirect to Stripe checkout
      window.location.href = response.data.url;
    } catch (err) {
      console.error("Stripe checkout error:", err);
      toast.error("Something went wrong");
    }
  };


  // to get the uploaded content
const getMyContents = async () => {
  const savedToken = sessionStorage.getItem("token");

  const reqHeader = {
    Authorization: `Bearer ${savedToken}`,
  };

  try {
    const result = await getMyContentAPI(reqHeader);
    console.log("API RESULT:", result);

 if (result.status === 200) {
  const data = result.data;

  if (Array.isArray(data)) {
    setMyContents(data);
  } else if (Array.isArray(data.data)) {
    setMyContents(data.data);
  } else {
    setMyContents([]); // fallback
  }
}
  } catch (err) {
    console.log(err);
  }
};

// delete content 
const handleDelete = async (id) => {
  const savedToken = sessionStorage.getItem("token");

  const reqHeader = {
    Authorization: `Bearer ${savedToken}`,
  };

  try {
    const result = await deleteContentAPI(id, reqHeader);

    if (result.status === 200) {
      toast.success("Deleted successfully");
      getMyContents(); // refresh
    }
  } catch (err) {
    console.log(err);
  }
};

  return (
    <>
      <UserHeader />
      <div className="flex justify-center gap-4 mb-6">

</div>
      <div className="min-h-screen bg-[#1B1F3B]  py-10">
        {isSubscribed ? (
          
           <>
    {/* Toggle buttons here */}
    <div className="flex justify-center gap-4 mb-4">
      <button
    onClick={() => setView("upload")}
    className={`px-4 py-2 rounded ${view === "upload" ? "bg-[#D4AF37]" : "bg-gray-400"}`}
  >
    Upload
  </button>

  <button
    onClick={() => setView("mycontent")}
    className={`px-4 py-2 rounded ${view === "mycontent" ? "bg-[#D4AF37]" : "bg-gray-400"}`}
  >
    My Content
  </button>
    </div>
  

    {view === "upload" ? (
      /* YOUR EXISTING FORM */
      <div className="flex justify-center">
         <div className="w-full max-w-xl bg-[#22275a] p-6 rounded-xl shadow-lg">
            <h1 className="text-white text-2xl text-center mb-2">Profile</h1>
            <h3 className="text-[#D4AF37] text-center mb-6"></h3>

            <label className="text-white text-sm">Creator Role</label>
            <input value={content.creator} onChange={(e)=>setContent({...content,creator:e.target.value})}
              type="text"
              placeholder="Writer / Director / Cinematographer"
              className="w-full bg-white rounded p-2 mb-4"
            />

            <label className="text-white text-sm">Title</label>
            <input value={content.title} onChange={(e)=>setContent({...content,title:e.target.value})}
              type="text"
              placeholder="Project / Script / Reel title"
              className="w-full bg-white rounded p-2 mb-4"
            />

            <label className="text-white text-sm">Language (Optional)</label>
            <input value={content.language} onChange={(e)=>setContent({...content,language:e.target.value})}
              type="text"
              placeholder="Language of the content"
              className="w-full bg-white rounded p-2 mb-4"
            />

            <label className="text-white text-sm">Description</label>
            <textarea value={content.description} onChange={(e)=>setContent({...content,description:e.target.value})}
              placeholder="Short summary"
              className="w-full bg-white rounded p-2 mb-4"
            />
            <label className="text-white text-sm">Cover Image url</label>
            <input value={content.imageurl} onChange={(e)=>setContent({...content,imageurl:e.target.value})}
              type="text"
              placeholder="Cover Image url of the content"
              className="w-full bg-white rounded p-2 mb-4"
            />
           {!preview? <div>
              <label htmlFor="imageFile" className="text-white text-sm">Upload File</label>
            <input onChange={(e)=>handleUpload(e)}
              type="file"
              accept="image/*,video/*,.pdf,.doc,.docx"
              className="w-full bg-white rounded p-2 mb-4"
            />
            </div>:
            <img src={preview} alt="" style={{width:'200px',height:'200px'}} />
            }
          
            
            
           
            

            <div className="flex items-start gap-3 mb-6">
              <input checked={isChecked}
  onChange={(e) => setIsChecked(e.target.checked)}
                type="checkbox"
                id="copyright"
                className="mt-1 h-4 w-4 accent-[#D4AF37]"
                required
              />
              <label htmlFor="copyright" className="text-sm text-white">
                I confirm that this content is my original work and I own the
                rights to upload it on CineHub.
              </label>
            </div>

            <div className="flex gap-4 justify-center">
              <button onClick={handleSubmit} disabled={!isChecked} className={`px-6 py-2 rounded-full ${isChecked ? 'bg-[#D4AF37] text-[#1B1F3B]' : 'bg-gray-400 text-gray-700 cursor-not-allowed'}`}>Upload</button>
              <button onClick={handleReset} className="bg-red-700 text-white px-6 py-2 rounded-full">
                Reset
              </button>
            </div>
          </div>
      </div>

    ) : (
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 px-6">
  {myContents.length > 0 ? (
    myContents.map((item) => (
      <div
        key={item._id}
        className="bg-[#22275a] rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition duration-300"
      >
        {/* Image */}
        <div className="bg-black flex justify-center items-center h-56">
          <img
            src={item.imageurl}
            alt=""
            className="max-h-full max-w-full object-contain"
          />
        </div>

        {/* Content */}
        <div className="p-4 text-center">
          <h3 className="text-lg font-semibold text-white truncate">
            {item.title}
          </h3>

          {/* Buttons */}
          <div className="flex justify-between mt-4">
            <button
              onClick={() => handleEdit(item)}
              className="bg-blue-500 hover:bg-blue-600 px-4 py-1 rounded-full text-white text-sm"
            >
              ✏ Edit
            </button>

            <button
              onClick={() => handleDelete(item._id)}
              className="bg-red-600 hover:bg-red-700 px-4 py-1 rounded-full text-white text-sm"
            >
              🗑 Delete
            </button>
          </div>
        </div>
      </div>
    ))
  ) : (
    <p className="text-white text-center col-span-full">
      No content uploaded
    </p>
  )}
</div>
    )}
  </>
        ) : (
          <Subscribe onSubscribe={handleSubscribe} />
        )}
      </div>
       <ToastContainer theme='colored' position='top-center' autoClose={3000} />
      <Footer />
     {showModal && (
<div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">

  <div className="bg-[#1B1F3B] text-white p-6 rounded-2xl w-[420px] shadow-2xl">

    <h2 className="text-2xl font-bold text-center mb-4 text-[#D4AF37]">
      ✏ Edit Content
    </h2>

    <input
      value={editContent.creator}
      onChange={(e) => setEditContent({ ...editContent, creator: e.target.value })}
      className="bg-white text-black p-2 w-full mb-2 rounded"
      placeholder="Creator"
    />

    <input
      value={editContent.title}
      onChange={(e) => setEditContent({ ...editContent, title: e.target.value })}
      className="bg-white text-black p-2 w-full mb-2 rounded"
      placeholder="Title"
    />

    <input
      value={editContent.language}
      onChange={(e) => setEditContent({ ...editContent, language: e.target.value })}
      className="bg-white text-black p-2 w-full mb-2 rounded"
      placeholder="Language"
    />

    <textarea
      value={editContent.description}
      onChange={(e) => setEditContent({ ...editContent, description: e.target.value })}
      className="bg-white text-black p-2 w-full mb-2 rounded"
      placeholder="Description"
    />

    <input
      value={editContent.imageurl}
      onChange={(e) => setEditContent({ ...editContent, imageurl: e.target.value })}
      className="bg-white text-black p-2 w-full mb-2 rounded"
      placeholder="Image URL"
    />

    {/* FULL IMAGE PREVIEW FIXED */}
    {editPreview && (
      <div className="bg-black flex justify-center items-center h-48 rounded mb-3">
        <img
          src={editPreview}
          alt=""
          className="max-h-full max-w-full object-contain"
        />
      </div>
    )}

    <input
      type="file"
      onChange={handleEditFile}
      className="mb-3 text-sm"
    />

    <div className="flex justify-between mt-4">
      <button
        onClick={handleUpdate}
        className="bg-[#D4AF37] text-black px-4 py-2 rounded-full hover:scale-105 transition"
      >
        Update
      </button>

      <button
        onClick={() => setShowModal(false)}
        className="bg-gray-500 px-4 py-2 rounded-full hover:bg-gray-600"
      >
        Cancel
      </button>
    </div>
  </div>
</div>
)}
    </>
  );
};

export default Profile;
