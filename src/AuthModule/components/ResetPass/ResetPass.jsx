import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../../../api/axiosClient";
import { toast } from "react-toastify";

import AuthLogo from "../../../assets/images/auth-logo.png";

function ResetPass() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  let {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    getValues,
  } = useForm();
  let navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      let response = await axiosClient.post("/Users/Reset", data);
      // localStorage.setItem("token", response.data.token);
      console.log(response);

      toast.success("Password Reset Successful");
      navigate("/login");
    } catch (error) {
      toast.error(error.response.data.message || "Password Reset Failed");
    }
  };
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
                <h4>Log In</h4>
                <p className="text-muted">
                  Welcome Back! Please enter your details
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="input-group mb-3">
                  <span className="input-group-text bg-white" id="basic-addon1">
                    <i
                      className="fa fa-envelope text-muted"
                      aria-hidden="true"
                    ></i>
                  </span>
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is Required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                        message: "Please Enter a Valid Mail",
                      },
                    })}
                    className="form-control"
                    placeholder="Enter Your Email"
                    aria-label="email"
                    aria-describedby="basic-addon1"
                  />
                </div>
                {errors.email && (
                  <div className="alert alert-danger p-2">
                    {errors.email.message}
                  </div>
                )}
                <div className="input-group mb-3">
                  <span className="input-group-text bg-white" id="basic-addon1">
                    <i className="fa-solid fa-lock text-muted"></i>
                  </span>
                  <input
                    type="text"
                    {...register("seed", {
                      required: "OTP is Required",
                      minLength: {
                        value: 3,
                        message: "Please enter availd OTP",
                      },
                    })}
                    className="form-control"
                    placeholder="OTP"
                    aria-label="otp"
                    aria-describedby="basic-addon1"
                  />
                </div>
                {errors.seed && (
                  <div className="alert alert-danger p-2">
                    {errors.seed.message}
                  </div>
                )}
                <div className="input-group mb-3">
                  <span className="input-group-text bg-white" id="basic-addon1">
                    <i className="fa-solid fa-lock text-muted"></i>
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password", {
                      required: "Password is Required",
                    })}
                    className="form-control"
                    placeholder="Password"
                    aria-label="password"
                    aria-describedby="basic-addon1"
                  />
                  {showPassword ? (
                    <span
                      className="input-group-text bg-white"
                      style={{ cursor: "pointer" }}
                      id="basic-addon1"
                      onClick={() => setShowPassword(false)}
                    >
                      <i className="fa-solid fa-eye text-muted"></i>
                    </span>
                  ) : (
                    <span
                      className="input-group-text bg-white"
                      style={{ cursor: "pointer" }}
                      id="basic-addon1"
                      onClick={() => setShowPassword(true)}
                    >
                      <i className="fa-solid fa-eye-slash text-muted"></i>
                    </span>
                  )}
                </div>
                {errors.password && (
                  <div className="alert alert-danger p-2">
                    {errors.password.message}
                  </div>
                )}
                <div className="input-group mb-3">
                  <span className="input-group-text bg-white" id="basic-addon1">
                    <i className="fa-solid fa-lock text-muted"></i>
                  </span>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    {...register("confirmPassword", {
                      required: "confirm password is Required",
                      validate: (value) =>
                        value === getValues("password") ||
                        "Passwords does not match!",
                    })}
                    className="form-control"
                    placeholder="Confirm Password"
                    aria-label="confirm password"
                    aria-describedby="basic-addon1"
                  />
                  {showConfirmPassword ? (
                    <span
                      className="input-group-text bg-white"
                      style={{ cursor: "pointer" }}
                      id="basic-addon1"
                      onClick={() => setShowConfirmPassword(false)}
                    >
                      <i className="fa-solid fa-eye text-muted"></i>
                    </span>
                  ) : (
                    <span
                      className="input-group-text bg-white"
                      style={{ cursor: "pointer" }}
                      id="basic-addon1"
                      onClick={() => setShowPassword(true)}
                    >
                      <i className="fa-solid fa-eye-slash text-muted"></i>
                    </span>
                  )}
                </div>
                {errors.confirmPassword && (
                  <div className="alert alert-danger p-2">
                    {errors.confirmPassword.message}
                  </div>
                )}
                <button
                  className="btn btn-success w-100 text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Resetting..." : "Reset Password"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPass;
