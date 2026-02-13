import doctor from "../assets/doctor.png";

export default function DoctorDashboard() {
    const schedule = [
        { time: "9:30 AM", name: "Anna Sharma" },
        { time: "10:00 AM", name: "Michael Lee" },
        { time: "11:00 AM", name: "Fatima Khan" },
        { time: "12:00 PM", name: "Ben Carter" }
    ];

    return (
        <div className="mobile-container">
            <div className="profile-header">
                <img src={doctor} alt="Doctor" />
                <div>
                    <h2>Welcome, Dr.Smith</h2>
                    <p>Shift: 9:00 AM - 5:00 PM</p>
                </div>
            </div>

            <input
                className="input"
                placeholder="Find Patient by Name or ID"
            />

            <div className="card">
                <h4>Pending Tasks</h4>
                <p>✔ 2 Lab Result to review</p>
                <p>3 Prescription Requests</p>
            </div>

            <h3>Today's Schedule</h3>

            {schedule.map((item, index) => (
            <div className="card schedule-row" key={index}>
                <div>
                    <strong>{item.time}</strong>
                    <p>{item.name}</p>
                </div>
                <button className="small-btn">
                    Start Consultation
                </button>
            </div>
        ))}
        </div>
    );
}
