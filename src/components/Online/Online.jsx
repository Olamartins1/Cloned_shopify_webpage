import React from 'react'
import "./Online.css"
import OnlineImg from "../../assets/OnlineImg.webp"
import forestImg from "../../assets/forestImg1.webp"
import forestImg2 from "../../assets/forestImg2.webp"

const Online = () => {
  return (
    <div className='Online'>
      <div className='OnlineContainer'>
        <div className='OnlineTexts'>
            <article className='OnlineTextHold'>
                <h4>Online and in person</h4>
                <h1>Sell here, there, and everywhere</h1>
            </article>
            <article className='OnlineH'>
                <h4>Get a stunning store that’s made to sell. Design fast with <br/> AI, 
                    choose a stylish theme, or build completely custom for <br/> full control.
                </h4>
            </article>
        </div>
        <article className='OnlineImage'>
            <img src={OnlineImg} alt="" />
        </article>
      </div>
      <section className='Forest'>
            <div className='forestImg1'>
                <article className='forestImg'>
                    <img src={forestImg} alt="" />
                </article>
                <article className='forestText1'>
                    <h2>In-person point of sale</h2>
                    <h4>Sell face to face and keep offline <br/> and online sales in sync with Shopify POS.</h4>
                </article>
            </div>
            <div className='ForestImage2'>
                <div className='forestImage'>
                    <img src={forestImg2} alt="" />
                </div>
            <article className='forestText2'>
                    <h2>Publish across channels</h2>
                    <h4>Show up where shoppers <br/>scroll, search, and shop with <br/>multichannel integration.</h4>
                </article>
            </div>

            <div className='forestImg3'>
                <div className='Forestimg'>
                    <img src="" alt="" />
                </div>
                <article className='forestText3'>
                    <h2>Powered by the world’s best checkout</h2>
                    <h4>Shopify Checkout is fast, fully <br/>customizable, and optimized to close<br/> more sales.</h4>
                </article>
            </div>
      </section>
    </div>
  )
}

export default Online
