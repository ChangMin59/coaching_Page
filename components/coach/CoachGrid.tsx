/**
 * 코치 그리드 컴포넌트
 */

import React from "react";
import { Coach } from "@/types";
import { CoachCard } from "./CoachCard";

interface CoachGridProps {
  coaches: Coach[];
  onCoachSelect?: (coach: Coach) => void;
}

export const CoachGrid: React.FC<CoachGridProps> = ({
  coaches,
  onCoachSelect,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {coaches.map((coach) => (
        <CoachCard
          key={coach.id}
          coach={coach}
          onSelect={onCoachSelect}
        />
      ))}
    </div>
  );
};
