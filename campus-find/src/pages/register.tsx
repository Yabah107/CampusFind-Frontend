
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  const [userType, setUserType] = useState<"student" | "vendor">("student");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    programme: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? (event.target as HTMLInputElement).checked
          : value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Your passwords do not match.");
      return;
    }

    if (!formData.agreeToTerms) {
      alert("Please agree to the Terms and Conditions.");
      return;
    }

    alert("Registration form completed successfully!");
  };

  return (
    <main className="register-page">
      <div className="register-decoration"></div>

      <div className="register-container">
        <header className="register-header">
          <Link to="/" className="register-back">
            &#8592;
          </Link>
          <h1>Sign Up</h1>
        </header>

        <section className="register-intro">
          <h2>Welcome to Campus Find 🎉</h2>
          <p>
            Create an account to buy, sell and connect
            <br className="desktop-break" /> with others on campus.
          </p>
        </section>

        <div className="user-type-selector">
          <button
            type="button"
            className={userType === "student" ? "active" : ""}
            onClick={() => setUserType("student")}
          >
            Student
          </button>

          <button
            type="button"
            className={userType === "vendor" ? "active" : ""}
            onClick={() => setUserType("vendor")}
          >
            Vendor
          </button>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-input-group">
            <span className="field-icon">♙</span>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-input-group">
            <span className="field-icon">✉</span>
            <input
              type="email"
              name="email"
              placeholder="UG Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-input-group">
            <span className="field-icon">♧</span>
            <select
              name="programme"
              value={formData.programme}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                {userType === "student"
                  ? "Programme / Level"
                  : "Business Category"}
              </option>
              {userType === "student" ? (
                <>
                  <option value="Information Technology">
                    Information Technology
                  </option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Business Administration">
                    Business Administration
                  </option>
                  <option value="Other">Other</option>
                </>
              ) : (
                <>
                  <option value="Food and Drinks">Food and Drinks</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Services">Services</option>
                  <option value="Other">Other</option>
                </>
              )}
            </select>
          </div>

          <div className="register-input-group">
            <span className="field-icon">🔒</span>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? "◉" : "⊘"}
            </button>
          </div>

          <div className="register-input-group">
            <span className="field-icon">🔒</span>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength={8}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label="Toggle confirm password visibility"
            >
              {showConfirmPassword ? "◉" : "⊘"}
            </button>
          </div>

          <label className="terms-checkbox">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
            />
            <span>
              I agree to the <a href="#terms">Terms and Conditions</a>
              <br />
              and <a href="#privacy">Privacy Policy</a>
            </span>
          </label>

          <button type="submit" className="create-account-button">
            Create Account <span>→</span>
          </button>
        </form>

        <div className="register-divider">
          <span></span>
          OR
          <span></span>
        </div>

        <button
          type="button"
          className="google-signup-button"
          onClick={() => alert("Google sign-up will be connected later.")}
        >
          <span className="google-letter">G</span>
          Continue with Google
        </button>

        <p className="register-login-prompt">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </main>
  );
}

export default Register;
