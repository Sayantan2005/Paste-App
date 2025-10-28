// Import React and necessary hooks
import React, { useEffect, useState } from 'react'

// useSearchParams → to access and modify query parameters in the URL (like ?pasteId=123)
import { useSearchParams } from 'react-router-dom'

// useDispatch → to dispatch actions to Redux store
import { useDispatch, useSelector } from 'react-redux'

// Import Redux actions (from pasteSlice)
import { addToPastes, updateToPastes } from '../redux/pasteSlice';



// 🏠 Main Component
function Home() {

  // Local state for title input
  const [title, setTitle] = useState("");

  // Local state for content textarea
  const [value, setValue] = useState('');

  // Hook to get and set URL search parameters (like ?pasteId=abc123)
  const [searchParams, setSearchparams] = useSearchParams();

  // Extract pasteId from the URL if present
  // Example: if URL = /?pasteId=abc123 → pasteId = "abc123"
  const pasteId = searchParams.get("pasteId");

  // Redux hook to send actions to the store
  const dispatch = useDispatch();

  const allPastes = useSelector((state) => state.paste.pastes)

// 🧩 useEffect → Runs when the component mounts or when `pasteId` changes
useEffect(() => {

  // ✅ Check if there’s a pasteId in the URL (means user is editing an existing paste)
  if (pasteId) {

    // 🔍 Find the paste from allPastes array that matches the pasteId from URL
    const paste = allPastes.find((p) => p._id === pasteId);

    // 🪄 If a matching paste is found, update the input fields with its data
    if (paste) {
      console.log("Paste found for editing");
      setTitle(paste.title);    // Fill title input with the existing paste title
      setValue(paste.content);  // Fill textarea with the existing paste content
    }
  }

  // 🎯 Dependencies:
  // - Runs again when `pasteId` or `allPastes` changes
}, [pasteId, allPastes]);

  // 🧩 Function to handle paste creation or update
  function createPaste() {

// 🧩 Create a new paste object with all details
const paste = {
  title: title,   // 📝 User-entered title for the paste (from input field)
  content: value, // 📄 Main text or code entered by the user (from textarea)

  // 🆔 Generate a unique ID:
  // If editing an existing paste → reuse its existing ID (pasteId)
  // If creating a new paste → generate one using current timestamp converted to base36
  _id: pasteId || Date.now().toString(36),

  // ⏰ Store the formatted creation date and time in a readable format
  // Example Output: "October 28, 2025, 11:45 AM"
  createdAt: new Date().toLocaleString('en-US', {
    day: 'numeric',     // show day (e.g., 28)
    month: 'long',      // show month name (e.g., October)
    year: 'numeric',    // show year (e.g., 2025)
    hour: '2-digit',    // show hour (e.g., 11)
    minute: '2-digit',  // show minutes (e.g., 45)
  }),
};


    /**
     * ⚙️ Logic:
     * If there's a pasteId in the URL → user is editing an existing paste
     * Otherwise → user is creating a new paste
     */
    if (pasteId) {
      // 🔄 Update the existing paste in Redux + localStorage
      dispatch(updateToPastes(paste));
    } else {
      // ➕ Create and save a new paste
      dispatch(addToPastes(paste));
    }

    // 🧹 Reset the input fields and remove query params from URL
    setTitle('');
    setValue('');
    setSearchparams({});  // clears ?pasteId=... from the URL
  }


  // 🧱 JSX UI
  return (
    <div>

      {/* Row containing title input and create/update button */}
      <div className='flex flex-row gap-7'>
        
        {/* Title Input Field */}
        <input
          className='p-1 rounded-2xl mt-2 bg-black text-white border border-gray-600 placeholder-gray-400 w-[67%] pl-5'
          type="text"
          placeholder='Enter title here'
          value={title}
          onChange={(e) => setTitle(e.target.value)}  // update title state
        />

        {/* Create/Update Button */}
        <button
          onClick={createPaste}   // call createPaste() on click
          className="p-2 rounded-2xl mt-2 bg-blue-600 text-white hover:bg-blue-700"
        >
          {/* Button text changes dynamically based on whether pasteId exists */}
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>

      
      {/* Textarea for content input */}
      <div className='mt-7'>
        <textarea
          className='w-full mt-4 p-4 rounded-2xl bg-black text-white border border-gray-600 placeholder-gray-400 min-w-[500px]'
          value={value}
          placeholder='Enter content here'
          onChange={(e) => setValue(e.target.value)} // update content state
          rows={20}  // defines height of textarea
        />
      </div>
    </div>
  )
}

export default Home;
