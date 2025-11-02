import React, { useEffect } from 'react'
import { useState } from 'react';
import CreateNote from './CreateNote'
import { v4 as uuid } from 'uuid';

const Note = () => {
    const [inputText, setInputText] = useState("")
    const [notes, setNotes] = useState([])
    const [editToggle, setEditToggle] = useState(null)
    const editHandler = (id,text) => {
      setEditToggle(id);
      setInputText(text);


      
    }
const saveHandler = () => {
  if(editToggle){
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === editToggle ? {...note, text: inputText} : note

      )
    );
  } else {
    setNotes((prevNotes) => [
      ...prevNotes,
      {
        id: uuid(),
        text: inputText
      }
    ]);
    console.log("note saved");
  }
  setInputText("");  
  setEditToggle(null);
}
    useEffect(()=>{
      const savedNotes=JSON.parse(window.localStorage.getItem("notes-data"));
      if(savedNotes){
        setNotes(savedNotes);
        console.log("loaded from local storage");
      }
    },[])
    useEffect(()=>{
      console.log("notes updated");
      window.localStorage.setItem("notes-data",JSON.stringify(notes));
    },[notes])

    const deleteHandler = (id) => {
      const filteredNotes = notes.filter((note) => note.id !== id);
      setNotes(filteredNotes);

    }


  return (
    <div className='notes'>
      {
        notes.map((note)=>{
          const {id,text}=note;
          if(editToggle===id)
          return
          <CreateNote 
        inputText={inputText} 
        setInputText={setInputText}
        saveHandler={saveHandler}
        />
          
          return(
            <div className='note' key={note.id} style={{boxShadow:"0px 0px 5px 0px grey",padding:"10px",borderRadius:"10px",margin:"10px",width:"300px",height:"200px"}}>
              <p style={{whiteSpace:"pre-wrap",wordWrap:"break-word", marginBottom:"30px"}}>{note.text}</p>
              <button className='delete-btn' style={{backgroundColor:"red",border:"2px solid white",margin:"20px",justifyContent:"flex-end"}} onClick={()=>deleteHandler(id)}>Delete</button>
              <button className='edit-btn' style={{backgroundColor:"green",border:"2px solid white"}} onClick={()=>editHandler(id,text)}>Edit</button>

            </div>
          )
        })
      }
      {
        editToggle===null?
         <CreateNote 

        inputText={inputText} 
        setInputText={setInputText}
        saveHandler={saveHandler}

        /> : <></>
      }
       

    </div>
  )
}

export default Note