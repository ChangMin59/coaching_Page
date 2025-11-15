/**
 * 한국 코치 코칭 연습 매칭 플랫폼 타입 정의
 */

// 코칭 전문 분야
export type CoachingSpecialty = {
  id: string;
  name: string;
  description: string;
  icon?: string;
};

// 자격증 타입
export type CertificationType = 
  // 한국 자격증 (우선순위: KCA > KSC > KPC)
  | "KCA" 
  | "KSC" 
  | "KPC"
  // ICF 자격증 (우선순위: MCC > PCC > ACC)
  | "ICF MCC"
  | "ICF PCC"
  | "ICF ACC"
  | "기타";

// 코치 프로필
export interface Coach {
  id: string;
  name: string;
  title: string;
  bio: string;
  profileImage?: string;
  specialties: string[]; // CoachingSpecialty ID 배열
  experience: number; // 경력 (년)
  certifications: CertificationType[]; // 자격증 (우선순위 반영)
  languages: string[];
  availability: "available" | "limited" | "unavailable";
  coachingStyle: {
    approach: string; // 코칭 접근 방식
    methods: string[]; // 사용하는 방법론
  };
  matchScore?: number; // AI 매칭 점수 (0-100)
  guestbookCount?: number; // 방명록 수
}

// 방명록 항목
export interface GuestbookEntry {
  id: string;
  coachId: string;
  authorName: string;
  authorTitle?: string; // 작성자 직함/소개
  content: string;
  createdAt: string;
  isPublic: boolean;
}

// 사용자 프로필
export interface User {
  id: string;
  name: string;
  email: string;
  profileImage?: string;
  title?: string; // 코치 직함
  specialties: string[]; // 전문 분야
  certifications: CertificationType[];
  coachingHistory?: string[]; // 이전 코칭 세션 ID
}

// 코칭 세션 (연습 세션)
export interface CoachingSession {
  id: string;
  coachId: string; // 코치 (연습 받는 사람)
  partnerId: string; // 파트너 코치 (연습 상대)
  date: string;
  duration: number; // 분 단위
  status: "scheduled" | "completed" | "cancelled";
  notes?: string;
  specialty?: string; // 연습한 전문 분야
}

// AI 매칭 결과
export interface MatchResult {
  coach: Coach;
  matchScore: number; // 0-100
  reasons: string[]; // 매칭 이유
  specialtyAlignment: {
    specialty: string;
    score: number;
  }[];
}

// 코칭 연습 파트너 추천 요청
export interface CoachingRequest {
  userId?: string;
  preferredSpecialties: string[]; // 선호하는 전문 분야
  experience?: "beginner" | "intermediate" | "advanced";
  sessionType?: "individual" | "group" | "both";
}
