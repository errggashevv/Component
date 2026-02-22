import React from 'react'
import'./Header.css'

export default function Header() {
  return (
    <header>
        <img src="./logo1.png" alt="" />
        <nav>
            <a href="">HOME</a>
            <a href="">CAREER</a>
            <a href="">BLOG</a>
            <a href="">ABOUT US</a>
            <button className='one'>LOGIN</button>
            <button className='two'>SIGN UP</button>
        </nav>
    </header>
    
  )
}
