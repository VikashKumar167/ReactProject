import React from 'react';
import { Link } from 'react-router-dom';

function Landingpage() {
    return (
        <div className="container-fluid mt-4">
            <div className="card shadow-sm border-0">
                <div className="card-body p-5 text-center">

                    <h2 className="fw-bold text-primary">
                        Welcome to Admin Dashboard!
                    </h2>

                    <h5 className="mt-3 text-secondary">
                        Hello Admin 👋
                    </h5>

                </div>
            </div>
        </div>
    );
}

export default Landingpage;

