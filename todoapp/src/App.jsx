import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header'
import Note from './Components/Note'
import Footer from './Components/Footer'
import notes from './Components/Notes'
import Createarea from './components/Createarea'


function App() {
 const [newNote,setNewNote]=useState(notes);

 function newNoteValue(newValue){
     
     setNewNote([...newNote, newValue]);

 }
 function deleteNote(id){
   setNewNote((prevNote) => {
   return prevNote.filter((noteItem,index) => {
    return index !== id;
   })

   })
 }

  return (
    <>
      <Header/>
      <Createarea newNoteValue={newNoteValue}/>
      <div className='flex flex-wrap justify-center mt-6'>
      {
        newNote.map( (note,index) =>{

          return(
            <Note id={index} deleteNote={deleteNote} title={note.title} content={note.content} />
          )
        }
       
        )
      }
      </div>
      <Footer/>
    </>
  )
}

export default App

