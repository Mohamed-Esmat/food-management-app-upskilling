import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../../../api/axiosClient";
import { toast } from "react-toastify";

import AuthLogo from "../../../assets/images/auth-logo.png";

function ForgetPass() {
  let {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm();
  let navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      let response = await axiosClient.post("/Users/Reset/Request", data);
      // localStorage.setItem("token", response.data.token);
      console.log(response);

      toast.success(
        "Password Reset Request Successful, Please Check Your Email"
      );
      navigate("/reset-pass");
    } catch (error) {
      toast.error(
        error.response.data.message || "Password Reset Request Failed"
      );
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
              <div className="title mb-4">
                <h4 className="mb-1">Forgot Your Password?</h4>
                <p className="text-muted fs-6">
                  No worries! Please enter your email and we will send a
                  password reset link
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="input-group">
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
                  <div className="alert alert-danger p-2 mt-2">
                    {errors.email.message}
                  </div>
                )}

                <button
                  className="btn btn-success w-100 text-white mt-5"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgetPass;
