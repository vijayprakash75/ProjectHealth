import { useState } from "react";
import logo from "../assets/logo.png";

export default function Login({ setPage }) {
    const [role, setRole] = useState("doctor");

    return (
        <div className="mobile-container">
            <div className="logo">
                <img src={logo} alt="logo" />
            </div>

            <div className="title">Healthcare Login</div>
            <div className="subtitle">Authorized personnel only</div>

            <div className="role-switch">
                <button
                    className={role === "patient" ? "active" : "inactive"}
                    onClick={() => setRole("patient")}
                >
                Patient
                </button>
                <button
                    className={role === "doctor" ? "active" : "inactive"}
                    onClick={() => setRole("doctor")}
                >
                Doctor
                </button>
            </div>

            <input className="input" placeholder="Email Address" />
            <input className="input" type="password" placeholder="Password" />

            <button
                className="btn-primary"
                onClick={() =>
                setPage(role === "doctor" ? "doctor" : "patient")
                }
            >
            Login to Dashboard
            </button>
        </div>
    );
}
