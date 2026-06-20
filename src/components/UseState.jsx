import { useState } from "react";
function UseState() {
    const [count, setCount] = useState(0);
    const [darkTheme, setDarkTheme] = useState(false);
    return(
        <div className={darkTheme ? "container dark" : "container light"}>
            <h1>Counter App</h1>
            <h2>Count: {count}</h2>
            <div className="buttons">
                <button className="increment-btn" onClick={() => setCount(count + 1)}>
                    Increment
                </button>
                <button className="decrement-btn" onClick={() => setCount(count - 1)}>
                    Decrement
                </button>
                <button className="reset-btn" onClick={() => setCount(0)}>
                    Reset
                </button>
            </div>
            <button className="theme-btn" onClick={() => setDarkTheme(! darkTheme)}>
                change Theme
            </button>
        </div>
    );
}
export default UseState;