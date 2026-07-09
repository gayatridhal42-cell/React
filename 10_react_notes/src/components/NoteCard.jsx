import React from 'react'

const NoteCard = ({id,title , desc,deleteNote}) => {
  return (
    <div className='note-card'>
        <h3>{title}</h3>
        <p>{desc}</p>
        <button onClick={()=>{
            deleteNote(id)}}>delete</button>
    </div>
  )
}

export default NoteCard