import React from "react";

function Common_btn({title,funct}) {
  return (
    <div>
      <button onClick={funct} className="px-5 py-2 rounded-lg bg-green-600 text-white font-medium">
        {title}
      </button>
    </div>
  );
}

export default Common_btn;
