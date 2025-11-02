import React from 'react'

const Notee = () => {
     return (
    <div className='not'>
        <div className='note-body'>
            <p>{text}</p>
        </div>
        <div className='note-footer'>
            <button className='delete-btn' style={{backgroundColor:"red",border:"2px solid white"}}>Delete</button>
            <button className='edit-btn' style={{backgroundColor:"red",border:"2px solid white"}}>Edit</button>

        </div>
    </div>
  )
  
}

export default Notee