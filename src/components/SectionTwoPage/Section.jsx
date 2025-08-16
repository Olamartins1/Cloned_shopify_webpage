import React from 'react'
import "./Section.css"
import img1 from "../../assets/img1.webp"
import img2 from "../../assets/img2.webp"
import img3 from "../../assets/img3.webp"

const Section = () => {
  return (
    <div className='SectionContainer'>
      <div className='SectionContent'>
        <h1>The one commerce platform behind it all</h1>
        <h3>Sell online and in person. Sell locally and globally. <br/>
            Sell direct and wholesale. Sell on desktop and mobile.
        </h3>
      </div>
      <article className='SectionImages'>
            <div className='FirstImage'>
                <img src={img1} alt="" />
            </div>
            <div className='SecondImage'>
                <img src={img2} alt="" />
            </div>
            <div className='ThirdImage'>
                <img src={img3} alt="" />
            </div>
      </article>
    </div>
  )
}

export default Section
