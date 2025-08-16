import "./Header10.css";
import image1 from "./image1header10.jpeg";
import image3 from "./image3header10.jpeg";
import midpic from "./midpicforHeader10.png";

const Header10 = () => {
  return (
    <div className="header10">
      <div className="text-container1">
        <h1>By developers, for developers</h1>
        <h3>
          <span>APIs, primitives, and tools</span> empower devs and{" "}
          <span>partners</span> to build the apps, themes, and custom
          storefronts businesses are looking for.
        </h3>
      </div>
      <section className="images">
        <button className="button1">Extend checkout</button>
        <img src={image1} className="image1" />
        <button className="button2">Create storefronts</button>
        <img src={midpic} className="imagemid" />
        <button className="button3">Build apps</button>
        <img src={image3} className="image3" />
      </section>
    </div>
  );
};

export default Header10;
