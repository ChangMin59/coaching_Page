/**
 * 코치 상세 페이지 클라이언트 컴포넌트
 */

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Coach, GuestbookEntry } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Calendar } from "@/components/calendar/Calendar";
import { Guestbook } from "@/components/guestbook/Guestbook";
import { COACHING_SPECIALTIES } from "@/lib/specialties";
import { getCertificationBadgeColor, sortCertifications } from "@/lib/certifications";

interface CoachDetailClientProps {
  coach: Coach;
}

export function CoachDetailClient({ coach }: CoachDetailClientProps) {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [guestbookEntries, setGuestbookEntries] = useState<GuestbookEntry[]>([]);
  const [showBookingConfirm, setShowBookingConfirm] = useState(false);

  // 방명록 초기 데이터
  React.useEffect(() => {
    const exampleEntries: GuestbookEntry[] = [
      {
        id: "entry-1",
        coachId: coach.id,
        authorName: "김코치",
        authorTitle: "라이프 코치",
        content: "연습 세션에서 매우 도움이 되었습니다. 코칭 스타일이 명확하고 효과적이에요!",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        isPublic: true,
      },
      {
        id: "entry-2",
        coachId: coach.id,
        authorName: "박코치",
        authorTitle: "커리어 코치",
        content: "전문성이 뛰어나고 공감 능력이 뛰어난 코치입니다. 추천합니다!",
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        isPublic: true,
      },
    ];
    setGuestbookEntries(exampleEntries);
  }, [coach.id]);

  const handleAddGuestbookEntry = (entry: Omit<GuestbookEntry, "id" | "createdAt">) => {
    const newEntry: GuestbookEntry = {
      ...entry,
      id: `entry-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setGuestbookEntries([newEntry, ...guestbookEntries]);
  };

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      alert("날짜와 시간을 선택해주세요.");
      return;
    }
    setShowBookingConfirm(true);
  };

  const confirmBooking = () => {
    // 예약 완료 처리
    alert(
      `예약이 완료되었습니다!\n날짜: ${selectedDate?.toLocaleDateString("ko-KR")}\n시간: ${selectedTime}`
    );
    setShowBookingConfirm(false);
    setSelectedDate(undefined);
    setSelectedTime(undefined);
  };

  // 예약 가능한 날짜 생성 (오늘부터 30일 후까지)
  const generateAvailableDates = () => {
    const dates: Date[] = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const sortedCerts = sortCertifications(coach.certifications);
  const availabilityColors = {
    available: "success",
    limited: "warning",
    unavailable: "default",
  } as const;

  const availabilityLabels = {
    available: "연습 가능",
    limited: "제한적",
    unavailable: "연습 불가",
  } as const;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => router.back()}
              className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>뒤로</span>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 좌측: 코치 프로필 */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <div className="text-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4">
                  {coach.name.charAt(0)}
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {coach.name}
                </h1>
                <p className="text-gray-600 mb-4">{coach.title}</p>
                <Badge
                  variant={availabilityColors[coach.availability]}
                  size="md"
                  className="mb-4"
                >
                  {availabilityLabels[coach.availability]}
                </Badge>
              </div>

              <div className="space-y-4 border-t border-gray-200 pt-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2">전문 분야</h3>
                  <div className="flex flex-wrap gap-2">
                    {coach.specialties.map((specialtyId) => {
                      const specialty = COACHING_SPECIALTIES.find((s) => s.id === specialtyId);
                      if (!specialty) return null;
                      return (
                        <Badge key={specialtyId} variant="info" size="sm">
                          {specialty.icon} {specialty.name}
                        </Badge>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2">자격증</h3>
                  <div className="flex flex-wrap gap-2">
                    {sortedCerts.map((cert) => (
                      <Badge
                        key={cert}
                        variant={getCertificationBadgeColor(cert)}
                        size="sm"
                      >
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2">경력</h3>
                  <p className="text-gray-900">{coach.experience}년</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 mb-2">코칭 스타일</h3>
                <p className="text-sm text-gray-700 mb-3">{coach.coachingStyle.approach}</p>
                <div className="flex flex-wrap gap-2">
                  {coach.coachingStyle.methods.map((method) => (
                    <Badge key={method} variant="default" size="sm">
                      {method}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 leading-relaxed">{coach.bio}</p>
              </div>
            </Card>
          </div>

          {/* 우측: 예약 및 방명록 */}
          <div className="lg:col-span-2 space-y-8">
            {/* 예약 섹션 */}
            {coach.availability !== "unavailable" && (
              <Card>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">연습 세션 예약</h2>
                <Calendar
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  availableDates={generateAvailableDates()}
                  onDateSelect={setSelectedDate}
                  onTimeSelect={setSelectedTime}
                />
                {selectedDate && selectedTime && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="bg-blue-50 rounded-xl p-4 mb-4">
                      <p className="text-sm text-gray-600 mb-1">선택된 일정</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {selectedDate.toLocaleDateString("ko-KR", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          weekday: "long",
                        })}{" "}
                        {selectedTime}
                      </p>
                    </div>
                    <Button
                      size="lg"
                      onClick={handleBooking}
                      className="w-full"
                    >
                      예약하기
                    </Button>
                  </div>
                )}
              </Card>
            )}

            {/* 방명록 */}
            <Card>
              <Guestbook
                coachId={coach.id}
                entries={guestbookEntries}
                onAddEntry={handleAddGuestbookEntry}
              />
            </Card>
          </div>
        </div>
      </div>

      {/* 예약 확인 모달 */}
      {showBookingConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">예약 확인</h3>
            <div className="space-y-2 mb-6">
              <p className="text-gray-600">
                <span className="font-semibold">코치:</span> {coach.name}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">날짜:</span>{" "}
                {selectedDate?.toLocaleDateString("ko-KR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  weekday: "long",
                })}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">시간:</span> {selectedTime}
              </p>
            </div>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowBookingConfirm(false)}
                className="flex-1"
              >
                취소
              </Button>
              <Button onClick={confirmBooking} className="flex-1">
                확인
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

