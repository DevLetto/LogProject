import React from "react";

function Menu() {
  const inputRef = React.useRef<HTMLInputElement>(null);

  function handleClick() {
    inputRef.current?.focus();
  }

  return (
    <div className="w-screen h-screen bg-gray-900">
      <div className="">
        <input type="text" ref={inputRef} />
        <button onClick={handleClick}>Focar no input</button>
      </div>
    </div>
  );
}

export default Menu;
