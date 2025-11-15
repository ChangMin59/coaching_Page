/**
 * 방명록 컴포넌트
 */

import React, { useState } from "react";
import { GuestbookEntry } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface GuestbookProps {
  coachId: string;
  entries: GuestbookEntry[];
  onAddEntry?: (entry: Omit<GuestbookEntry, "id" | "createdAt">) => void;
}

export const Guestbook: React.FC<GuestbookProps> = ({
  coachId,
  entries,
  onAddEntry,
}) => {
  const [isWriting, setIsWriting] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [authorTitle, setAuthorTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!authorName.trim() || !content.trim()) {
      alert("이름과 내용을 입력해주세요.");
      return;
    }

    onAddEntry?.({
      coachId,
      authorName: authorName.trim(),
      authorTitle: authorTitle.trim() || undefined,
      content: content.trim(),
      isPublic: true,
    });

    // 폼 초기화
    setAuthorName("");
    setAuthorTitle("");
    setContent("");
    setIsWriting(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">
          방명록 ({entries.length})
        </h3>
        {!isWriting && (
          <Button size="sm" onClick={() => setIsWriting(true)}>
            작성하기
          </Button>
        )}
      </div>

      {isWriting && (
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h4 className="font-semibold text-gray-900 mb-4">방명록 작성</h4>
          <div className="space-y-4">
            <Input
              label="이름 *"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="이름을 입력하세요"
            />
            <Input
              label="직함/소개 (선택사항)"
              value={authorTitle}
              onChange={(e) => setAuthorTitle(e.target.value)}
              placeholder="예: 라이프 코치, 커리어 코치 등"
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                내용 *
              </label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="연습 파트너로서의 인상이나 코칭 스타일에 대한 의견을 남겨주세요"
              />
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleSubmit}>작성하기</Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsWriting(false);
                  setAuthorName("");
                  setAuthorTitle("");
                  setContent("");
                }}
              >
                취소
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {entries.length === 0 ? (
          <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
            <p className="text-gray-500">
              아직 방명록이 없습니다. 첫 번째 방명록을 남겨보세요!
            </p>
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="bg-white rounded-xl p-5 border border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold text-gray-900">
                    {entry.authorName}
                  </div>
                  {entry.authorTitle && (
                    <div className="text-sm text-gray-600 mt-1">
                      {entry.authorTitle}
                    </div>
                  )}
                </div>
                <div className="text-sm text-gray-500">
                  {formatDate(entry.createdAt)}
                </div>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {entry.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
