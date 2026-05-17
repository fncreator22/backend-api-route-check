import { useState } from "react";
import axios from "axios";

function Register() {

    const API_URL = import.meta.env.VITE_API_URL;

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");

    const handleRegister = async () => {

        try {

            const response = await axios.post(
                `${API_URL}/register`,
                {
                    username,
                    password,
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {

                window.location.href = "/login";

            }, 1500);

        } catch (error) {

            if (error.response?.data?.error) {

                setMessage(error.response.data.error);

            } else {

                setMessage("Registration Failed");

            }

        }
    };

    return (
        <div className="auth-page">

            <h1>Register</h1>

            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) =>
                    setUsername(e.target.value)
                }
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <button onClick={handleRegister}>
                Register
            </button>

            <p>{message}</p>

        </div>
    );
}

export default Register;