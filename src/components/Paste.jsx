// 📦 Import React and necessary hooks
import React, { useState } from 'react'

// 🧩 Import Redux hooks and actions
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice'

// 🔔 Import toast for showing small popup messages (like “Copied to clipboard”)
import toast from 'react-hot-toast'

// 🔗 Import NavLink for page navigation (React Router)
import { NavLink } from 'react-router-dom'


// 🏠 Main Component → Shows all pastes, search bar, and actions (edit/view/delete/copy/share)
function Paste() {

  // 🧭 useSelector → access all pastes stored in Redux state
  const pastes = useSelector((state) => state.paste.pastes);

  // 🔎 Local state for the search input text
  const [serachTerm, setSearchTerm] = useState('')

  // ⚙️ useDispatch → used to send actions (like delete) to Redux store
  const dispatch = useDispatch();

  // 🔍 Filter pastes based on search term (case-insensitive)
  const filteredData = pastes.filter(
    (paste) => paste.title.toLowerCase().includes(serachTerm.toLowerCase())
  );

  // 🗑️ Function to handle delete button click
  function handleDelete(pasteId) {
    // Dispatch action to remove paste from Redux + localStorage
    dispatch(removeFromPastes(pasteId))
  }


  // 🧱 JSX UI Structure
  return (
    <div>

      {/* 🔎 Input field for searching pastes by title */}
      <input
        className='p-2 rounded-2xl min-w-[600px] mt-5 bg-black text-white border border-gray-600 placeholder-gray-400'
        type='search'
        placeholder='search here'
        value={serachTerm}
        onChange={(e) => setSearchTerm(e.target.value)} // update search term when user types
      />

      {/* 📜 Display filtered pastes */}
      <div className='flex flex-col gap-5 mt-5'>
        {
          // ✅ Only show pastes if any match the search term
          filteredData.length > 0 &&
          filteredData.map((paste) => {
            return (
              // 🧩 Each paste card
              // 🟢 Key uses paste?._id for safety — ensures React can uniquely identify each element
              //     The "?" avoids crash if paste is undefined
              <div className='border' key={paste?._id}>

                {/* 🏷️ Paste title */}
                <div>
                  {paste.title}
                </div>

                {/* 📝 Paste content */}
                <div>
                  {paste.content}
                </div>

                {/* ⚙️ Buttons row for Edit, View, Delete, Copy, Share */}
                <div className='flex flex-row gap-4 place-content-evenly'>

                  {/* ✏️ Edit button → Navigates to Home page with ?pasteId=... */}
                  {/* paste?._id used for safety — prevents crash if paste is undefined */}
                  <button>
                    <NavLink to={`/?pasteId=${paste?._id}`}>Edit</NavLink>
                  </button>

                  {/* 👁️ View button → Opens detailed paste page */}
                  <button>
                    <NavLink to={`/pastes/${paste?._id}`}>View</NavLink>
                  </button>

                  {/* 🗑️ Delete button → Calls handleDelete with paste ID */}
                  {/* paste?._id ensures no error if paste is temporarily undefined */}
                  <button onClick={() => handleDelete(paste?._id)}>
                    Delete
                  </button>

                  {/* 📋 Copy button → Copies paste content to clipboard */}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content)  // safe access using ?.
                      toast.success("copied to clipboard")            // show success toast
                    }}
                  >
                    Copy
                  </button>

                  {/* 📤 Share button (to be implemented later) */}
                  
                  {/* <button> */}
                    {/* homework: share button ka logic */}
                    {/* Share */}
                  {/* </button> */}
                </div>

                {/* ⏰ Display paste creation date */}
                <div>
                  {paste.createdAt}
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Paste;
