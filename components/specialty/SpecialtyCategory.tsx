/**
 * 전문 분야 카테고리 컴포넌트
 */

import React from "react";
import { COACHING_SPECIALTIES } from "@/lib/specialties";

interface SpecialtyCategoryProps {
  selectedSpecialty?: string;
  onSpecialtySelect: (specialtyId: string | undefined) => void;
}

export const SpecialtyCategory: React.FC<SpecialtyCategoryProps> = ({
  selectedSpecialty,
  onSpecialtySelect,
}) => {
  return (
    <div className="flex flex-wrap gap-3">
      {/* 전체 보기 */}
      <button
        onClick={() => onSpecialtySelect(undefined)}
        className={`
          px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
          ${!selectedSpecialty
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"}
        `}
      >
        전체
      </button>

      {/* 전문 분야들 */}
      {COACHING_SPECIALTIES.map((specialty) => {
        const isSelected = selectedSpecialty === specialty.id;

        return (
          <button
            key={specialty.id}
            onClick={() => onSpecialtySelect(specialty.id)}
            className={`
              px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 flex items-center space-x-2
              ${isSelected
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"}
            `}
          >
            <span>{specialty.icon}</span>
            <span>{specialty.name}</span>
          </button>
        );
      })}
    </div>
  );
};
