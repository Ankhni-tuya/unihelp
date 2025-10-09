"use client";

export default function MajorsGrid({ majorsByCategory, selectedCategory, onBack, onSelectMajor }) {
  const majors = selectedCategory
    ? majorsByCategory[selectedCategory] || []
    : Object.values(majorsByCategory).flat();

  return (
    <div className="animate-fadeIn">
      <button
        onClick={onBack}
        className="mb-8 inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition group"
      >
        <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
        <span>Back to Categories</span>
      </button>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {majors.map((major, idx) => (
          <button
            key={major}
            onClick={() => onSelectMajor(major)}
            className="group relative bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-left overflow-hidden"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-300"></div>
            <div className="relative">
              <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                {major}
              </h4>
              <div className="mt-3 flex items-center text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                <span>Explore</span>
                <span className="ml-1 transform group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
