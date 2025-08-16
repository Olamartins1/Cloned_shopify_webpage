import React from "react";
import "./Header12.css";
// import custimg1 from "../../assets/custimg1.webp";
// import custimg2 from "../../assets/custimg2.webp";
const Header12 = () => {
  return (
    <div className="header12">
      <div className="CustomerContainer">
        <section className="customerText12">
          <h1>Shopify never stops innovating</h1>
          <h4>
            Our fleet of 4000+ world-class developers never stops leveraging the
            latest tech to make your business stronger, faster, and more
            successful.
          </h4>
        </section>

        <section className="CustomerImageContainer">
          <div className="CustomerImage12">
            <div className="CustImg">{/* <img src={custimg1} alt="" /> */}</div>
            <article className="CustText1">
              <h2>Reach the right customers for less</h2>
              <h4>
                Acquire new customers and keep them coming back for more <br />{" "}
                with integrated marketing tools and insightful analytics.
              </h4>
            </article>
          </div>

          <div className="Customerimg">
            <div className="CustImage">
              {/* <img src={custimg2} alt="" /> */}
            </div>
            <article className="CustText2">
              <h2>Unlock new growth with B2B</h2>
              <h4>
                Create custom experiences for wholesale buyers with flexible
                <br />
                pricing, discounts, and payment terms.
              </h4>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Header12;
