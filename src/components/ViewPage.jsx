import React, { useEffect, useState } from 'react'

// useSearchParams → to access and modify query parameters in the URL (like ?pasteId=123)
import { useParams, useSearchParams } from 'react-router-dom'

// useDispatch → to dispatch actions to Redux store
import { useDispatch, useSelector } from 'react-redux'

// Import Redux actions (from pasteSlice)
import { addToPastes, updateToPastes } from '../redux/pasteSlice';


function ViewPage() {

  const {id} = useParams();
  const allPastes = useSelector((state)=>state.paste.pastes);

  const paste = allPastes.filter((p)=>p._id===id)[0];

  console.log("Final Paste: ",paste)
  return (
    <div>

      {/* Row containing title input and create/update button */}
      <div className='flex flex-row gap-7'>

        {/* Title Input Field */}
        <input
          className='p-1 rounded-2xl mt-2 bg-black text-white border border-gray-600 placeholder-gray-400 w-full  pl-5'
          type="text"
          placeholder='Enter title here'
          value={paste.title}
          disabled
          onChange={(e) => setTitle(e.target.value)}  // update title state
        />


      </div>


      {/* Textarea for content input */}
      <div className='mt-7'>
        <textarea
          className='w-full mt-4 p-4 rounded-2xl bg-black text-white border border-gray-600 placeholder-gray-400 min-w-[500px]'
          value={paste.content}
          placeholder='Enter content here'
          onChange={(e) => setValue(e.target.value)} // update content state
          rows={20}  // defines height of textarea
          disabled
        />
      </div>
    </div>
  )
}

export default ViewPage