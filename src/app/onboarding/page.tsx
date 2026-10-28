"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { loadSaasStore, saveSaasStore } from "@/lib/store-data";

function formatPhone(val: string): string {
  const digits = val.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [merchantName, setMerchantName] = useState("");
  const [dhacleNickname, setDhacleNickname] = useState("");
  const [phone, setPhone] = useState("");
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit =
    merchantName.trim().length > 0 &&
    dhacleNickname.trim().length > 0 &&
    phone.replace(/\D/g, "").length >= 10 &&
    termsAgreed &&
    privacyAgreed;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/onboarding/grant-initial-points", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          merchantName: merchantName.trim(),
          dhacleNickname: dhacleNickname.trim(),
          phone: phone.trim(),
        }),
      });
      const data = await res.json();

      const store = loadSaasStore();
      const slug =
        merchantName
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9가-힣]+/g, "-")
          .replace(/^-|-$/g, "") || "my-sajulab";

      store.merchant = {
        ...store.merchant,
        merchantName: merchantName.trim(),
        dhacleNickname: dhacleNickname.trim(),
        phone: phone.trim(),
        slug,
        pointBalance: data.balanceAfter || 300000,
      };
      store.landingConfig = {
        ...store.landingConfig,
        slug,
        title: `${merchantName.trim()} — 당신의 운명을 바꾸는 100페이지 명리 보고서`,
      };
      saveSaasStore(store);

      router.push("/dashboard");
    } catch {
      setError("가맹점 등록 중 오류가 발생했습니다.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">가맹점 등록</h1>
          <p className="mt-2 text-sm text-gray-500">
            사용할 상호명과 디하클 정보를 입력해주세요
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="merchantName" className="block text-sm font-medium text-gray-700 mb-1">
              상호명 <span className="text-red-500">*</span>
            </label>
            <input
              id="merchantName"
              type="text"
              required
              value={merchantName}
              onChange={(e) => setMerchantName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="예: 강남사주"
            />
          </div>

          <div>
            <label
              htmlFor="dhacleNickname"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              디하클 닉네임 <span className="text-red-500">*</span>
            </label>
            <input
              id="dhacleNickname"
              type="text"
              required
              value={dhacleNickname}
              onChange={(e) => setDhacleNickname(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="디하클 카페에서 사용하는 닉네임"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              연락처 <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="010-1234-5678"
            />
          </div>

          <div className="pt-2 space-y-2.5 border-t border-gray-200">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={termsAgreed && privacyAgreed}
                onChange={(e) => {
                  setTermsAgreed(e.target.checked);
                  setPrivacyAgreed(e.target.checked);
                }}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-semibold text-gray-900">전체 동의</span>
            </label>

            <div className="pl-1 space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAgreed}
                    onChange={(e) => setTermsAgreed(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-600">[필수] 서비스 이용약관 동의</span>
                </label>
                <a
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-400 underline hover:text-gray-600"
                >
                  보기
                </a>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyAgreed}
                    onChange={(e) => setPrivacyAgreed(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-600">
                    [필수] 개인정보 처리방침 동의 (제3자 제공·국외 이전 포함)
                  </span>
                </label>
                <a
                  href="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-400 underline hover:text-gray-600"
                >
                  보기
                </a>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !canSubmit}
            className="w-full py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {loading ? "등록 중..." : "시작하기 (초기 300,000 P 지급)"}
          </button>
        </form>
      </div>
    </div>
  );
}
