import { useEffect, useState } from "react";
import axios from "axios";

function History() {

    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const API_URL = import.meta.env.VITE_API_URL;

    const token = localStorage.getItem("token");

    const fetchHistory = async () => {

        try {

            const response = await axios.get(
                `${API_URL}/history?page=${page}&limit=5`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setHistory(response.data);

        } catch (error) {

            console.log("Error fetching history");

        }
    };

    const clearHistory = async () => {

        try {

            await axios.delete(
                `${API_URL}/history`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setHistory([]);

        } catch (error) {

            console.log("Error deleting history");

        }
    };

    useEffect(() => {
        fetchHistory();
    }, [page]);

    // SEARCH FILTER
    const filteredHistory = history.filter((item) =>
        item.expression.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ padding: "20px" }}>

            <h2>History</h2>

            {/* SEARCH */}
            <input
                type="text"
                placeholder="Search expression..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />

            {/* DELETE */}
            <button onClick={clearHistory}>
                Delete History
            </button>

            <br /><br />

            {/* HISTORY LIST */}
            <ul>

                {filteredHistory.map((item, index) => (

                    <li key={index}>

                        <strong>
                            {item.expression} = {item.result}
                        </strong>

                        <br />

                        <small>
                            {new Date(item.createdAt).toLocaleString()}
                        </small>

                    </li>

                ))}

            </ul>

            {/* PAGINATION */}
            <div style={{ marginTop: "20px" }}>

                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                >
                    Previous
                </button>

                <span style={{ margin: "0 10px" }}>
                    Page {page}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>

            </div>

        </div>
    );
}

export default History;