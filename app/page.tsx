/**
 * 메인 페이지
 */

"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { COACHING_SPECIALTIES } from "@/lib/specialties";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">
                코칭 연습
              </span>
            </Link>
            <nav className="flex items-center space-x-8">
              <Link
                href="/coaches"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                코치 찾기
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            코칭 연습 파트너를 찾아보세요
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            전문 분야별로 코치를 찾고 연습 세션을 예약하세요
          </p>
          <Link href="/coaches">
            <Button size="lg">코치 둘러보기</Button>
          </Link>
        </div>

        {/* 전문 분야 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">전문 분야</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {COACHING_SPECIALTIES.map((specialty) => (
              <Link
                key={specialty.id}
                href={`/coaches?specialty=${specialty.id}`}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                  {specialty.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {specialty.name}
                </h3>
                <p className="text-sm text-gray-600">{specialty.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-500">
            © 2024 코칭 연습. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}


