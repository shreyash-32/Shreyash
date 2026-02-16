import React from 'react'
import imghome from '../Images/home.png'

const Home = () => {
  return (
    <div className='home-container'>
        <div className='home-txt'>
            <p>This is Home Page of Fetching Project using React and Vite Template  <span>👋</span> </p>

            <p>You can find the source code on <a href="https://github.com/Prashant2003/Fetching">Github</a></p>
        </div>
        <img src={imghome} alt="Loading" />
    </div>
  )
}

export default Home