/**
 * 전체 코치 목록 페이지
 */

"use client";

import React, { Suspense } from "react";
import { CoachesContent } from "./CoachesContent";

export default function CoachesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    }>
      <CoachesContent />
    </Suspense>
  );
}
