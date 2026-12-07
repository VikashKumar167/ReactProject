import React from 'react'

function GoogleMap() {
    return (
        <div className="card dashboard-card p-3">

            <h5>Google Map Location</h5>

            <iframe
                title="Google Map"
                src="https://maps.google.com/maps?q=Kanpur%2C%20India&output=embed"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: "10px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            >
            </iframe>

        </div>
    )
}

export default GoogleMap
