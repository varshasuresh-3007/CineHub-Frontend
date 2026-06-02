import React from 'react'
import logo from '../assets/main-icon.png'
import facebook from '../assets/facebook.png'
import insta from '../assets/insta.png'
import twitter from '../assets/twitter.png'
import youtube from '../assets/youtube.png'


const Footer = () => {
  return (
   <>
   <div style={{height:'5px'}} className='bg-[#D4AF37]'>
    </div>
   <div className='md:grid grid-cols-3 m-4'>
    <div className='flex flex-col items-center justify-between md:items-start mb-4'>
        <div className='flex gap-2 items-center'>
            <img src={logo} alt="" style={{width:'60px',height:'60px'}} />
            <p className='text-white text-3xl mt-2'>CineHub</p>
        </div>
        <div className='text-left'>
            <p className='text-white mt-4'>
                CONNECTING STORY TELLERS<br />
                AND FILMMAKERS
            </p>
        </div>
    </div>
    
    <div className='flex flex-col items-center md:items-start'>
        <ul>
            <li className='font-bold text-[#D4AF37] text-center'>QUICK LINKS</li>
            <li className='text-white text-center'>ABOUT US</li>
            <li className='text-white text-center'>HOW IT WORKS</li>
            <li className='text-white text-center'>COMMUNITY</li>
            <li className='text-white text-center'>CONTACT US</li>
        </ul>
    </div>
    
    <div className='flex flex-col items-center md:items-start'>
        <ul>
            <li className='font-bold text-[#D4AF37] text-center'>FOLLOW US</li>
        </ul>
        <div className='flex justify-center gap-4'>
            <a href=""><img src={facebook} alt=""  style={{width:'33px', height:'33px',marginTop:'5px'}}/></a>
            <a href=""><img src={insta} alt=""  style={{width:'40px', height:'40px'}}/></a>
            <a href=""><img src={twitter} alt=""  style={{width:'40px', height:'40px'}}/></a>
            <a href=""><img src={youtube} alt=""  style={{width:'40px', height:'40px'}}/></a>
        </div>
    </div>
</div>

   </>
  )
}

export default Footer