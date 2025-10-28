import React , {useEffect} from 'react';
import { assets } from "../assets/assets";
import moment from 'moment';
import Markdown from'react-markdown'
import Prism from 'prismjs'

const Message = ({ message }) => {

  useEffect(()=>{
    Prism.highlightAll()
  },[message.content])
  return (
    <div>
      {message.role === "user" ? (
        <div className='flex items-start justify-end my-4 gap-2'>
          <div className='flex flex-col gap-2 p-2 px-4 bg-slate-50 dark:bg-[#57317C]/80 border border-[#80609F]/30 rounded-md max-w-2xl'>
            <p className='text-sm text-black dark:text-white'>{message.content}</p>
            <span className='text-xs text-grey-400 dark:text-[#B1A6C0]'>
              {moment(message.timestamp).fromNow()}
            </span>
          </div>
          <img src={assets.user_icon} alt="User Icon" className='w-8 rounded-full' />
        </div>
      ) : message.role === "bot" ? (
        <div className='flex items-start justify-start my-4 gap-2'>
          <img src={assets.bot_icon} alt="Bot Icon" className='w-8 rounded-full' />
          <div className='flex flex-col gap-2 p-2 px-4 bg-[#57317C]/80 border border-[#80609F]/80 rounded-md max-w-2xl'>
            <p className='text-sm text-black dark:text-white'>{message.content}</p>
            <span className='text-xs text-grey-400 dark:text-[#B1A6C0]'>
              {moment(message.timestamp).format("hh:mm A")}
            </span>
          </div>
        </div>
      ) : (
        <div className='inline-flex flex-col gap-2 p-2 px-4 max-w-2xl bg-primary/20 dark:bg-[#57317C]/80 border border-[#80609F]/80 rounded-md my-4'>
          {message.isImage ? (
            <img src={message.content} className='w-full max-w-md mt-2 rounded-md' />
          ) : (
            <div className='text-sm text-black dark:text-white reset-tw'> <Markdown>{message.content}</Markdown></div>
          )}
          <span className='text-xs text-grey-400 dark:text-[#B1A6C0]'>
            {moment(message.timestamp).fromNow()}
          </span>
        </div>
      )}
    </div>
  );
};

export default Message;

