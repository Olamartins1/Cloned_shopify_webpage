import React from 'react'
import Img1 from "../../assets/mapimg1.webp"
import Img2  from "../../assets/mapimg2.webp"
import Img3 from "../../assets/mapimg3.webp"
import "./Enterprise.css"
import Button from '../Button'
import Card from '../Cards/Card'

const Enterprise = () => {
    const data =[
        {
            Image:Img1,
            Title:"Get started fast",
            Description: "Solo seller Megan Bre Camp started Summer Solace Tallow to sell her organic candles and skincare online and at local farmers markets."
        },
        {
            Image:Img2,
            Title:"Grow as big as you want",
            Description: "Athleisure brand Gymshark grew from working out of a garage to the global juggernaut it is today, with $500M+ sales annually."
        },
        {
            Image:Img3,
            Title:"Raise the bar",
            Description: "With the help of Shopify for enterprise, Mattel sells their iconic toys direct to customers around the world."
        },
    ]
  return (
    <div className='Enterprise'>
      <div className='enterprise_container'>
        <article className='enterpriseContent'>
            <h4>For everyone from entrepreneurs<br/>to enterprise</h4>
            <span>Millions of merchants of every size have collectively made over<br/> $1,000,000,000,000 in sales on Shopify.</span>
        </article>
        <div className='enterpriseImages'>
            {data.map((props)=>(
                <Card image={props.Image} title={props.Title} description={props.Description} />
            ))}
        </div>
        <article className='ButtonEnter'>
           <Button text="Pick a plan that fits" backgroundColor="white" border="none" width="175px" height="45px"/>
        </article>
      </div>
        
    </div>
  )
}

export default Enterprise
