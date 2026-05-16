import { useState, useEffect } from "react";

function Calculator() {

    const [display, setDisplay] = useState("");
    const [history, setHistory] = useState([]);

    const handleClick = (value) => {
        setDisplay(display + value);
    };

    const clearDisplay = () => {
        setDisplay("");
    };

    const backspace = () => {
        setDisplay(display.slice(0, -1));
    };

    // GET API
    const fetchHistory = async () => {

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/history"
            );

            const data = await response.json();

            setHistory(data.reverse());

            // Save in localStorage
            localStorage.setItem(
                "calculatorHistory",
                JSON.stringify(data)
            );

        } catch (error) {

            console.log(error);

        }
    };

    // POST API
    const calculateResult = async () => {

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/calculate",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify({
                        expression: display,
                    }),
                }
            );

            const data = await response.json();

            if (data.result !== undefined) {

                setDisplay(data.result.toString());

                fetchHistory();

            } else {

                setDisplay("Error");

            }

        } catch (error) {

            setDisplay("Server Error");

        }
    };

    // Load history
    useEffect(() => {

        const savedHistory =
            localStorage.getItem("calculatorHistory");

        if (savedHistory) {

            setHistory(JSON.parse(savedHistory));

        }

        fetchHistory();

    }, []);

    return (
        <div className="container">

            <div className="calculator">

                <input
                    type="text"
                    value={display}
                    readOnly
                    className="display"
                />

                <div className="buttons">

                    <button onClick={clearDisplay}>C</button>

                    <button onClick={backspace}>⌫</button>

                    <button onClick={() => handleClick("/")}>/</button>

                    <button onClick={() => handleClick("*")}>×</button>

                    <button onClick={() => handleClick("sqrt(")}>
                        √
                    </button>

                    <button onClick={() => handleClick("%")}>
                        %
                    </button>

                    <button onClick={() => handleClick("7")}>7</button>

                    <button onClick={() => handleClick("8")}>8</button>

                    <button onClick={() => handleClick("9")}>9</button>

                    <button onClick={() => handleClick("-")}>-</button>

                    <button onClick={() => handleClick("4")}>4</button>

                    <button onClick={() => handleClick("5")}>5</button>

                    <button onClick={() => handleClick("6")}>6</button>

                    <button onClick={() => handleClick("+")}>+</button>

                    <button onClick={() => handleClick("1")}>1</button>

                    <button onClick={() => handleClick("2")}>2</button>

                    <button onClick={() => handleClick("3")}>3</button>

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

                    <button onClick={() => handleClick(".")}>
                        .
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Calculator;