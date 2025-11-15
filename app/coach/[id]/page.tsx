/**
 * 코치 상세 페이지
 * 코치 정보, 예약 캘린더, 방명록 표시
 */

import React from "react";
import { Coach } from "@/types";
import coachesData from "@/data/coaches.json";
import { CoachDetailClient } from "./CoachDetailClient";

// 정적 경로 생성 (GitHub Pages용)
export function generateStaticParams() {
  const coaches = coachesData as Coach[];
  return coaches.map((coach) => ({
    id: coach.id,
  }));
}

interface PageProps {
  params: {
    id: string;
  };
}

export default function CoachDetailPage({ params }: PageProps) {
  const coaches = coachesData as Coach[];
  const coach = coaches.find((c) => c.id === params.id);

  if (!coach) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">코치를 찾을 수 없습니다.</p>
        </div>
      </div>
    );
  }

  return <CoachDetailClient coach={coach} />;
}
