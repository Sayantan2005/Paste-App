// Import necessary functions
import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

// ✅ Initial state — stores all pastes
const initialState = {
    // Check if there is any "pastes" data in localStorage
    // If yes, parse it from JSON and use it as initial state
    // Otherwise, start with an empty array
    pastes: localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes")) : []
}

// ✅ Create a Redux slice for managing "pastes"
export const pasteSlice = createSlice({
    name: 'paste',
    initialState,

    // All reducers (state-changing functions) go inside this object
    reducers: {

        // 🟩 1️⃣ Add a new paste
        addToPastes: (state, action) => {
            const paste = action.payload;  // Extract the new paste data from action payload

            // Push the new paste into the state's pastes array
            // Redux Toolkit allows "mutating" syntax here because it uses Immer internally
            state.pastes.push(paste);

            // Save the updated array to localStorage
            localStorage.setItem("pastes", JSON.stringify(state.pastes));

            // Show a toast notification
            toast("Paste Created Successfully");
        },


        // 🟦 2️⃣ Update an existing paste
        updateToPastes: (state, action) => {
            const paste = action.payload;  // Extract updated paste data

            /**
             * 🔍 findIndex() explanation:
             * ----------------------------
             * -> It loops through the array and returns the index of the first element
             *    that satisfies the given condition (callback function).
             * 
             * -> If no element matches, it returns -1.
             * 
             * Here, we find the index of the paste whose `_id`
             * matches the `_id` of the paste being updated.
             */
            const index = state.pastes.findIndex((item) => item._id === paste._id);

            // If a matching paste is found (index >= 0 means it exists)
            if (index >= 0) {
                // Replace the old paste with the updated one
                state.pastes[index] = paste;

                // Save updated list to localStorage
                localStorage.setItem("pastes", JSON.stringify(state.pastes));

                // Success toast
                toast.success("Paste Updated");
            }
        },


        // 🟥 3️⃣ Delete all pastes
        resetAllPastes: (state, action) => {
            // Clear all pastes from state
            state.pastes = [];

            // Also remove the "pastes" key from localStorage
            localStorage.removeItem("pastes");
        },


        // 🟨 4️⃣ Remove a single paste
        removeFromPastes: (state, action) => {
            const pasteId = action.payload;  // The ID of the paste to delete

            console.log(pasteId);

            // Again, use findIndex to locate the paste in the array
            const index = state.pastes.findIndex((item) => item._id === pasteId);

            /**
             * findIndex() returns:
             *  - The index (like 0, 1, 2, etc.) if found.
             *  - -1 if not found.
             */
            if (index >= 0) {
                // splice() removes 1 element from the found index
                state.pastes.splice(index, 1);

                // Update localStorage after deletion
                localStorage.setItem("pastes", JSON.stringify(state.pastes));

                // Show success message
                toast.success("Paste deleted");
            }
        }
    },
});

// Export the actions for use in components
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions;

// Export the reducer to include in store.js
export default pasteSlice.reducer;
