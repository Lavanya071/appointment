import React, { useState } from "react";
import type { Doctor } from "../data/doctors";
import "./BookingForm.css";

interface BookingFormProps {
  doctor: Doctor;
  onClose: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ doctor, onClose }) => {
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!patientName.trim()) errs.patientName = "Patient name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Invalid email format";
    if (!dateTime.trim()) errs.dateTime = "Date and time are required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="overlay">
        <div className="confirmation-box">
          <h2 className="confirmation-title">Appointment Confirmed!</h2>
          <p className="confirmation-text">
            You have booked an appointment with <strong>{doctor.name}</strong> on{" "}
            <strong>{new Date(dateTime).toLocaleString()}</strong>.
          </p>
          <button onClick={onClose} className="button blue">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="overlay">
      <div className="form-container">
        <div className="form-overlay"></div>

        <h2 className="form-title">Book Appointment</h2>

        <form onSubmit={onSubmit} className="form-content">
          <div className="form-group">
            <label>Patient Name</label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className={errors.patientName ? "input error" : "input"}
              placeholder="Your full name"
            />
            {errors.patientName && <p className="error-text">{errors.patientName}</p>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? "input error" : "input"}
              placeholder="example@mail.com"
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label>Date & Time</label>
            <input
              type="datetime-local"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              min={new Date().toISOString().slice(0, 16)}
              className={errors.dateTime ? "input error" : "input"}
            />
            {errors.dateTime && <p className="error-text">{errors.dateTime}</p>}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="button gray">
              Cancel
            </button>
            <button type="submit" className="button blue">
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
