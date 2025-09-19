import React from 'react'
import './hero.css'
import handIcon from '../Assets/hand_icon.png'
import arrow from '../Assets/arrow.png'
import heroimg from '../Assets/hero_image.png'

const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>NEW ARRIVAL ONLY</h2>
        <div>
            <div className="hand-hand-icon">
                <p>new</p>
                <img src={handIcon} alt="" />
            </div>
            <p>collections</p>
            <p>for everyone</p>
        </div>
        <div className="hero-latest-btn">
            <div>Latest Collection</div>
                <img src={arrow} alt="" />
        </div>
      </div>
      <div className="hero-right">
        <img src={heroimg} alt="" />
      </div>
    </div>
  )
}

export default Hero
