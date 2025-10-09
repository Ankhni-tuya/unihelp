"use client";

import { useMemo, useState } from "react";

import HeaderNav from "@/components/HeaderNav";
import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import MajorsGrid from "@/components/MajorsGrid";
import UniversityList from "@/components/UniversityList";
import { majorsByCategory, categoryConfig } from "@/data/categories";
import { universities as allUniversities } from "@/data/universities";
import {
  parseRange,
  parseTuition,
  parseTuitionRangeFilter,
  rangesOverlap,
} from "@/utils/filters";

export default function UniversityFinder() {
  const [view, setView] = useState("categories");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMajor, setSelectedMajor] = useState("");
  const [selectedSatRange, setSelectedSatRange] = useState("");
  const [selectedTuitionRange, setSelectedTuitionRange] = useState("");
  const [recommendSatRange, setRecommendSatRange] = useState("");
  const [recommendTuitionRange, setRecommendTuitionRange] = useState("");

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setView("majors");
  };

  const handleMajorClick = (major) => {
    setSelectedMajor(major);
    setView("universities");
  };

  const handleHomeClick = () => {
    setView("categories");
    setSelectedCategory("");
    setSelectedMajor("");
  };

  const handleShowAllUniversities = () => {
    setSelectedMajor("");
    setView("universities");
  };

  const handleSatRangeSelect = (range) => {
    setSelectedSatRange(range);
    setView("universities");
  };

  const handleTuitionRangeSelect = (range) => {
    setSelectedTuitionRange(range);
    setView("universities");
  };

  const handleShowRecommendations = () => {
    setView("universities");
  };

  const filteredUniversities = useMemo(() => {
    return allUniversities.filter((uni) => {
      const matchesMajor = selectedMajor
        ? uni.notable_subject_strengths.some((subject) =>
            subject.toLowerCase().includes(selectedMajor.toLowerCase())
          )
        : true;

      if (!matchesMajor) {
        return false;
      }

      const satRangeFilter = selectedSatRange || recommendSatRange;
      const tuitionRangeFilter = selectedTuitionRange || recommendTuitionRange;

      if (satRangeFilter && uni.satRange) {
        const filterSat = parseRange(satRangeFilter);
        const uniSat = parseRange(uni.satRange);
        if (!rangesOverlap(uniSat, filterSat)) {
          return false;
        }
      }

      if (tuitionRangeFilter && uni.tuition) {
        const filterTuition = parseTuitionRangeFilter(tuitionRangeFilter);
        const uniTuition = parseTuition(uni.tuition);
        if (uniTuition && !rangesOverlap(uniTuition, filterTuition)) {
          return false;
        }
      }

      return true;
    });
  }, [
    selectedMajor,
    selectedSatRange,
    recommendSatRange,
    selectedTuitionRange,
    recommendTuitionRange,
  ]);

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen flex flex-col">
      <HeaderNav
        onHomeClick={handleHomeClick}
        onMajorSelect={handleMajorClick}
        onShowAllUniversities={handleShowAllUniversities}
        majorsByCategory={majorsByCategory}
        universities={allUniversities}
        onSatRangeSelect={handleSatRangeSelect}
        onTuitionRangeSelect={handleTuitionRangeSelect}
        onRecommendSatRangeChange={setRecommendSatRange}
        onRecommendTuitionRangeChange={setRecommendTuitionRange}
        onShowRecommendations={handleShowRecommendations}
      />

      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12">
        <HeroSection
          view={view}
          selectedCategory={selectedCategory}
          selectedMajor={selectedMajor}
          categoryConfig={categoryConfig}
        />

        {view === "categories" && (
          <CategoryGrid
            categories={categoryConfig}
            onSelectCategory={handleCategoryClick}
          />
        )}

        {view === "majors" && (
          <MajorsGrid
            majorsByCategory={majorsByCategory}
            selectedCategory={selectedCategory}
            onBack={() => setView("categories")}
            onSelectMajor={handleMajorClick}
          />
        )}

        {view === "universities" && (
          <UniversityList
            universities={filteredUniversities}
            selectedMajor={selectedMajor}
            onBack={() => setView("majors")}
          />
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-3">
              © {new Date().getFullYear()} UniHelp. Helping students worldwide..
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <a
                href="#"
                className="text-gray-500 hover:text-blue-600 transition"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-blue-600 transition"
              >
                Contact
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-blue-600 transition"
              >
                Privacy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
