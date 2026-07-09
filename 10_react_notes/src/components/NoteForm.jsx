import React, { useState } from 'react'

const NoteForm = ({addNote}) => {
    const [title , setTitle]=useState("");// titile->a state , setTitle-> dispatch function,useState()->hook
    const [desc , setDesc]=useState("");

    function handletitleChange(e){
        setTitle(e.target.value)
        //console.log(e.target.value);

    }
    function handledescChange(e){
      setDesc(e.target.value)
      //
      // console.log(e.target.value)
    }


  return (
    <div className='form-container'>
    <div>
        <input value={title} onChange={ handletitleChange}type="text" placeholder='Enter Title' />
        
        <textarea value={desc} onChange={handledescChange} type="text" placeholder='Enter Description'></textarea>
        <button onClick={()=>{
          addNote(title,desc);
          setTitle("");
          setDesc("");
          }  }>Add Note</button>
    </div>
    </div>
  )
}

export default NoteForm