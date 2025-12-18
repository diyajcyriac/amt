import React from "react";
import "./Features.css";

const Features = () => {
  return (
    <div className="features-section">
      {/* Feature Heading */}
      <section className="feature-heading">
        <h2>Lorem Ipsum is simply dummy text</h2>
        <p>Lorem Ipsum is simply dummy text</p>
      </section>

      {/* Feature Rows */}
      <div className="feature-section">
        {/* Row 1 */}
        <div className="feature-row">
          <div className="feature-text">
            <div className="feature-heading-row">
              <div className="circle-icon green"></div>
              <div>
                <h4>Lorem Ipsum is simply dummy text</h4>
                <p>Lorem Ipsum is simply dummy text</p>
              </div>
            </div>
            <h2>
              <span className="highlight">Lorem Ipsum</span> is simply dummy
              text of the printing.
            </h2>
            <p className="feature-desc">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders measuring dozens of completed
              projects. We build and develop mobile applications for several top
              platforms, including Android & IOS.
            </p>
          </div>
          <div className="feature-image">
            <img
              src="/assets/feature1.jpg"
              alt="Mobile UI Design"
              loading="lazy"
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="feature-row reverse">
          <div className="feature-image">
            <img
              src="/assets/feature2.png"
              alt="App Screens and Features"
              loading="lazy"
            />
          </div>
          <div className="feature-text">
            <div className="feature-heading-row">
              <div className="circle-icon blue"></div>
              <div>
                <h4>Lorem Ipsum is simply dummy text</h4>
                <p>Lorem Ipsum is simply dummy text</p>
              </div>
            </div>
            <h2>
              <span className="highlight">Lorem Ipsum</span> is simply dummy
              text of the printing.
            </h2>
            <p className="feature-desc">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders measuring dozens of completed
              projects. We build and develop mobile applications for several top
              platforms, including Android & IOS.
            </p>
          </div>
        </div>

        {/* Row 3 */}
        <div className="feature-row">
          <div className="feature-text">
            <div className="feature-heading-row">
              <div className="circle-icon green"></div>
              <div>
                <h4>Lorem Ipsum is simply dummy text</h4>
                <p>Lorem Ipsum is simply dummy text</p>
              </div>
            </div>
            <h2>
              <span className="highlight">Lorem Ipsum</span> is simply dummy
              text of the printing.
            </h2>
            <p className="feature-desc">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders measuring dozens of completed
              projects. We build and develop mobile applications for several top
              platforms, including Android & IOS.
            </p>
          </div>
          <div className="feature-image">
            <img
              src="/assets/feature3.png"
              alt="Technology Solutions"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
