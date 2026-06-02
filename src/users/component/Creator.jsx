import React, { useEffect, useState } from "react";
import UserHeader from "./UserHeader";
import Footer from "../../components/Footer";
import { getCreatorsAPI } from "../../services/allAPIs";

const Creator = () => {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  const getCreators = async () => {
    try {
      const token = sessionStorage.getItem("token");

      const reqHeader = {
        Authorization: `Bearer ${token}`
      };

      const result = await getCreatorsAPI(reqHeader);

      if (result.status === 200) {
        setCreators(result.data.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCreators();
  }, []);

  return (
    <>
      <UserHeader />

      <div className="min-h-screen bg-[url('https://mir-s3-cdn-cf.behance.net/project_modules/disp/dcb98322586791.563152b707d6f.gif')] bg-cover text-white px-6 py-12">
        
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-wide">
            🎬 Our Creators
          </h1>
          <p className="text-gray-400 mt-2">
            Meet the talented creators behind the content
          </p>
        </div>

        {/* Loading / Empty */}
        {loading ? (
          <p className="text-center text-gray-400 text-lg animate-pulse">
            Loading creators...
          </p>
        ) : creators.length === 0 ? (
          <p className="text-center text-gray-400 text-lg">
            No creators found
          </p>
        ) : (
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            
            {creators.map((creator, index) => (
              <div
                key={index}
                className="group relative bg-[#1a2238]/80 backdrop-blur-md border border-gray-700 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold">
                    {creator.fullname?.charAt(0)}
                  </div>
                </div>

                {/* Name */}
                <h2 className="text-xl font-semibold text-center group-hover:text-blue-400 transition">
                  {creator.fullname}
                </h2>

                {/* Email */}
                <p className="text-gray-400 text-sm text-center mt-2 truncate">
                  📧 {creator.email}
                </p>

                {/* Title */}
                <p className="text-blue-400 text-center mt-3 font-medium">
                  🎬 {creator.title}
                </p>

                {/* Role Badge */}
                <div className="flex justify-center mt-4">
                  <span className="text-xs bg-green-500/20 text-green-400 px-4 py-1 rounded-full border border-green-500/30">
                    {creator.role}
                  </span>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition"></div>

              </div>
            ))}

          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Creator;