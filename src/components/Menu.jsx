import React from 'react'
import 'animate.css';
export const Menu = () => {
  return (
    <div className='header__menu'>
        <ul >
            <li><a href="#about" id="about-link" >About me</a></li>
            <li><a href="#skills" id="skills-link">Skills</a></li>
            <li><a href="#works" id="works-link">Works</a></li>
            <li><a href="#contact" id='contact-link'>Contacts</a></li>
        </ul>

    </div>
  )
}
