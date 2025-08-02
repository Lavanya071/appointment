import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BookingForm from "./BookingForm";
import { doctors } from "../data/doctors";
import PageWrapper from "./PageWrapper";
import "./DoctorProfile.css"; // Import the new CSS

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const doctor = doctors.find((d) => d.id === Number(id));
  const [showBooking, setShowBooking] = useState(false);

  if (!doctor)
    return (
      <PageWrapper>
        <div className="not-found">Doctor not found.</div>
      </PageWrapper>
    );

  return (
    <PageWrapper>
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back to Doctors
      </button>

      <div className="doctor-profile-container">
        <div className="doctor-info">
          <img src={doctor.profileImage} alt={doctor.name} className="doctor-image" />
          <h1 className="doctor-name">{doctor.name}</h1>
          <p className="doctor-specialization">{doctor.specialization}</p>
          <p className={`availability ${doctor.availability.length > 0 ? "available" : "unavailable"}`}>
            {doctor.availability.length > 0 ? "Available" : "Unavailable"}
          </p>
        </div>

        <div className="doctor-slots">
          <section>
            <h2 className="slots-title">Available Slots</h2>
            {doctor.availability.length > 0 ? (
              <ul className="slot-list">
                {doctor.availability.map((slot) => (
                  <li key={slot} className="slot-item">
                    {new Date(slot).toLocaleString()}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-slots">No available time slots currently.</p>
            )}
          </section>

          {doctor.availability.length > 0 && (
            <button
              aria-label={`Book appointment with Dr. ${doctor.name}`}
              onClick={() => setShowBooking(true)}
              className="book-button"
            >
              Book Appointment
            </button>
          )}
        </div>
      </div>

      {showBooking && (
        <BookingForm doctor={doctor} onClose={() => setShowBooking(false)} />
      )}
    </PageWrapper>
  );
};

export default DoctorProfile;
