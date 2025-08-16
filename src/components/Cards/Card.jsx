import React from 'react'
import "./Card.css"
import mapimg1 from "../../assets/mapimg1.webp"

const Card = (props) => {
  return (
    <div className='Cards'>
      <div className='CardImage'>
        <img src={props.image} alt="" />
      </div>
      <div className='CardText'>
            <h2>{props.title}</h2>
        <h4>{props.description}</h4>
      </div>
    </div>
  )
}

export default Card
