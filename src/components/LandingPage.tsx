import React, { useState } from "react";
import { Link } from "react-router-dom";
import { doctors } from "../data/doctors";
import "./LandingPage.css"; // 👈 Import the CSS file

const LandingPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const filteredDoctors = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="landing-container">
      <div className="landing-overlay"></div>

      <h1 className="landing-heading">Find Your Doctor</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name or specialization"
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="doctor-grid">
        {filteredDoctors.map((doctor) => (
          <Link
            to={`/doctor/${doctor.id}`}
            key={doctor.id}
            className="doctor-card"
            aria-label={`View profile of Dr. ${doctor.name}, specialization: ${doctor.specialization}`}
          >
            <img
              src={doctor.profileImage}
              alt={doctor.name}
              loading="lazy"
              className="doctor-img"
            />
            <div className="doctor-info">
              <h2>{doctor.name}</h2>
              <p className="specialization">{doctor.specialization}</p>
              <p
                className={`doctor-availability ${
                  doctor.availability.length > 0 ? "available" : "unavailable"
                }`}
              >
                {doctor.availability.length > 0 ? "Available" : "Unavailable"}
              </p>
            </div>
            <div className="arrow-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
