import React from 'react'

function Note(props) {
    function deleteClick(){
        props.deleteNote(props.id)
    }
  return (
    <>
    <div className=" bg-white shadow-md rounded-lg p-4 w-64 m-3">
    <h1 className='font-bold text-lg mb-2'>Task:{props.title}</h1>
    <p className='text-gray-700 mb-3'>Content:{props.content}</p>
    <button onClick={deleteClick} className='mt-3 text-red-500 hover:text-red-700 cursor-pointer'>Delete</button>
    </div>
    </>
  )
}

export default Note;