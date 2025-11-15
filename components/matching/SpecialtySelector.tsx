/**
 * 전문 분야 선택 컴포넌트
 */

import React from "react";
import { COACHING_SPECIALTIES } from "@/lib/specialties";
import { Card } from "@/components/ui/Card";

interface SpecialtySelectorProps {
  selectedSpecialties: string[];
  onSpecialtyToggle: (specialtyId: string) => void;
  maxSelections?: number;
}

export const SpecialtySelector: React.FC<SpecialtySelectorProps> = ({
  selectedSpecialties,
  onSpecialtyToggle,
  maxSelections,
}) => {
  const isSelected = (specialtyId: string) =>
    selectedSpecialties.includes(specialtyId);

  const canSelect = (specialtyId: string) => {
    if (isSelected(specialtyId)) return true;
    if (maxSelections && selectedSpecialties.length >= maxSelections) return false;
    return true;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {COACHING_SPECIALTIES.map((specialty) => {
        const selected = isSelected(specialty.id);
        const disabled = !canSelect(specialty.id);

        return (
          <Card
            key={specialty.id}
            hover
            onClick={() => !disabled && onSpecialtyToggle(specialty.id)}
            className={`cursor-pointer transition-all duration-200 ${
              selected
                ? "ring-2 ring-primary-500 bg-primary-50"
                : disabled
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            <div className="text-center">
              <div className="text-4xl mb-2">{specialty.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1">
                {specialty.name}
              </h3>
              <p className="text-xs text-gray-600 line-clamp-2">
                {specialty.description}
              </p>
            </div>
          </Card>
        );
      })}
    </div>
  );
};


