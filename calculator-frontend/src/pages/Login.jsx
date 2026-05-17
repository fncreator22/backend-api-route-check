import { useState } from "react";
import axios from "axios";

function Login() {

    const API_URL = import.meta.env.VITE_API_URL;

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");

    const handleLogin = async () => {

        try {

            const response = await axios.post(
                `${API_URL}/login`,
                {
                    username,
                    password,
                }
            );

            setMessage(response.data.message);

            localStorage.setItem(
                "token",
                response.data.token
            );

            const payload = JSON.parse(
                atob(response.data.token.split(".")[1])
            );

            localStorage.setItem(
                "role",
                payload.role
            );

            if (payload.role === "admin") {

                window.location.href = "/admin";

            } else {

                window.location.href = "/";
            }

        } catch (error) {

            setMessage("Invalid Credentials");

        }
    };

    return (
        <div className="auth-page">

            <h1>Login</h1>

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

            <button onClick={handleLogin}>
                Login
            </button>

            <p>{message}</p>

        </div>
    );
}

export default Login;