/**
 * 코치 카드 컴포넌트
 */

import React from "react";
import { Coach } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { COACHING_SPECIALTIES } from "@/lib/specialties";
import { getCertificationBadgeColor, getHighestCertification } from "@/lib/certifications";

interface CoachCardProps {
  coach: Coach;
  matchScore?: number;
  onSelect?: (coach: Coach) => void;
}

export const CoachCard: React.FC<CoachCardProps> = ({
  coach,
  matchScore,
  onSelect,
}) => {
  const availabilityColors = {
    available: "success",
    limited: "warning",
    unavailable: "default",
  } as const;

  const availabilityLabels = {
    available: "예약 가능",
    limited: "제한적",
    unavailable: "예약 불가",
  } as const;

  const highestCert = getHighestCertification(coach.certifications);

  return (
    <Card hover className="h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center text-lg font-bold text-white flex-shrink-0">
            {coach.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {coach.name}
            </h3>
            <p className="text-sm text-gray-600">{coach.title}</p>
          </div>
        </div>
        <Badge
          variant={availabilityColors[coach.availability]}
          size="sm"
        >
          {availabilityLabels[coach.availability]}
        </Badge>
      </div>

      <p className="text-gray-700 mb-4 line-clamp-2 text-sm">{coach.bio}</p>

      {/* 전문 분야 */}
      <div className="flex flex-wrap gap-2 mb-4">
        {coach.specialties.slice(0, 2).map((specialtyId) => {
          const specialty = COACHING_SPECIALTIES.find((s) => s.id === specialtyId);
          if (!specialty) return null;
          return (
            <Badge key={specialtyId} variant="info" size="sm">
              {specialty.name}
            </Badge>
          );
        })}
        {coach.specialties.length > 2 && (
          <Badge variant="default" size="sm">
            +{coach.specialties.length - 2}
          </Badge>
        )}
      </div>

      {/* 자격증 및 경력 */}
      <div className="flex items-center justify-between mb-4 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-3 text-sm text-gray-600">
          {highestCert && (
            <Badge
              variant={getCertificationBadgeColor(highestCert)}
              size="sm"
            >
              {highestCert}
            </Badge>
          )}
          <span>{coach.experience}년</span>
          {coach.guestbookCount !== undefined && (
            <>
              <span>·</span>
              <span>방명록 {coach.guestbookCount}</span>
            </>
          )}
        </div>
      </div>

      <Button
        size="sm"
        onClick={() => onSelect?.(coach)}
        disabled={coach.availability === "unavailable"}
        className="w-full"
      >
        상세보기
      </Button>
    </Card>
  );
};
