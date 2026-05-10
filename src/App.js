import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    employeeId: "",
    feedback: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ================= GOOGLE FORM URL =================
    const formURL =
      "https://docs.google.com/forms/d/e/1FAIpQLScqmNc4Cn1QoMEdpsMsz525ZZcWvEN2FkSd4ukEEG92QwHXaQ/formResponse";

    const form = new FormData();

    // ================= GOOGLE FORM ENTRY IDs =================
    form.append("entry.835810043", formData.name);
    form.append("entry.55258823", formData.email);
    form.append("entry.32480874", formData.employeeId);
    form.append("entry.1212327758", formData.feedback);

    try {

      await fetch(formURL, {
        method: "POST",
        mode: "no-cors",
        body: form,
      });

      // Success Popup
      alert("Your response has been submitted successfully!");

      // Refresh Form Fields
      setFormData({
        name: "",
        email: "",
        employeeId: "",
        feedback: "",
      });

    } catch (error) {

      alert("Something went wrong!");

    }
  };

  return (
    <div className="main-container">

      {/* Animated Background */}
      <div className="background-animation">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Main Section */}
      <section className="contact section">

        <div className="container section-title">

          <h2 className="main-title">
            Apollo Rewards Portal
          </h2>

          <p className="subtitle">
            Employee Recognition, Feedback & Appreciation Form
          </p>

        </div>

        <div className="container">

          {/* Info Cards */}
          <div className="row gy-4">

            <div className="col-lg-4">

              <div className="info-item">

                <i className="bi bi-building"></i>

                <h3>Office</h3>

                <p>Apollo Tyres Limited</p>

              </div>

            </div>

            <div className="col-lg-4">

              <div className="info-item">

                <i className="bi bi-envelope"></i>

                <h3>Email</h3>

                <p>hr@apollotyres.com</p>

              </div>

            </div>

            <div className="col-lg-4">

              <div className="info-item">

                <i className="bi bi-telephone"></i>

                <h3>Support</h3>

                <p>+91 9876543210</p>

              </div>

            </div>

          </div>

          {/* Form */}
          <div className="row mt-5 justify-content-center">

            <div className="col-lg-8">

              <form
                onSubmit={handleSubmit}
                className="php-email-form"
              >

                <div className="row gy-4">

                  {/* Employee Name */}
                  <div className="col-md-6">

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Employee Name"
                      required
                    />

                  </div>

                  {/* Employee Email */}
                  <div className="col-md-6">

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Employee Email"
                      required
                    />

                  </div>

                  {/* Employee ID */}
                  <div className="col-md-12">

                    <input
                      type="text"
                      name="employeeId"
                      value={formData.employeeId}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Employee ID"
                      required
                    />

                  </div>

                  {/* Feedback */}
                  <div className="col-md-12">

                    <textarea
                      className="form-control"
                      name="feedback"
                      value={formData.feedback}
                      onChange={handleChange}
                      rows="6"
                      placeholder="Write your feedback or recognition"
                      required
                    ></textarea>

                  </div>

                  {/* Submit Button */}
                  <div className="col-md-12 text-center">

                    <button type="submit" className="submit-btn">
                      Submit Response
                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="footer">

        <div className="container text-center">

          <p>
            © 2026 Apollo Rewards Portal | All Rights Reserved
          </p>

          <div className="social-links">

            <a href="/">
              <i className="bi bi-linkedin"></i>
            </a>

            <a href="/">
              <i className="bi bi-instagram"></i>
            </a>

            <a href="/">
              <i className="bi bi-facebook"></i>
            </a>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;