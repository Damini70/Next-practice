"use client"
import React, { useState } from 'react'
import { Star } from 'lucide-react';
import { ThumbsUp } from 'lucide-react';
import { ThumbsDown } from 'lucide-react';
import { X } from 'lucide-react';

const page = () => {
    const star=[1,2,3,4,5];
    const [safety,setSafety]=useState(null);
    const [rec,setRec]=useState(null);
    const [com,setCom]=useState(null)

  return (
   <div className='flex justify-center items-center rounded-lg text-black p-4'> 
    <div className='w-[400px] h-[500px] bg-white p-2 relative'>
        <div className='absolute top-0 right-0 cursor-pointer m-2'><X/></div>
      <h1 className='text-3xl font-weight:700'>Leave a review</h1>
      <div className='my-3'>
          <h4 className='text-2xl my-1 '>Safety</h4>
          <p className='text-xs'>cwkehwvvkwjvn</p>
          <div className='flex justify-start my-1'>{star.map((item)=><Star  className={`cursor-pointer ${item<=safety?"text-amber-600":''} `} key={item} onClick={()=>{setSafety(item)}}/>)}</div>
      </div>
       <div className='my-3'>
          <h4 className='text-2xl my-1'>Communication</h4>
          <p className='text-xs'>cwkehwvvkwjvn</p>
          <div className='flex justify-start my-1'>{star.map((item)=><Star  className={`cursor-pointer ${item<=com?"text-amber-600":''} `}key={item} onClick={()=>{setCom(item)}}/>)}</div>
      </div>
      <div className='my-3'><h4 className='text-2xl my-1 '>Would you recommend</h4>
      <div className=' flex justify-start'><ThumbsUp  className={`cursor-pointer mr-1 ${rec?"text-blue-700":""}`} onClick={()=>setRec((prev)=>!prev)}/><ThumbsDown className={`${!rec?"text-red-700":""} cursor-pointer`} onClick={()=>setRec(prev=>!prev)}/></div>
      </div>
    </div>
    </div>
  )
}

export default page
