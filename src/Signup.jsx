
import React, { useState } from "react";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must contain at least 6 characters!");
      return;
    }

    alert("Account created successfully!");

    console.log("User Details:", formData);

    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="signup-container">

      {/* Left Side - Bike Image */}

      <div className="signup-left">
        <div className="brand-logo">
          EV<span>MOTORS</span>
        </div>

        <div className="signup-content">
          <p className="small-heading">
            THE FUTURE IS ELECTRIC
          </p>

          <h1>
            Ride Beyond
            <br />
            <span>Limits.</span>
          </h1>

          <p className="description">
            Experience the power of electric mobility.
            Join our community and discover a smarter
            way to ride.
          </p>

          <div className="bike-features">
            <div>⚡ Fast Charging</div>
            <div>🏍 Premium Performance</div>
            <div>🌱 Zero Emissions</div>
          </div>
        </div>

        <p className="left-footer">
          POWERED BY THE FUTURE
        </p>
      </div>

      {/* Right Side - Signup Form */}

      <div className="signup-right">

        <div className="signup-box">

          <div className="form-heading">
            <p>START YOUR JOURNEY</p>
            <h2>Create Account</h2>
            <span>
              Sign up to explore the world of EV Motors.
            </span>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Confirm Password</label>

              <div className="password-field">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="terms">
              <input type="checkbox" required />
              <span>
                I agree to the Terms & Conditions
              </span>
            </div>

            <button type="submit" className="signup-btn">
              CREATE ACCOUNT →
            </button>

          </form>

          <div className="login-link">
            Already have an account?
            <a href="/login"> Sign In</a>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Signup;
