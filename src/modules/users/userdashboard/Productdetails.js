import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function Productdetails() {
  const { id } = useParams();

  const [prod, prodetails] = useState({});
  const apidata = () => {
    axios.get(`https://dummyjson.com/users/${id}`).then((r) => {
      console.log(r.data);
      prodetails(r.data);
    });
  };

  useEffect(() => {
    apidata();
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="bg-white border rounded p-3 mb-3">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h5 className="fw-bold mb-1">Productdetails page</h5>
            </div>

            <Link
              to="/userdashboard/productlist"
              className="badge bg-secondary btn btn-info p-2"
            >
              Back
            </Link>
          </div>
        </div>

        {/* <div className="col-md-12">
          <h1>User Id: {prod.id}</h1>

          <h3>
            Name: {prod.firstName} {prod.lastName}
          </h3>

          <img src={prod.image} alt={prod.username} />

          <p>Maiden Name: {prod.maidenName}</p>
          <p>Age: {prod.age}</p>
          <p>Gender: {prod.gender}</p>
          <p>Email ID: {prod.email}</p>
          <p>Phone No: {prod.phone}</p>
          <p>Username: {prod.username}</p>
          <p>Birth Date: {prod.birthDate}</p>
          <p>Blood Group: {prod.bloodGroup}</p>
          <p>Height: {prod.height} cm</p>
          <p>Weight: {prod.weight} kg</p>
        </div> */}

        <div className="col-md-6 col-lg-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-primary text-white text-center">
              <h5 className="mb-0">User Details #{prod.id}</h5>
            </div>

            <div className="card-body text-center">
              <img
                src={prod.image}
                alt={prod.username}
                className="rounded-circle mb-3"
                width="100"
                height="100"
              />

              <h4 className="fw-bold">
                {prod.firstName} {prod.lastName}
              </h4>

              <p className="text-muted">@{prod.username}</p>

              <hr />

              <div className="text-start">
                <p>
                  <strong>Maiden Name:</strong> {prod.maidenName}
                </p>
                <p>
                  <strong>Age:</strong> {prod.age}
                </p>
                <p>
                  <strong>Gender:</strong> {prod.gender}
                </p>
                <p>
                  <strong>Email:</strong> {prod.email}
                </p>
                <p>
                  <strong>Phone:</strong> {prod.phone}
                </p>
                <p>
                  <strong>Birth Date:</strong> {prod.birthDate}
                </p>
                <p>
                  <strong>Blood Group:</strong> {prod.bloodGroup}
                </p>
                <p>
                  <strong>Height:</strong> {prod.height} cm
                </p>
                <p>
                  <strong>Weight:</strong> {prod.weight} kg
                </p>
              </div>
            </div>

            <div className="card-footer text-center text-muted">
              User Profile
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Productdetails;
