
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Productpage() {

    const [user, userlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // View Mode State
    const [viewMode, setViewMode] = useState("card");

    const apidata = () => {

        fetch("https://dummyjson.com/users?limit=50")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Something went wrong!");
                }
                return res.json();
            })
            .then(myd => {
                userlist(myd.users);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });

    };

    useEffect(() => {
        apidata();
    }, []);

    if (loading) {
        return <h3 className="text-center mt-5">Loading Users...</h3>;
    }

    if (error) {
        return <h3 className="text-center text-danger mt-5">{error}</h3>;
    }

    return (

        <div className='container-fluid p-4'>

            {/* PAGE HEADING AND BUTTONS */}

            <div className='d-flex justify-content-between align-items-center mb-4'>

                <h2>All Users ({user.length})</h2>

                <div className='btn-group'>

                    <button
                        className={`btn ${viewMode === "card" ? "btn-primary" : "btn-outline-primary"}`}
                        onClick={() => setViewMode("card")}
                    >
                        Card View
                    </button>

                    <button
                        className={`btn ${viewMode === "list" ? "btn-primary" : "btn-outline-primary"}`}
                        onClick={() => setViewMode("list")}
                    >
                        List View
                    </button>

                </div>

            </div>


            {/* CARD VIEW */}

            {viewMode === "card" && (

                <div className='row'>

                    {user.map((c) => (

                        <div className='col-md-6 col-lg-4 col-xl-3 mb-4' key={c.id}>

                            <div className='card user-card shadow-sm h-100'>

                                <div className='card-header text-center bg-primary text-white'>
                                    User ID: {c.id}
                                </div>

                                <div className='card-body text-center'>

                                    <img
                                        src={c.image}
                                        alt={c.username}
                                        className='rounded-circle user-image mb-3'
                                    />

                                    <h5 className='fw-bold'>
                                        {c.firstName} {c.lastName}
                                    </h5>

                                    <p className='text-muted'>
                                        @{c.username}
                                    </p>

                                    <hr />

                                    <div className='text-start'>

                                        <p><b>Age:</b> {c.age}</p>
                                        <p><b>Gender:</b> {c.gender}</p>
                                        <p><b>Email:</b> {c.email}</p>
                                        <p><b>Phone:</b> {c.phone}</p>
                                        <p><b>Blood Group:</b> {c.bloodGroup}</p>
                                        <p><b>Country:</b> {c.address.country}</p>

                                    </div>

                                    <Link
                                        to={`details/${c.id}`}
                                        className='btn btn-primary w-100'
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}


            {/* LIST VIEW */}

            {viewMode === "list" && (

                <div className='table-responsive'>

                    <table className='table table-bordered table-hover align-middle'>

                        <thead className='table-primary'>
                            <tr>
                                <th>ID</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Gender</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {user.map((c) => (

                                <tr key={c.id}>

                                    <td>{c.id}</td>

                                    <td>
                                        <img
                                            src={c.image}
                                            alt={c.username}
                                            width="45"
                                            height="45"
                                            className='rounded-circle'
                                        />
                                    </td>

                                    <td>{c.firstName} {c.lastName}</td>

                                    <td>{c.username}</td>

                                    <td>{c.email}</td>

                                    <td>{c.phone}</td>

                                    <td>{c.gender}</td>

                                    <td>
                                        <Link
                                            to={`details/${c.id}`}
                                            className='btn btn-sm btn-primary'
                                        >
                                            View
                                        </Link>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>

    )
}

export default Productpage
