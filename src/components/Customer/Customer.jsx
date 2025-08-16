import React from 'react'
import "./Customer.css"
import custimg1 from "../../assets/custimg1.webp"
import custimg2 from "../../assets/custimg2.webp"
const Customer = () => {
  return (
    <div className='Customer'> 
      <div className='CustomerContainer'>
        <section className='customerText'>
            <h4>Direct and wholesale</h4>
            <h1>Find your forever customers</h1>
        </section>
        
        <section className='CustomerImageContainer'>
          <div className='CustomerImage'>
            <div className='CustImg'>
                <img src={custimg1} alt="" />
            </div>
            <article className='CustText1'>
              <h2>Reach the right customers for less</h2>
              <h4>Acquire new customers and keep them coming back 
                  for more <br/> with integrated marketing tools and insightful analytics.</h4>
            </article>
          </div>
            
            <div className='Customerimg'>
              <div className='CustImage'>
                <img src={custimg2} alt="" />
            </div>
            <article className='CustText2'>
                <h2>Unlock new growth with B2B</h2>
                <h4>Create custom experiences for wholesale buyers with flexible<br/>
                    pricing, discounts, and payment terms.</h4>
            </article>
            </div>
            
        </section>
      </div>
    </div>
  )
}

export default Customer
