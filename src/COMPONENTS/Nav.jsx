import React, { useState } from "react";
import "./Nav.css";

const Nav = () => {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar__logo">
          🚀 Example space website
        </div>

        <ul className="navbar__links">
          <li>
            <button
              className="nav-btn"
              onClick={() => setAboutOpen(true)}
            >
              About
            </button>
          </li>

          <li>
            <button
              className="nav-btn"
              onClick={() => setContactOpen(true)}
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>

      {/* ABOUT MODAL */}
      {aboutOpen && (
        <div
          className="modal-overlay"
          onClick={() => setAboutOpen(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setAboutOpen(false)}
            >
              ×
            </button>

            <h2>🚀 Space Travel in the United States</h2>

            <p>
              Over the last five years, the United States has experienced a
              major resurgence in human spaceflight. NASA and private
              companies such as SpaceX have dramatically increased launch
              frequency and expanded access to space.
            </p>

            <p>
              Since 2020, astronauts have regularly traveled to and from the
              International Space Station aboard SpaceX Crew Dragon missions.
              NASA's Artemis program has also laid the groundwork for returning
              humans to the Moon for the first time since the Apollo era.
            </p>

            <p>
              Reusable rocket technology, commercial partnerships, and
              continued scientific research have made the United States a
              global leader in modern space exploration and future missions
              to the Moon and Mars.
            </p>
          </div>
        </div>
      )}

      {/* CONTACT MODAL */}
      {contactOpen && (
        <div
          className="modal-overlay"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setContactOpen(false)}
            >
              ×
            </button>

            <h2>📡 Contact Information</h2>

            <div className="contact-info">
              <p>
                <strong>Name:</strong> Michael Maton
              </p>

              <p>
                <strong>Email:</strong> mrmatonski@gmail.com
              </p>

              <p>
                <strong>Phone:</strong> 386-555-1234
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Nav;