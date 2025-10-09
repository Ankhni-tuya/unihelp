export default function HeroSection({ view, selectedCategory, selectedMajor, categoryConfig }) {
  const categoryLabel = categoryConfig.find((c) => c.key === selectedCategory)?.label;

  return (
    <div className="text-center mb-12">
      <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
        {view === "categories" && "Discover Your Path"}
        {view === "majors" && "Choose Your Major"}
        {view === "universities" && "Top Universities"}
      </h2>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        {view === "categories" &&
          "Explore academic fields and find the perfect university for your future"}
        {view === "majors" && `Dive into ${categoryLabel || "your field"}`}
        {view === "universities" && `Best institutions for ${selectedMajor}`}
      </p>
    </div>
  );
}
