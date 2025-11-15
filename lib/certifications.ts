/**
 * 자격증 우선순위 및 유틸리티
 */

import { CertificationType } from "@/types";

// 자격증 우선순위 점수 (높을수록 우수)
const CERTIFICATION_SCORES: Record<CertificationType, number> = {
  // 한국 자격증 (KCA > KSC > KPC)
  "KCA": 100,
  "KSC": 80,
  "KPC": 60,
  // ICF 자격증 (MCC > PCC > ACC)
  "ICF MCC": 100,
  "ICF PCC": 80,
  "ICF ACC": 60,
  "기타": 30,
};

/**
 * 자격증 점수 계산
 */
export function getCertificationScore(
  certifications: CertificationType[]
): number {
  if (certifications.length === 0) return 0;

  // 가장 높은 자격증 점수 사용
  const maxScore = Math.max(
    ...certifications.map((cert) => CERTIFICATION_SCORES[cert] || 0)
  );

  return maxScore;
}

/**
 * 자격증 정렬 (높은 우선순위부터)
 */
export function sortCertifications(
  certifications: CertificationType[]
): CertificationType[] {
  return [...certifications].sort(
    (a, b) => CERTIFICATION_SCORES[b] - CERTIFICATION_SCORES[a]
  );
}

/**
 * 최고 자격증 가져오기
 */
export function getHighestCertification(
  certifications: CertificationType[]
): CertificationType | null {
  if (certifications.length === 0) return null;

  const sorted = sortCertifications(certifications);
  return sorted[0];
}

/**
 * 자격증 표시 이름
 */
export function getCertificationDisplayName(cert: CertificationType): string {
  return cert;
}

/**
 * 자격증 배지 색상
 */
export function getCertificationBadgeColor(
  cert: CertificationType
): "default" | "success" | "warning" | "info" {
  const score = CERTIFICATION_SCORES[cert];
  if (score >= 90) return "success";
  if (score >= 70) return "info";
  if (score >= 50) return "warning";
  return "default";
}


