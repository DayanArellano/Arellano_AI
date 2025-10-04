import { SunIcon, MoonIcon } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [theme, setTheme] = useState("light");

  const handleInputChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(text);
    setText("");
  };

  const handleThemeChange = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div
      className={`h-screen w-full flex flex-col justify-center items-center ${
        theme === "light" ? "bg-white" : "bg-slate-950"
      }`}
    >
      <div
        className={`p-10 rounded-md shadow-lg flex flex-col gap-4 ${
          theme === "light" ? "bg-zinc-200" : "bg-zinc-700"
        }`}
      >

        <input
          value={text}
          onChange={handleInputChange}
          type="text"
          className="border border-black rounded-md p-2"
        />

        <button
          onClick={handleSubmit}
          className="bg-zinc-500 text-white p-2 rounded-md"
        >
          Submit
        </button>

        <p className={theme === "light" ? "text-black" : "text-white"}>
          {text}
        </p>

        <button
          onClick={handleThemeChange}
          className="p-2 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center"
        >
          {theme === "light" ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </div>
  );
}