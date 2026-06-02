import React from "react";
import UserHeader from "./UserHeader";
import Footer from "../../components/Footer";

const About = () => {
  return (
    <>
      <UserHeader />

      <div className="min-h-screen bg-[#0b1220] text-white px-6 py-12">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-8">
          About CineHub
        </h1>

        {/* Intro */}
        <div className="max-w-4xl mx-auto text-center text-gray-300">
          <p className="text-lg leading-7">
            CineHub is a full-stack creative platform designed for creators to
            upload, manage, and showcase their creative works such as videos,
            scripts, and digital content. It provides a space where creators
            can share their talent with the world.
          </p>
        </div>

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          <div className="bg-[#1a2238] p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-2">🎬 Content Upload</h2>
            <p className="text-gray-300">
              Users can upload scripts, videos, and creative content securely
              with media storage support.
            </p>
          </div>

          <div className="bg-[#1a2238] p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-2">🔐 Authentication</h2>
            <p className="text-gray-300">
              Secure login system using JWT and Google authentication for user
              safety.
            </p>
          </div>

          <div className="bg-[#1a2238] p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-2">💳 Subscription Model</h2>
            <p className="text-gray-300">
              Users must subscribe to unlock premium features and upload content.
            </p>
          </div>

          <div className="bg-[#1a2238] p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-2">🛡️ Admin Control</h2>
            <p className="text-gray-300">
              Admin reviews and approves content before it becomes publicly
              visible.
            </p>
          </div>

          <div className="bg-[#1a2238] p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-2">⚡ Role Based Access</h2>
            <p className="text-gray-300">
              Different access levels for users and admins ensure system
              security.
            </p>
          </div>

          <div className="bg-[#1a2238] p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-2">🚀 Fast Performance</h2>
            <p className="text-gray-300">
              Built with React and Node.js for fast and scalable performance.
            </p>
          </div>
        </div>

        {/* Footer Message */}
        <div className="text-center mt-12 text-gray-400">
          <p>
            Built with ❤️ using React, Node.js, Express, and MongoDB
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default About;