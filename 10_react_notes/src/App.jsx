import React,{ useState } from 'react'

import Header from './components/Header'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

const App = () => {
  const [notes,setnotes]=useState([])
  const addNote=(title,desc)=>{
        const newNote={
          id: Date.now(),
          title,
          desc,
        }
        setnotes([...notes,newNote]);
      
  }

const deleteNote=(id)=>{
    const  updateNotes=notes.filter((note)=>{
      return note.id !== id
    });
    setnotes(updateNotes);
}
  

  return (
    <div>
      <Header/>
      <NoteForm addNote={addNote}/>
      <NoteList notes={notes} deleteNote={deleteNote}/>
    </div>
  )
}

export default App