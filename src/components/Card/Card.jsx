import React from 'react'
import './card.css'

export default function Card({title , image }) {
  return (
      <div className="card">
          <h1>{title}</h1>
          <div className="hovercard">
              <img src={image} alt="" />
          </div>
   </div>
  )
}
