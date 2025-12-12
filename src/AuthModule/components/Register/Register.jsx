import { Link } from "react-router-dom";

import AuthLogo from "../../../assets/images/auth-logo.png";

function Register() {
  return (
    <div className="auth-container">
      <div className="container-fluid bg-overlay ">
        <div className="row vh-100 justify-content-center align-items-center ">
          <div className="col-lg-5 col-md-7 bg-white p-4 rounded-3">
            <div className="logo-container text-center">
              <img className="w-50 text-center" src={AuthLogo} alt="AuthLogo" />
            </div>
            <div className="form-container">
              <div className="title">
                <h4>Register</h4>
                <p className="text-muted">
                  Welcome Back! Please enter your details
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
