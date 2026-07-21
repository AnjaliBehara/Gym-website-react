import React from 'react';
import "./styles/Trainers.css";
import {trainerData } from "../Data/Data";

const Trainers = () => {
  return (
    <section className="Heading reveal" id="trainers">
      <h3 className="title">MEET OUR TRAINERS</h3>
      <div className="trainers-grid">
        {trainerData.map((trainer)=>(
         <div className="trainer-card" key={trainer.id}>
          <img src={trainer.img} alt=""/>
          <h3>{trainer.name}</h3>
          <p>{trainer.role}</p>
         </div>
        ))}
      </div>

      
    </section>
  )
}

export default Trainers
