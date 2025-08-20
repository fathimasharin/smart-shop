import React from 'react'
import './Hero.css'


const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-left">
             <h2>Find Your</h2>
             <h2>Fashions Fit</h2>
             <p>new Collections Arrived!</p>
             <button>Shop Now</button>
             
        </div>
        <div className="hero-right">
            <img src="https://thumbs.dreamstime.com/b/fashion-pretty-cool-youngwith-shopping-bags-wearing-black-hat-white-pants-over-colorful-orange-background-79063329.jpg?w=768" alt="" />
        </div>
       
    </div>
  )
}

export default Hero
