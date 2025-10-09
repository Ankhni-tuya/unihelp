"use client";

import { useState } from "react";

const SAT_RANGES = ["1200–1300", "1300–1400", "1400–1500", "1500–1600"];
const TUITION_RANGES = [
  "0–10000",
  "10000–20000",
  "20000–30000",
  "30000–50000",
  "50000+",
];

export default function HeaderNav({
  onHomeClick,
  onMajorSelect,
  onShowAllUniversities,
  majorsByCategory,
  universities,
  onSatRangeSelect,
  onTuitionRangeSelect,
  onRecommendSatRangeChange,
  onRecommendTuitionRangeChange,
  onShowRecommendations,
}) {
  const [satOpen, setSatOpen] = useState(false);
  const [tuitionOpen, setTuitionOpen] = useState(false);
  const [recommendOpen, setRecommendOpen] = useState(false);

  const toggleDropdown = (setter) => {
    setSatOpen(false);
    setTuitionOpen(false);
    setRecommendOpen(false);
    setter((prev) => !prev);
  };

  const allMajors = Object.values(majorsByCategory).flat();

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
            U
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            UniHelp
          </h1>
        </div>

        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600 relative">
          <button onClick={onHomeClick} className="hover:text-blue-600 transition">
            Home
          </button>

          <div className="group relative">
            <button className="hover:text-blue-600 transition flex items-center space-x-1">
              <span>Majors</span>
              <span className="text-xs">▼</span>
            </button>
            <div className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-lg py-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition">
              {allMajors.map((major) => (
                <button
                  key={major}
                  onClick={() => onMajorSelect(major)}
                  className="block w-full text-left px-4 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm"
                >
                  {major}
                </button>
              ))}
            </div>
          </div>

          <div className="group relative">
            <button
              onClick={onShowAllUniversities}
              className="hover:text-blue-600 transition flex items-center space-x-1"
            >
              <span>Universities</span>
              <span className="text-xs">▼</span>
            </button>
            <div className="absolute left-0 mt-2 w-64 max-h-64 overflow-y-auto bg-white shadow-lg rounded-lg py-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition">
              {universities.map((u) => (
                <div
                  key={u.name}
                  className="px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-600 cursor-pointer flex items-center space-x-2"
                >
                  <img src={u.logo} alt={u.name} className="w-5 h-5 object-contain" />
                  <span>{u.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => toggleDropdown(setSatOpen)}
              className="hover:text-blue-600 transition flex items-center space-x-1"
            >
              <span>SAT</span>
              <span className="text-xs">▼</span>
            </button>

            {satOpen && (
              <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-lg py-2">
                {SAT_RANGES.map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      onSatRangeSelect(range);
                      setSatOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm"
                  >
                    {range}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => toggleDropdown(setTuitionOpen)}
              className="hover:text-blue-600 transition flex items-center space-x-1"
            >
              <span>Tuition</span>
              <span className="text-xs">▼</span>
            </button>

            {tuitionOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2">
                {TUITION_RANGES.map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      onTuitionRangeSelect(range);
                      setTuitionOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm"
                  >
                    {`$${range.replace("–", " - $")}`}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => toggleDropdown(setRecommendOpen)}
              className="hover:text-blue-600 transition flex items-center space-x-1"
            >
              <span>Recommend</span>
              <span className="text-xs">▼</span>
            </button>

            {recommendOpen && (
              <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg p-4 space-y-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">SAT Range</p>
                  <select
                    className="w-full border rounded px-2 py-1 text-sm"
                    onChange={(e) => onRecommendSatRangeChange(e.target.value)}
                    defaultValue=""
                  >
                    <option value="">Select</option>
                    {SAT_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Tuition Range</p>
                  <select
                    className="w-full border rounded px-2 py-1 text-sm"
                    onChange={(e) => onRecommendTuitionRangeChange(e.target.value)}
                    defaultValue=""
                  >
                    <option value="">Select</option>
                    {TUITION_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {`$${range.replace("–", " - $")}`}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => {
                    onShowRecommendations();
                    setRecommendOpen(false);
                  }}
                  className="w-full bg-blue-600 text-white text-sm py-1 rounded hover:bg-blue-700 transition"
                >
                  Show Recommendations
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
