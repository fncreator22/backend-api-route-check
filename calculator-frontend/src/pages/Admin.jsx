import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {

    const API_URL = import.meta.env.VITE_API_URL;

    const token = localStorage.getItem("token");

    const [history, setHistory] = useState([]);

    const [users, setUsers] = useState([]);

    const [logs, setLogs] = useState([]);

    // =====================
    // FETCH HISTORY
    // =====================
    const fetchHistory = async () => {

        try {

            const response = await axios.get(
                `${API_URL}/admin/history`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setHistory(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    // =====================
    // FETCH USERS
    // =====================
    const fetchUsers = async () => {

        try {

            const response = await axios.get(
                `${API_URL}/admin/users`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    // =====================
    // FETCH LOGS
    // =====================
    const fetchLogs = async () => {

        try {

            const response = await axios.get(
                `${API_URL}/admin/activity`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setLogs(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    // =====================
    // BLOCK USER
    // =====================
    const blockUser = async (username) => {

        await axios.put(
            `${API_URL}/admin/block/${username}`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        fetchUsers();
    };

    // =====================
    // UNBLOCK USER
    // =====================
    const unblockUser = async (username) => {

        await axios.put(
            `${API_URL}/admin/unblock/${username}`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        fetchUsers();
    };

    useEffect(() => {

        fetchHistory();

        fetchUsers();

        fetchLogs();

    }, []);

    return (

        <div className="admin-container">

            <h1>Admin Dashboard</h1>

            {/* DASHBOARD CARDS */}

            <div className="cards">

                <div className="card">
                    <h2>{users.length}</h2>
                    <p>Total Users</p>
                </div>

                <div className="card">
                    <h2>{history.length}</h2>
                    <p>Total Calculations</p>
                </div>

                <div className="card">
                    <h2>{logs.length}</h2>
                    <p>Activity Logs</p>
                </div>

            </div>

            {/* USERS */}

            <div className="section">

                <h2>Users</h2>

                <table>

                    <thead>

                        <tr>
                            <th>Username</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            users.map((user, index) => (

                                <tr key={index}>

                                    <td>{user.username}</td>

                                    <td>{user.role}</td>

                                    <td>
                                        {
                                            user.blocked
                                                ? "Blocked"
                                                : "Active"
                                        }
                                    </td>

                                    <td>

                                        {
                                            user.blocked ? (

                                                <button
                                                    onClick={() =>
                                                        unblockUser(
                                                            user.username
                                                        )
                                                    }
                                                >
                                                    Unblock
                                                </button>

                                            ) : (

                                                <button
                                                    onClick={() =>
                                                        blockUser(
                                                            user.username
                                                        )
                                                    }
                                                >
                                                    Block
                                                </button>

                                            )
                                        }

                                    </td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>

            {/* ACTIVITY LOGS */}

            <div className="section">

                <h2>Activity Logs</h2>

                <ul>

                    {
                        logs.map((log, index) => (

                            <li key={index}>

                                {log.username} → {log.action}

                            </li>

                        ))
                    }

                </ul>

            </div>

        </div>

    );
}

export default Admin;