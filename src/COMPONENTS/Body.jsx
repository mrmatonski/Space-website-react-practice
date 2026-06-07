import React from "react";
import "./Body.css";

function Body() {
  return (
    <section className="space-section">
      <div className="overlay"></div>

      <div className="content-container">
        <div className="info-card left">
          <h2>Commercial Spaceflight Expands</h2>
          <p>
            Recent years have seen a dramatic increase in commercial space
            travel. Private companies are launching astronauts, satellites,
            and research missions more frequently than ever before. These
            missions are helping reduce costs while opening new opportunities
            for scientific discovery and future exploration.
          </p>
        </div>

        <div className="info-card right">
          <h2>Preparing for Deep Space Missions</h2>
          <p>
            Space agencies around the world continue to prepare for missions
            beyond Earth's orbit. New spacecraft technologies, lunar
            exploration programs, and international partnerships are laying
            the groundwork for future journeys to the Moon, Mars, and beyond.
            These efforts are advancing our understanding of long-duration
            space travel and human exploration.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Body;