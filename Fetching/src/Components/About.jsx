import React from 'react'
import imgabout from '../Images/about.png'

const About = () => {
  return (
 <div className='about-container'>
        <div className='about-txt'>
            <p>This is Home Page of Fetching Project using React and Vite Template  <span>👋</span> </p>

        </div>
        <img src={imgabout} alt="Loading" />
    </div>  )
}

export default About