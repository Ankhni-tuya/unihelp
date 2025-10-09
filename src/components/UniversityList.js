"use client";

export default function UniversityList({ universities, selectedMajor, onBack }) {
  return (
    <div className="animate-fadeIn">
      <button
        onClick={onBack}
        className="mb-8 inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition group"
      >
        <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
        <span>Back to Majors</span>
      </button>
      {universities.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-gray-700 mb-2">No Results Found</h3>
          <p className="text-gray-500">
            We don't have data for {selectedMajor || "this major"} yet. Check back soon!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {universities.map((u, idx) => (
            <div
              key={u.name}
              className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center p-8 space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex-shrink-0 relative">
                  <div className="absolute -inset-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
                  <div className="relative bg-white p-4 rounded-2xl shadow-sm">
                    <img src={u.logo} alt={u.name} className="w-20 h-20 object-contain" />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-full">
                          {u.rank}
                        </span>
                        <h4 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                          {u.name}
                        </h4>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2">
                        <span className="flex items-center">
                          <span className="mr-1">🌍</span> {u.country}
                        </span>
                        <span className="flex items-center">
                          <span className="mr-1">📅</span> Est. {u.founded}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                      <p className="text-xs text-green-600 font-medium mb-1">Acceptance Rate</p>
                      <p className="text-lg font-bold text-green-700">{u.acceptanceRate}</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                      <p className="text-xs text-purple-600 font-medium mb-1">Annual Tuition</p>
                      <p className="text-lg font-bold text-purple-700">{u.tuition}</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                      <p className="text-xs text-orange-600 font-medium mb-1">SAT Range</p>
                      <p className="text-lg font-bold text-orange-700">{u.satRange}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Academic Strengths:</p>
                    <div className="flex flex-wrap gap-2">
                      {u.notable_subject_strengths.map((strength) => (
                        <span
                          key={strength}
                          className="px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-xs font-medium rounded-full border border-blue-200"
                        >
                          {strength}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
