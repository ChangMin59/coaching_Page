/**
 * AI 기반 코치 매칭 알고리즘
 * 전문 분야 기반으로 최적의 코칭 연습 파트너를 추천
 */

import { Coach, CoachingRequest, MatchResult } from "@/types";
import { getCertificationScore } from "./certifications";
import { COACHING_SPECIALTIES } from "./specialties";

/**
 * 전문 분야 정렬 점수 계산
 */
function calculateSpecialtyAlignment(
  coachSpecialties: string[],
  requestSpecialties: string[]
): { specialty: string; score: number }[] {
  if (requestSpecialties.length === 0) return [];

  const alignment: { specialty: string; score: number }[] = [];

  requestSpecialties.forEach((requestSpecialty) => {
    // 직접 매칭
    const directMatch = coachSpecialties.includes(requestSpecialty);
    let score = directMatch ? 1.0 : 0;

    // 부분 매칭 (키워드 기반)
    if (!directMatch) {
      const specialtyInfo = COACHING_SPECIALTIES.find(
        (s) => s.id === requestSpecialty
      );
      if (specialtyInfo) {
        const keywordMatch = coachSpecialties.some((coachSpec) => {
          const coachSpecInfo = COACHING_SPECIALTIES.find(
            (s) => s.id === coachSpec
          );
          if (!coachSpecInfo) return false;

          // 이름이나 설명에서 키워드 매칭
          const requestKeywords = specialtyInfo.name
            .toLowerCase()
            .split(/\s+/);
          const coachKeywords = coachSpecInfo.name.toLowerCase().split(/\s+/);

          return requestKeywords.some(
            (kw) => coachKeywords.some((ckw) => ckw.includes(kw) || kw.includes(ckw))
          );
        });

        if (keywordMatch) score = 0.6;
      }
    }

    alignment.push({ specialty: requestSpecialty, score });
  });

  return alignment.sort((a, b) => b.score - a.score);
}

/**
 * 전문 분야 매칭 점수 계산
 */
function calculateSpecialtyMatch(
  coachSpecialties: string[],
  requestSpecialties: string[]
): number {
  if (requestSpecialties.length === 0) return 0.5; // 선호 분야가 없으면 중간 점수

  const matches = requestSpecialties.filter((spec) =>
    coachSpecialties.includes(spec)
  ).length;

  return matches / requestSpecialties.length;
}

/**
 * 자격증 점수 계산
 */
function calculateCertificationScore(coach: Coach): number {
  const score = getCertificationScore(coach.certifications);
  return score / 100; // 0-1 범위로 정규화
}

/**
 * 경력 점수 계산
 */
function calculateExperienceScore(experience: number): number {
  // 경력이 많을수록 높은 점수, 하지만 체감 효과는 감소
  return Math.min(experience / 10, 1.0);
}

/**
 * AI 기반 코치 매칭 메인 함수
 */
export function matchCoaches(
  coaches: Coach[],
  request: CoachingRequest
): MatchResult[] {
  const results: MatchResult[] = [];

  coaches.forEach((coach) => {
    // 1. 전문 분야 매칭 점수 (50% 가중치)
    const specialtyMatch = calculateSpecialtyMatch(
      coach.specialties,
      request.preferredSpecialties
    );

    // 2. 전문 분야 정렬도
    const specialtyAlignment = calculateSpecialtyAlignment(
      coach.specialties,
      request.preferredSpecialties
    );

    // 3. 자격증 점수 (25% 가중치)
    const certificationScore = calculateCertificationScore(coach);

    // 4. 경력 점수 (15% 가중치)
    const experienceScore = calculateExperienceScore(coach.experience);

    // 5. 가용성 점수 (10% 가중치)
    const availabilityScore =
      coach.availability === "available"
        ? 1.0
        : coach.availability === "limited"
        ? 0.7
        : 0.3;

    // 최종 매칭 점수 계산
    const matchScore =
      specialtyMatch * 0.5 +
      certificationScore * 0.25 +
      experienceScore * 0.15 +
      availabilityScore * 0.1;

    // 매칭 이유 생성
    const reasons: string[] = [];
    if (specialtyMatch > 0.7) {
      reasons.push("전문 분야가 요구사항과 높은 일치도를 보입니다");
    }
    if (certificationScore > 0.8) {
      reasons.push("높은 수준의 자격증을 보유하고 있습니다");
    }
    if (coach.experience >= 5) {
      reasons.push("풍부한 코칭 경험을 가지고 있습니다");
    }
    if (coach.availability === "available") {
      reasons.push("현재 연습 파트너로 매칭 가능합니다");
    }
    if (specialtyAlignment.length > 0 && specialtyAlignment[0].score > 0.8) {
      const topSpecialty = COACHING_SPECIALTIES.find(
        (s) => s.id === specialtyAlignment[0].specialty
      );
      if (topSpecialty) {
        reasons.push(`${topSpecialty.name} 분야에서 높은 전문성을 보입니다`);
      }
    }

    results.push({
      coach,
      matchScore: Math.round(matchScore * 100),
      reasons: reasons.length > 0 ? reasons : ["기본 매칭 조건을 충족합니다"],
      specialtyAlignment,
    });
  });

  // 매칭 점수 순으로 정렬
  return results.sort((a, b) => b.matchScore - a.matchScore);
}

/**
 * 최상위 N명의 코치 추천
 */
export function getTopMatches(
  coaches: Coach[],
  request: CoachingRequest,
  limit: number = 5
): MatchResult[] {
  const matches = matchCoaches(coaches, request);
  return matches.slice(0, limit);
}

/**
 * 전문 분야로 코치 필터링
 */
export function filterCoachesBySpecialty(
  coaches: Coach[],
  specialtyId: string
): Coach[] {
  return coaches.filter((coach) => coach.specialties.includes(specialtyId));
}
