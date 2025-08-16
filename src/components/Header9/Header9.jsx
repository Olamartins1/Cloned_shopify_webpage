import "./Header9.css";
import Header10 from "../Header10/Header10";
import Header11 from "../Header11/Header11";
// import Header12 from "../Header12/Header12";

const Header9 = () => {
  return (
    <>
      <div className="header9">
        <div className="text-container">
          <h1>Apps for anything else</h1>
          <h3>
            Shopify offers all the essentials out of the box, but if your
            business calls for something extra you have the
            <span>Shopify App Store</span>
            —with 13,000 commerce apps for whatever specialized features you
            might need.
          </h3>
        </div>
      </div>

      <section className="headers">
        <Header10 />
      </section>
      <section>
        <Header11 />
      </section>
      <section>{/* <Header12 /> */}</section>
    </>
  );
};

export default Header9;
