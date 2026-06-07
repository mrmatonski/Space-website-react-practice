import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <h3>Explore Recent Space Missions</h3>

        <div className="footer__links">
          <a
            href="https://www.nasa.gov"
            target="_blank"
            rel="noopener noreferrer"
          >
            NASA
          </a>

          <a
            href="https://www.spacex.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            SpaceX
          </a>

          <a
            href="https://www.esa.int"
            target="_blank"
            rel="noopener noreferrer"
          >
            European Space Agency
          </a>

          <a
            href="https://www.blueorigin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Blue Origin
          </a>
        </div>

        <p className="footer__text">
          Follow the latest launches, lunar missions, ISS expeditions, and
          future journeys to Mars.
        </p>
      </div>
    </footer>
  );
}

export default Footer;