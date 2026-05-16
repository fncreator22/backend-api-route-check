import { useEffect, useState } from "react";

function History() {

    const [history, setHistory] = useState([]);

    // GET API
    const fetchHistory = async () => {

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/history"
            );

            const data = await response.json();

            setHistory(data.reverse());

        } catch (error) {

            console.log(error);

        }
    };

    // DELETE API
    const deleteHistory = async () => {

        try {

            await fetch(
                "http://127.0.0.1:5000/history",
                {
                    method: "DELETE",
                }
            );

            setHistory([]);

            localStorage.removeItem(
                "calculatorHistory"
            );

        } catch (error) {

            console.log(error);

        }
    };

    useEffect(() => {

        fetchHistory();

    }, []);

    return (
        <div className="history-page">

            <h1>Calculation History</h1>

            <button
                onClick={deleteHistory}
                className="delete-btn"
            >
                Clear History
            </button>

            {history.map((item, index) => (

                <div
                    key={index}
                    className="history-item"
                >
                    {item.expression} = {item.result}
                </div>

            ))}

        </div>
    );
}

export default History;