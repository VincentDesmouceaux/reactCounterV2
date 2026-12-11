import "./App.css";
import { useState } from "react";

function App() {
  const [counters, setCounters] = useState([0, 4]);

  const handleClick = (index, action) => {
    setCounters((previousCounters) =>
      previousCounters.map((counter, currentIndex) => {
        if (currentIndex !== index) {
          return counter;
        }

        switch (action) {
          case "minus":
            return Math.max(0, counter - 1);

          case "plus":
            return Math.min(10, counter + 1);

          case "reset":
            return 0;

          default:
            return counter;
        }
      })
    );
  };

  const addCounter = () => {
    setCounters((previousCounters) => [
      ...previousCounters,
      0,
    ]);
  };

  return (
    <div>
      <header className="container">
        <i className="fa-solid fa-hourglass-start"></i>
        <span>React Counter V2</span>
      </header>

      <button className="add" onClick={addCounter}>
        Add Counter
      </button>

      {counters.map((counter, index) => (
        <div className="container" key={index}>
          <div className="buttons-container">
            {counter > 0 && (
              <button onClick={() => handleClick(index, "minus")}>
                -
              </button>
            )}

            <span>{counter}</span>

            {counter < 10 && (
              <button onClick={() => handleClick(index, "plus")}>
                +
              </button>
            )}
          </div>

          <div className="center">
            <button
              className="reset"
              onClick={() => handleClick(index, "reset")}
            >
              Reset
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
