import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import moment from 'moment'  // ✅ correct


function Sidebar() {

  const { chats, setSelectedChat, theme, setTheme, user } = useAppContext()
const [isMenuOpen, setIsMenuOpen] = useState(true);
const [search, setSearch] = useState('');
const navigate = useNavigate();



  return (
<div className={`flex flex-col h-screen min-w-72 p-5 dark:bg-[#121212]
  border-r border-[#80609F]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-[1] 
  ${isMenuOpen ? 'translate-x-0' : 'max-md:-translate-x-full'}`}
>


      
      <img 
        src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark}  
        alt="Logo" 
        className='w-full max-w-48'
      />

      {/* new chat button */}

      <button className='flex justify-center items-center w-full py-2 mt-10 text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md cursor-pointer'>
        <span className='mr-2 text-xl'>+</span>New Chat
      </button>

      {/* search conversations */}
      <div className='flex items-center gap-2 p-3 mt-4 border border-grey-400 dark:border-white/20 rounded-md'>
      <img src={assets.search_icon}  className ='w-4 not-dark:invert' alt=""  />
      <input
  onChange={(e) => setSearch(e.target.value)}
  value={search}
  type="text"
  placeholder="search conversations"
  className="text-xs placeholder:text-grey-400 dark:placeholder:text-grey-400 outline-none text-black dark:text-white text-cs "

/>
      </div>

      {/* recents chats */}
      {chats.length > 0 && <p className='mt-4 text-sm'>Recent Chats</p>}
      <div className='flex-1 overflow-y-scroll mt-3 text-sm space-y-3'>
        {
          chats.filter((chat) => chat.messages[0]? chat.messages[0]?.content.toLowerCase().includes(search.toLowerCase()): chat.name.toLowerCase().includes(search.toLowerCase())).map((chat)=>(
<div onClick={()=> {navigate('/'); setSelectedChat(chat); setIsMenuOpen(false)}} 
  key={chat._id} 
  className='flex justify-between items-center p-2 px-4 dark:bg-[#57317C]/10 border border-grey-300 dark:border-[#80609F]/15 rounded-md cursor-pointer group'
>
  <div className='flex-1'>
    <p className='truncate w-full'>{chat.messages.length > 0 ? chat.messages[0].content.slice(0, 32) : chat.name}</p>
    <p className='text-xs text-grey-500 dark:text-[#B1A6C0]'>{moment(chat.updatedAt).fromNow()}</p>
  </div>
  <img 
    src={assets.bin_icon} 
    className='hidden group-hover:block w-4 h-4 cursor-pointer not-dark:invert ml-2' 
    alt="Delete" 
  />
</div>
          ))
        }
      </div>

      {/* community images */}
      <div onClick={()=>{navigate('/community'); setIsMenuOpen(false)}} className='flex items-center gap-2 p-3 mt-4 border border-grey-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all '>
        <img src= {assets.gallery_icon} className='w-4.5  not-dark:invert' alt="" />
       
        <div className='flex flex-col text-sm'>
          <p>Community Images</p>
        </div>
      </div>

            {/* credit purchase options */}
      <div onClick={()=>{navigate('//credits') ; setIsMenuOpen(false)}} className='flex items-center gap-2 p-3 mt-4 border border-grey-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all '>
        <img src= {assets.diamond_icon} className='w-4.5  dark:invert' alt="" />
       
        <div className='flex flex-col text-sm'>
          <p>Credits : {user?.credits}</p>
          <p className='text-cs text-grey-400'>Purchase credits for instant Reply</p>
        </div>
      </div>

      
{/* dark mode toggle */}
<div className='flex items-center  justify-between gap-2 p-3 mt-4 border border-grey-400 dark:border-white/20 rounded-md'>
  <div className='flex items-center gap-2 text-sm'>
    <img src={assets.theme_icon} className='w-4 not-dark:invert' alt="Theme Icon" />
    <p>Dark Mode</p>
  </div>
  
  <label className='relative inline-flex cursor-pointer'>
    <input 
      type="checkbox" 
      className='sr-only peer' 
      checked={theme === 'dark'}
      onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    />
    
    {/* toggle track */}
    <div className='w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all relative'></div>
    
    {/* toggle thumb */}
    <span className='absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4'></span>
  </label>
</div>

<div>
  {/* user account */}
        <div  className='flex items-center gap-3 p-3 mt-4 border border-grey-300 dark:border-white/15 rounded-md cursor-pointer group  '>
        <img src= {assets.user_icon} className='w-7 rounded-full not-dark:invert' alt="" />
          <p className='flex-1 text-sm dark:text-primary truncate'>{user ? user.name : 'Login your Account'}</p>
          {user && <img src={assets.logout_icon} className='h-5 cursor-pointer hidden group-hover:block not-dark:invert transition-all duration-200'/>}
        </div>

        <img  onClick={()=> setIsMenuOpen(false)} src= {assets.close_icon} className='absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert' alt="" />
     
</div>


      
    
    </div>

    
  )
}

export default Sidebar
