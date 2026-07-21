import React from 'react'
import "./styles/Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-overlay">
    <div className="hero-content">
      <h1>TRANSFORM YOUR <span className="high-light">BODY</span> & MIND</h1>
      <p>Join our community of fitness enthusiasts and start your journey today!</p>
      <div className='btns'>
      <button className="btn1">Join Now</button>
      <button className="btn2">Explore Programs</button>
      </div>
      </div>
    </div>
    </section>
  )
}

export default Hero
