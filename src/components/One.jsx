import React from "react";
import Two from "./Two";

function One({ data }) {
  return (
    <div>
      <Two data={data} />
    </div>
  );
}

export default One;
