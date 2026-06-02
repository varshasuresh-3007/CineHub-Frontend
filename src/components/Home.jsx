import React from 'react'
import Header from './Header'
import Footer from './Footer'
import bg from '../assets/background-img.png'
import { FaEdit } from "react-icons/fa";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHandshake, faLink, faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom'





const Home = () => {
  return (
   <>
  <Header />

  <div
    className="text-white bg-center bg-[url('https://st3.depositphotos.com/4396205/35193/i/450/depositphotos_351938234-stock-photo-cinematic-theme-denim-art-dark.jpg')] bg-cover"

  >
    {/* Overlay */}
    <div></div>

    <div className="z-10 px-6 py-16">

      {/* HERO */}
      <h1 className="text-5xl md:text-7xl font-bold text-center leading-tight">
        CONNECTING{" "}
        <span className="text-[#D4AF37]">STORY TELLERS</span> AND{" "}
        <span className="text-[#D4AF37]">FILMMAKERS</span>
      </h1>

      <h2 className="text-2xl md:text-4xl text-center mt-6 text-gray-300 max-w-4xl mx-auto">
        A dedicated hub for storytellers and filmmakers to share ideas and craft films together.
      </h2>

      {/* FEATURES */}
      <div className="mt-20">
        <h3 className="text-3xl font-semibold text-center mb-10">✨ Features</h3>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Card */}
          <div className="bg-[#1B1F3B] backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-6 text-center hover:scale-105 transition duration-300 shadow-xl">
            <FontAwesomeIcon icon={faPenToSquare} className="text-[#D4AF37] text-5xl mb-4" />
            <p className="text-2xl font-semibold">Write</p>
            <p className="text-gray-300 mt-2">
              Share your scripts and get discovered by production teams.
            </p>
            <Link to={'/login'}><button className="mt-4 px-5 py-2 rounded-full bg-[#D4AF37] text-white hover:bg-transparent hover:border border-[#D4AF37] transition">
              Explore More
            </button></Link>
          </div>

          <div className="bg-[#1B1F3B] backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-6 text-center hover:scale-105 transition duration-300 shadow-xl">
            <FontAwesomeIcon icon={faLink} className="text-[#D4AF37] text-5xl mb-4" />
            <p className="text-2xl font-semibold">Connect</p>
            <p className="text-gray-300 mt-2">
              Match with directors, editors, and producers.
            </p>
            <Link to={'/login'}><button className="mt-4 px-5 py-2 rounded-full bg-[#D4AF37] text-white hover:bg-transparent hover:border border-[#D4AF37] transition">
              Explore More
            </button></Link>
            
          </div>

          <div className="bg-[#1B1F3B] backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-6 text-center hover:scale-105 transition duration-300 shadow-xl">
            <FontAwesomeIcon icon={faHandshake} className="text-[#D4AF37] text-5xl mb-4" />
            <p className="text-2xl font-semibold">Collaborate</p>
            <p className="text-gray-300 mt-2">
              Build your dream team and bring your story to life.
            </p>
            <Link to={'/login'}><button className="mt-4 px-5 py-2 rounded-full bg-[#D4AF37] text-white hover:bg-transparent hover:border border-[#D4AF37] transition">
              Explore More
            </button></Link>
            
          </div>

        </div>
      </div>

      {/* ABOUT */}
      <div className="grid lg:grid-cols-2 gap-10 items-center mt-20">
        
        <div className="text-lg text-gray-300 leading-relaxed">
          Welcome to <span className="text-[#D4AF37] font-semibold">CineHub</span>, the ultimate platform for storytellers, filmmakers, and cinema enthusiasts to connect, collaborate, and bring creative visions to life. Whether you’re a writer with a captivating script, a director looking for talent, or a filmmaker sharing your latest project, CineHub provides a space to showcase your work and discover inspiring stories from others. Explore exciting projects, collaborate with like-minded creators, and be part of a vibrant community where ideas flourish and cinematic dreams take shape. Your next collaboration, your next big story, or your next inspiration starts here.
        </div>

        <img
          className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
          src="https://images.stockcake.com/public/b/1/3/b135e2f4-37b0-4018-864c-9d17b914591e_large/vintage-film-reel-stockcake.jpg"
          alt=""
        />
      </div>

      {/* CREATORS */}
      <div className="mt-20">
        <h3 className="text-3xl text-center mb-10">🌟 Discover Top Creators</h3>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Card */}
          <div className="bg-[#1B1F3B] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition">
            <img src="https://t3.ftcdn.net/jpg/03/97/75/56/360_F_397755600_66rt9nfZ2iKbxUgClWgTcTE8T2DN3V8z.jpg"
              className="w-full h-64 object-cover" />
            <div className="p-4 text-center">
              <p className="text-xl">Writer</p>
              <Link to={'/login'}><button className="mt-3 px-5 py-2 rounded-full bg-[#D4AF37] text-white hover:bg-transparent hover:border border-[#D4AF37] transition">
                Explore More
              </button></Link>
            </div>
          </div>

          <div className="bg-[#1B1F3B] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition">
            <img src="https://hips.hearstapps.com/hmg-prod/images/gettyimages-159834052.jpg"
              className="w-full h-64 object-cover" />
            <div className="p-4 text-center">
              <p className="text-xl">Directors</p>
              <Link to={'/login'}> <button className="mt-3 px-5 py-2 rounded-full bg-[#D4AF37] text-white hover:bg-transparent hover:border border-[#D4AF37] transition">
                Explore More
              </button></Link>
             
            </div>
          </div>

          <div className="bg-[#1B1F3B] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpF8oouwhXhEOL5vDuKRYMhEC6EM0vojMdrw&s"
              className="w-full h-64 object-cover" />
            <div className="p-4 text-center">
              <p className="text-xl">Cinematographers</p>
              <Link to={'/login'}><button className="mt-3 px-5 py-2 rounded-full bg-[#D4AF37] text-white hover:bg-transparent hover:border border-[#D4AF37] transition">
                Explore More
              </button></Link>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>

  <Footer />
</>
   
  )
}

export default Home