import React, { useState } from "react";
import ChildOne from "./ChildOne";

function Three() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        onChange={(e) => setText(e.target.value)} />

      <ChildOne data={text} />
    </div>
  );
}

export default Three;
