import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Apperror() {
  const [xyz, abc] = useState("/");
  const [y, x] = useState("bg-danger");

  useEffect(() => {
    const a = window.location.href;
    const b = a.split("/");

    if (b[3] === "userdashboard") {
      abc("/userdashboard");
      x("bg-success");
    } else if (b[3] === "admindashboard") {
      abc("/admindashboard");
      x("bg-info");
    } else {
      abc("/");
      x("bg-danger");
    }
  }, []);

  return (
    <div
      className={`container-fluid ${y} text-white vh-100 d-flex align-items-center justify-content-center`}
    >
      <div className="text-center">
        <h1 className="display-1 fw-bold">404</h1>

        <h2>Oops! Page Not Found</h2>

        <p className="mt-3">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link to={xyz} className="btn btn-light mt-3">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Apperror;
