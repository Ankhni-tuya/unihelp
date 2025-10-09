"use client";

export default function CategoryGrid({ categories, onSelectCategory }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((cat) => (
        <button
          key={cat.key}
          onClick={() => onSelectCategory(cat.key)}
          className="group relative bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
          ></div>
          <div className="relative">
            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
              {cat.emoji}
            </div>
            <h3 className="font-bold text-gray-800 text-lg">{cat.label}</h3>
            <div
              className={`mt-2 h-1 w-0 group-hover:w-full bg-gradient-to-r ${cat.gradient} transition-all duration-300 rounded-full`}
            ></div>
          </div>
        </button>
      ))}
    </div>
  );
}
