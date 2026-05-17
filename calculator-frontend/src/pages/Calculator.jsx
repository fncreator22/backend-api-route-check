import { useState, useEffect } from "react";
import axios from "axios";

function Calculator() {

    const API_URL = import.meta.env.VITE_API_URL;

    const [display, setDisplay] = useState("");

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const token =
        localStorage.getItem("token");

    const handleClick = (value) => {

        setDisplay(display + value);

    };

    const clearDisplay = () => {

        setDisplay("");

        setError("");

    };

    const backspace = () => {

        setDisplay(display.slice(0, -1));

    };

    // GET API
    const fetchHistory = async () => {

        try {

            const response = await axios.get(
                `${API_URL}/history`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setHistory(response.data.reverse());

            localStorage.setItem(
                "calculatorHistory",
                JSON.stringify(response.data)
            );

        } catch (error) {

            console.log(error);

            setError("Unauthorized Access");

        }
    };

    // POST API
    const calculateResult = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await axios.post(
                `${API_URL}/calculate`,
                {
                    expression: display,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setDisplay(
                response.data.result.toString()
            );

            fetchHistory();

        } catch (error) {

            setError("Invalid Expression");

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        const savedHistory =
            localStorage.getItem(
                "calculatorHistory"
            );

        if (savedHistory) {

            setHistory(JSON.parse(savedHistory));

        }

        fetchHistory();

    }, []);

    useEffect(() => {

        const handleKeyDown = (event) => {

            const key = event.key;

            // ENTER
            if (key === "Enter") {

                calculateResult();

                return;
            }

            // BACKSPACE
            if (key === "Backspace") {

                setDisplay(
                    prev => prev.slice(0, -1)
                );

                return;
            }

            // ESCAPE
            if (key === "Escape") {

                setDisplay("");

                return;
            }

            // ALLOWED KEYS
            if (/[0-9+\-*/.%()]/.test(key)) {

                setDisplay(
                    prev => prev + key
                );
            }
        };

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {

            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };

    }, [display]);

    return (
        <div className="container">

            <div className="calculator">

                <input
                    type="text"
                    value={display}
                    readOnly
                    className="display"
                />

                {error && (
                    <p className="error-text">
                        {error}
                    </p>
                )}

                {loading && (
                    <p className="loading-text">
                        Calculating...
                    </p>
                )}

                <div className="buttons">

                    <button onClick={clearDisplay}>
                        C
                    </button>

                    <button onClick={backspace}>
                        ⌫
                    </button>

                    <button
                        onClick={() => handleClick("/")}
                    >
                        /
                    </button>

                    <button
                        onClick={() => handleClick("*")}
                    >
                        ×
                    </button>

                    <button
                        onClick={() => handleClick("7")}
                    >
                        7
                    </button>

                    <button
                        onClick={() => handleClick("8")}
                    >
                        8
                    </button>

                    <button
                        onClick={() => handleClick("9")}
                    >
                        9
                    </button>

                    <button
                        onClick={() => handleClick("-")}
                    >
                        -
                    </button>

                    <button
                        onClick={() => handleClick("4")}
                    >
                        4
                    </button>

                    <button
                        onClick={() => handleClick("5")}
                    >
                        5
                    </button>

                    <button
                        onClick={() => handleClick("6")}
                    >
                        6
                    </button>

                    <button
                        onClick={() => handleClick("+")}
                    >
                        +
                    </button>

                    <button
                        onClick={() => handleClick("1")}
                    >
                        1
                    </button>

                    <button
                        onClick={() => handleClick("2")}
                    >
                        2
                    </button>

                    <button
                        onClick={() => handleClick("3")}
                    >
                        3
                    </button>

                    <button
                        className="equal"
                        onClick={calculateResult}
                    >
                        =
                    </button>

                    <button
                        className="zero"
                        onClick={() => handleClick("0")}
                    >
                        0
                    </button>

                    <button
                        onClick={() => handleClick(".")}
                    >
                        .
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Calculator;