/**
 * 매칭 결과 카드 컴포넌트
 * AI 매칭 결과를 상세히 표시
 */

import React from "react";
import { MatchResult, Coach } from "@/types";
import { CoachCard } from "@/components/coach/CoachCard";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { COACHING_SPECIALTIES } from "@/lib/specialties";

interface MatchResultCardProps {
  matchResult: MatchResult;
  rank?: number;
  onSelect?: (coach: Coach) => void;
}

export const MatchResultCard: React.FC<MatchResultCardProps> = ({
  matchResult,
  rank,
  onSelect,
}) => {
  return (
    <div className="space-y-4">
      {rank && (
        <div className="flex items-center space-x-2">
          <Badge variant="info" size="md">
            {rank}위 추천
          </Badge>
          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-500"
              style={{ width: `${matchResult.matchScore}%` }}
            />
          </div>
          <span className="text-sm font-semibold text-gray-700">
            {matchResult.matchScore}% 매칭
          </span>
        </div>
      )}

      <CoachCard
        coach={matchResult.coach}
        matchScore={matchResult.matchScore}
        onSelect={onSelect}
      />

      <Card>
        <h4 className="font-semibold text-gray-900 mb-3">매칭 이유</h4>
        <ul className="space-y-2">
          {matchResult.reasons.map((reason, index) => (
            <li key={index} className="flex items-start">
              <span className="text-primary-500 mr-2">✓</span>
              <span className="text-gray-700">{reason}</span>
            </li>
          ))}
        </ul>
      </Card>

      {matchResult.specialtyAlignment.length > 0 && (
        <Card>
          <h4 className="font-semibold text-gray-900 mb-3">전문 분야 정렬도</h4>
          <div className="space-y-2">
            {matchResult.specialtyAlignment.slice(0, 5).map((alignment) => {
              const specialty = COACHING_SPECIALTIES.find(
                (s) => s.id === alignment.specialty
              );
              if (!specialty) return null;
              return (
                <div key={alignment.specialty} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span>{specialty.icon}</span>
                    <span className="text-sm text-gray-700">{specialty.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-500 transition-all duration-500"
                        style={{ width: `${alignment.score * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-600 w-10 text-right">
                      {Math.round(alignment.score * 100)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
};
