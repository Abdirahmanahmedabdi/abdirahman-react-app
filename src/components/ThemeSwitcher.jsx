import { useState } from "react"; 

function ThemeSwitcher(props) {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        background: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#000",
        padding: "20px",
      }}
    >
      <p>Theme Example</p>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
    </div>
  );
}

export default ThemeSwitcher;
