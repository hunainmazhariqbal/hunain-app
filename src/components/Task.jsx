import React, { useState } from "react";
import { Switch } from "@mui/material";

function Task() {

    const [isDark, setIsDark] = useState(false);
    const [color, setColor] = useState("white");

    const colors = ["red", "blue", "green", "yellow", "pink"];

    function changeColor() {
        const randomIndex = Math.floor(Math.random() * colors.length);
        setColor(colors[randomIndex]);
    }

    return (
        <div className="App"
            style={{
                backgroundColor: isDark ? "black" : color,
                color: isDark ? "white" : "black",
                height: "100vh",
                padding: "20px"
            }}
        >

            <Switch
                checked={isDark}
                onChange={(e) => setIsDark(e.target.checked)}
            />

            <h2>
                {isDark ? "Dark Mode" : "Light Mode"}
            </h2>

            <button onClick={changeColor}>
                Change Background Color
            </button>

        </div>
    );
}

export default Task;