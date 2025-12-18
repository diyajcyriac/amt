import React from "react";
import "./DualCards.css";

const DualCards = () => {
  return (
    <section className="dual-cards">
      {/* Light Card */}
      <div className="info-card light-card">
        <h2>
          Lorem Ipsum is simply
          <br />
          dummy text.
        </h2>
        <p>
          KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
          applications and website builders measuring dozens of completed
          projects. We build and develop mobile applications for several top
          platforms, including Android & IOS.
        </p>
        <a href="#view" className="btn-card">
          View More
        </a>
      </div>

      {/* Blue Card */}
      <div className="info-card blue-card">
        <img
          src="/assets/notification.png"
          className="bell-icon"
          alt="notification"
        />
        <h2>
          Lorem Ipsum is simply
          <br />
          dummy text.
        </h2>
        <p>
          KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
          applications and website builders measuring dozens of completed
          projects. We build and develop mobile applications for several top
          platforms, including Android & IOS.
        </p>
        <a href="#view" className="btn-card white-btn">
          View More
        </a>
      </div>
    </section>
  );
};

export default DualCards;
