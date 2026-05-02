import React, { useState } from 'react'

function Createarea(props) {
    const [newTitle,setNewTitle]=useState("");
    const [newContent,setNewContent]=useState("");

    const submitarea=(e) =>{
      e.preventDefault();
      const newValue={
        key:Math.random()*10,
        title:newTitle,
        content:newContent
      }
      props.newNoteValue(newValue);
      setNewTitle("");
      setNewContent("");
    }
  return (
    <>
    <div className='flex justify-center mt-10'>
    <form onSubmit={submitarea} className='bg-white shadow-lg rounded-lg p-5 w-96'>
        <input type="text" 
        value={newTitle}
        onChange={e => setNewTitle(e.target.value)}
        placeholder='Task'
        className='w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400'
        required
        />
        <textarea 
        value={newContent}
        onChange={e => setNewContent(e.target.value)}
        placeholder='Content'
        className='w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400'
        required></textarea>

        <input type='Submit' value="Add" className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full'/>
    </form>
    </div>
    </>
  )
}

export default Createarea