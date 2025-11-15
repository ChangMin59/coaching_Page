/**
 * 캘린더 컴포넌트
 * 날짜 및 시간 선택 기능
 */

import React, { useState } from "react";

interface CalendarProps {
  selectedDate?: Date;
  selectedTime?: string;
  availableDates?: Date[];
  availableTimes?: string[];
  onDateSelect: (date: Date) => void;
  onTimeSelect: (time: string) => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  selectedDate,
  selectedTime,
  availableDates,
  availableTimes = [
    "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
  ],
  onDateSelect,
  onTimeSelect,
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const today = new Date();
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const isDateAvailable = (date: Date) => {
    if (!availableDates) return true;
    return availableDates.some(
      (availDate) =>
        availDate.getDate() === date.getDate() &&
        availDate.getMonth() === date.getMonth() &&
        availDate.getFullYear() === date.getFullYear()
    );
  };

  const isDatePast = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleDateClick = (day: number) => {
    const date = new Date(year, month, day);
    if (!isDatePast(date) && isDateAvailable(date)) {
      onDateSelect(date);
    }
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const monthNames = [
    "1월", "2월", "3월", "4월", "5월", "6월",
    "7월", "8월", "9월", "10월", "11월", "12월"
  ];

  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

  const renderCalendarDays = () => {
    const days = [];
    
    // 빈 칸 (이전 달)
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-12"></div>
      );
    }

    // 이번 달 날짜
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isPast = isDatePast(date);
      const isAvailable = isDateAvailable(date);
      const isSelected =
        selectedDate &&
        selectedDate.getDate() === day &&
        selectedDate.getMonth() === month &&
        selectedDate.getFullYear() === year;
      const isToday =
        today.getDate() === day &&
        today.getMonth() === month &&
        today.getFullYear() === year;

      days.push(
        <button
          key={day}
          onClick={() => handleDateClick(day)}
          disabled={isPast || !isAvailable}
          className={`
            h-12 rounded-lg transition-all duration-200
            ${isSelected
              ? "bg-primary-600 text-white font-semibold"
              : isToday
              ? "bg-primary-50 text-primary-600 font-medium border-2 border-primary-200"
              : isPast || !isAvailable
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-700 hover:bg-gray-100"}
          `}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  return (
    <div className="space-y-6">
      {/* 캘린더 */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h3 className="text-xl font-bold text-gray-900">
            {year}년 {monthNames[month]}
          </h3>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {dayNames.map((day) => (
            <div
              key={day}
              className="text-center text-sm font-semibold text-gray-500 py-2"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {renderCalendarDays()}
        </div>
      </div>

      {/* 시간 선택 */}
      {selectedDate && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            시간 선택
          </h3>
          <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
            {availableTimes.map((time) => {
              const isSelected = selectedTime === time;
              return (
                <button
                  key={time}
                  onClick={() => onTimeSelect(time)}
                  className={`
                    py-3 px-4 rounded-xl font-medium transition-all duration-200
                    ${isSelected
                      ? "bg-primary-600 text-white shadow-md"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"}
                  `}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};


