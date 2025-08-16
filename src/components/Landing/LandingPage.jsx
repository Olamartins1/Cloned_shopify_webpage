import React from "react";
import "./LandingPage.css";
import MyVideo from "../../assets/vid.webm";
import Header from "../Header/Header";
import Button from "../Button";
import Section from "../SectionTwoPage/Section";
import Enterprise from "../enterprise/Enterprise";
import Online from "../Online/Online";
import Customer from "../Customer/Customer";
import Header9 from "../Header9/Header9";

const LandingPage = () => {
  return (
    <div className="LandingPage">
      <video autoPlay muted loop width="100%" className="Video_Container">
        <source src={MyVideo} type="video/mp4" />
      </video>
      <div className="Hero_Wrapper">
        <Header />
        <div className="Hero1">
          <section className="textHeader">
            <h1>
              Be the next <br /> global empire{" "}
            </h1>
          </section>
          <section className="pargraphText">
            <h4>
              Dream big,Build fast, and <br /> grow far on Shopify.
            </h4>
          </section>
          <section className="TextHold">
            <Button
              text="Start for free"
              backgroundColor="white"
              border="none"
              width="160px"
              height="55px"
            />
            <h3> Why we buiild Shopify</h3>
          </section>
        </div>
      </div>

      <div className="Platform">
        <Section />
        <Enterprise />
        <Online />
        <Customer />
        <Header9 />
      </div>
    </div>
  );
};

export default LandingPage;
