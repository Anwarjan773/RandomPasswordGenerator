import React, { useCallback, useEffect, useState, useRef } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copyStatus, setCopyStatus] = useState("Copy");

  const inputRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++) {
      // Fixed: Removed the +1 to stay within array bounds (0 to length-1)
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
    setCopyStatus("Copy"); // Reset button text when new password generates
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    inputRef.current?.select();
    inputRef.current?.setSelectionRange(0, 99); // For mobile devices
    window.navigator.clipboard.writeText(password);
    setCopyStatus("Copied!");
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, charAllowed, numberAllowed, passwordGenerator]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-lg bg-gray-800 border border-gray-700 shadow-2xl rounded-2xl p-6 md:p-8 space-y-6">
        <h1 className="text-3xl font-bold text-center text-white mb-2">
          Password Generator
        </h1>

        {/* Output Section */}
        <div className="flex items-center space-x-2 bg-gray-900 rounded-xl p-1 overflow-hidden border border-gray-600 focus-within:border-blue-500 transition-all">
          <input
            type="text"
            value={password}
            className="w-full bg-transparent outline-none py-2 px-4 text-blue-400 font-mono text-lg"
            placeholder="Password"
            readOnly
            ref={inputRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer shrink-0 ${
              copyStatus === "Copied!"
                ? "bg-green-600 text-white"
                : "bg-blue-600 hover:bg-blue-500 text-white"
            }`}
          >
            {copyStatus}
          </button>
        </div>

        {/* Settings Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          {/* Range Slider */}
          <div className="flex flex-col space-y-2">
            <div className="flex justify-between">
              <label className="text-gray-300 font-medium">Length</label>
              <span className="text-blue-400 font-bold">{length}</span>
            </div>
            <input
              type="range"
              min={6}
              max={50}
              value={length}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col space-y-3">
            <label className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
              />
              <span className="text-gray-300 group-hover:text-white transition-colors">
                Include Numbers
              </span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
              />
              <span className="text-gray-300 group-hover:text-white transition-colors">
                Include Symbols
              </span>
            </label>
          </div>
        </div>

        {/* Refresh Button */}
        <button
          onClick={passwordGenerator}
          className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-xl font-semibold transition-all border border-gray-600 cursor-pointer"
        >
          Generate New
        </button>
      </div>
    </div>
  );
}

export default App;
