import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AdminLogin() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const myform = (formdata) => {
    console.log(formdata);

    if (formdata.email === "admin@gmail.com" && formdata.pass === "123456") {
      toast.success("Welcome to Admin Dashboard!", {
        position: "top-left",
        theme: "dark",
        autoClose: 2000,
      });

      setTimeout(() => {
        navigate("/admindashboard");
      }, 2000);
    } else {
      toast.error("Invalid email or password!", {
        position: "top-left",
        theme: "dark",
        autoClose: 2000,
      });
    }
  };

  return (
    <div className="container-fluid co-bg min-vh-100 d-flex align-items-center justify-content-center">
      <form onSubmit={handleSubmit(myform)}>
        <div
          className="card shadow-lg border-0 p-4"
          style={{ width: "380px", borderRadius: "15px" }}
        >
          <div className="text-center mb-4">
            <h3 className="fw-bold">Admin Login</h3>
          </div>

          <ToastContainer />

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />

            {errors.email && (
              <small className="text-danger">{errors.email.message}</small>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              {...register("pass", {
                required: "Password is required",
                minLength: {
                  value: 5,
                  message: "Minimum 5 characters required",
                },
                maxLength: {
                  value: 12,
                  message: "Maximum 12 characters allowed",
                },
              })}
            />

            {errors.pass && (
              <small className="text-danger">{errors.pass.message}</small>
            )}
          </div>

          {/* Remember Me */}
          <div className="mb-3">
            <input
              type="checkbox"
              className="form-check-input me-2"
              {...register("condition")}
            />

            <label className="form-check-label">Remember Me</label>
          </div>

          {/* Login Button */}
          <div className="d-grid mb-3">
            <input type="submit" class="btn btn-success" value="Login" />
          </div>

          {/* Registration Link */}
          <div className="text-center">
            <span className="text-muted">Not registered yet? </span>

            <Link
              to="/adminregister"
              className="text-decoration-none fw-semibold"
            >
              Create New Account
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AdminLogin;
