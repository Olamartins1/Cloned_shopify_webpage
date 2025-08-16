import "./Header11.css";
import image4 from "./imageheader11boxshop.jpeg";
import image5 from "./imageheader11inner.png";
import image6 from "./header11image2=6.png";

const Header11 = () => {
  return (
    <div className="header11">
      <h1>
        There's no better place for <p>you to build</p>
      </h1>
      <div className="text-container2">
        <h3>
          The world's best- <p>converting checkout</p>
        </h3>
      </div>
      <section className="image-text">
        <div className="image-text1">
          <h3>HIGHER CONVERSIONS</h3>
          <h2>15%</h2>
        </div>

        <div className="image-text2">
          <h3>HIGH-INTENT SHOPPERS</h3>
          <h2>150M+</h2>
        </div>
      </section>
      <div className="text-below">
        <div className="line">|</div>
        <h3 className="shopifycheck">
          <span>Shopify Checkout</span> converts 15% higher on average than
          other commerce platforms and exposes your brand to 150 million
          buy-ready shoppers.
        </h3>
        <h4>
          Based on external study with a Big Three global consulting firm in
          April, 2023.
        </h4>
      </div>

      <section className="imageheader11">
        <img src={image5} className="image5" />
        <img src={image4} className="image4" />
      </section>

      <section className="imageheader112">
        <img src={image6} className="image6" />
        <div className="text-header11">
          <h1>
            Rock steady
            <br />
            and
            <br />
            blazing fast
          </h1>
          <h3>
            Shopify puts your store within 50 milliseconds of every shopper on
            the planet, with the capacity to handle even the most epic product
            drops.
          </h3>
        </div>
      </section>
    </div>
  );
};

export default Header11;
