import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AdminRegister() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("pass");

  const myform = (formdata) => {
    console.log("Admin Registration Data:", formdata);

    toast.success("Admin Registered Successfully!", {
      position: "top-left",
      theme: "dark",
      autoClose: 2000,
    });

    setTimeout(() => {
      navigate("/adminlogin");
    }, 2000);
  };

  return (
    <div className="container-fluid co-bg min-vh-100 d-flex align-items-center justify-content-center">
      <form onSubmit={handleSubmit(myform)}>
        <div
          className="card shadow-lg border-0 p-4"
          style={{ width: "400px", borderRadius: "15px" }}
        >
          <div className="text-center mb-4">
            <h3 className="fw-bold">Admin Registration</h3>

            <p className="text-muted">Create your admin account</p>
          </div>

          <ToastContainer />

          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter your full name"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Name must contain at least 3 characters",
                },
              })}
            />

            {errors.name && (
              <small className="text-danger">{errors.name.message}</small>
            )}
          </div>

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

          <div className="mb-3">
            <label className="form-label fw-semibold">Date of Birth</label>
            <input
              type="date"
              className="form-control"
              {...register("dob", {
                required: "Date of birth is required",
                validate: (value) =>
                  new Date(value) <= new Date() ||
                  "Date of birth cannot be in the future",
              })}
            />
            {errors.dob && (
              <small className="text-danger">{errors.dob.message}</small>
            )}
          </div>

          {/* Gender */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Gender</label>
            <select
              className="form-select"
              defaultValue=""
              {...register("gender", {
                required: "Please select your gender",
              })}
            >
              <option value="" disabled>
                Select Gender
              </option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            {errors.gender && (
              <small className="text-danger">{errors.gender.message}</small>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Create password"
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

          {/* Confirm Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Confirm Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Confirm your password"
              {...register("confirmPass", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />

            {errors.confirmPass && (
              <small className="text-danger">
                {errors.confirmPass.message}
              </small>
            )}
          </div>

          {/* Register Button */}
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-success">
              Register
            </button>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <span className="text-muted">Already have an account? </span>

            <Link to="/admins" className="text-decoration-none fw-semibold">
              Login Here
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AdminRegister;
