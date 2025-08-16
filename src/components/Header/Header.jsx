import React from 'react'
import "./Header.css"
import Button from '../Button'
import Logo from "../../assets/logo.svg"

const Header = () => {
  return (
    <div className='Header'>
      <article className='HeaderWrapper'>
        <div className='LogoNavContainer'>
            <div className='Logo'>
              <img src={Logo} alt="logo" />
            </div>
              <ul className='HeaderNav'>
               <li>Solutions </li>
                <li>Pricing</li>
                <li>Resources</li>
                <li>Enterprise</li>
                <li>What's new</li>
              </ul>
            </div>
      <div className='BtnContainer'>
        <Button text="Login" backgroundColor="transparent" border="none" color="white" height="40px"/>
        <Button text="Start for free" backgroundColor="white" border="none" width="140px" height="45px"/>
      </div>
      </article>
    </div>
  )
}

export default Header
