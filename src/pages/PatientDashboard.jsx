import sarah from "../assets/patient.png";

export default function PatientDashboard() {
    return (
        <div className="mobile-container">
            <div className="profile-header">
                <img src={sarah} alt="Sarah" />
                <h2>Hello, Sarah!</h2>
            </div>

            <div className="action-row">
                <button className="btn-primary">Book Appointment</button>
                <button className="btn-primary">Message Doctor</button>
            </div>

            <div className="card">
                <h4>Upcoming Visits</h4>
                <p>Today, 2:00PM with Dr.Chen, Cardiology</p>
            </div>

            <div className="card">
                <h4>Prescription</h4>
                <p>Metformin(550mg) - Refill in 5 days</p>
                <p>Lisinopril(100) - Active</p>
            </div>

            <div className="card">
                <h4>Recent Results</h4>
                <p>HeartRate:72 bpm - (Normal)</p>
                <p>Last Cholesterol: 180 mg/dl (Healthy)</p>
            </div>
        </div>
    );
}
