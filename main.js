"use client";

import { useRef } from "react";

export default function Example() {
  // Create reference
  const inputRef = useRef(null);

  // Focus input
  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div className="p-10">
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter name"
        className="border p-3 rounded-xl"
      />

      <button
        onClick={focusInput}
        className="bg-blue-500 text-white px-5 py-3 rounded-xl ml-4"
      >
        Focus Input
      </button>
    </div>
  );
}


"use client";

import { useEffect, useRef, useState } from "react";

export default function RenderCounter() {
  const [value, setValue] = useState("");

  // Store render count
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div className="p-10">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="border p-3 rounded-xl"
      />

      <h1 className="text-2xl mt-5">
        Renders: {renderCount.current}
      </h1>
    </div>
  );
}
