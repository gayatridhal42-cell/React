import React from 'react'

const Card = (props) => {
  return (
    <div className='Card-container'>
        <img src={props.src} alt={props.alt} />
        <h2>name:{props.name}</h2>
        <p>DOB:{props.DOB}</p>
        <button onClick={props.click}>follow</button>
    </div>
  )
}

export default Card