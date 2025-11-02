import React from 'react'

const CreateNote = ({inputText,setInputText,saveHandler}) => {
    const char=100;
    const charLimit=char - inputText.length;
  return (
    <div className='note' style={{boxShadow:"0px 0px 5px 0px grey",padding:"10px",borderRadius:"10px",margin:"10px",width:"300px",height:"200px"}}> 
        <textarea 
        rows={5}
        cols={10}
        maxLength={100}
        value={inputText}
        onChange={(e)=>setInputText(e.target.value)}
        placeholder="Write a note..."
        style={{width:"100%",height:"70%",border:"none",outline:"none",resize:"none",fontSize:"16px"}}
        > 
        </textarea>
        
        <div className='note_footer' style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span className='label'>{charLimit} left</span>
            <button className='save-btn' onClick={saveHandler} style={{backgroundColor:"green",border:"2px solid white"}}>Save</button>  
        </div>    
    </div>
  )
}

export default CreateNote