/**
 * 전체 코치 목록 페이지
 */

"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Coach } from "@/types";
import { CoachGrid } from "@/components/coach/CoachGrid";
import { SpecialtyCategory } from "@/components/specialty/SpecialtyCategory";
import { filterCoachesBySpecialty } from "@/lib/ai-match";
import coachesData from "@/data/coaches.json";

export default function CoachesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | undefined>(
    searchParams.get("specialty") || undefined
  );
  const [filteredCoaches, setFilteredCoaches] = useState<Coach[]>([]);

  const coaches = coachesData as Coach[];

  useEffect(() => {
    if (selectedSpecialty) {
      const filtered = filterCoachesBySpecialty(coaches, selectedSpecialty);
      setFilteredCoaches(filtered);
      router.replace(`/coaches?specialty=${selectedSpecialty}`, { scroll: false });
    } else {
      setFilteredCoaches(coaches);
      router.replace("/coaches", { scroll: false });
    }
  }, [selectedSpecialty, coaches, router]);

  const handleSpecialtySelect = (specialtyId: string | undefined) => {
    setSelectedSpecialty(specialtyId);
  };

  const handleCoachSelect = (coach: Coach) => {
    router.push(`/coach/${coach.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => router.push("/")}
              className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>홈</span>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">코치 찾기</span>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 전문 분야 필터 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">전문 분야</h2>
          <SpecialtyCategory
            selectedSpecialty={selectedSpecialty}
            onSpecialtySelect={handleSpecialtySelect}
          />
        </div>

        {/* 코치 목록 */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              {selectedSpecialty
                ? `${filteredCoaches.length}명`
                : `전체 ${filteredCoaches.length}명`}
            </h2>
          </div>

          {filteredCoaches.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
              <p className="text-gray-500">해당 분야의 코치가 없습니다.</p>
            </div>
          ) : (
            <CoachGrid
              coaches={filteredCoaches}
              onCoachSelect={handleCoachSelect}
            />
          )}
        </div>
      </div>
    </div>
  );
}
