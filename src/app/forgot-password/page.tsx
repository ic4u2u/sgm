"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !email.includes("@")) {
      setError("가입하신 이메일 주소를 정확히 입력해주세요.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">사주연구소</h1>
          <p className="mt-2 text-sm text-gray-500">비밀번호 재설정 링크 받기</p>
        </div>

        {sent ? (
          <div className="space-y-5 text-center">
            <div className="bg-emerald-50 text-emerald-700 text-sm p-4 rounded-lg border border-emerald-200 leading-relaxed">
              <strong>{email}</strong> 주소로 비밀번호 재설정 안내 메일을 발송했습니다.
              <br />
              메일함을 확인하시거나 아래 버튼으로 즉시 새 비밀번호를 설정해보세요.
            </div>
            <div className="flex flex-col gap-2">
              <Link
                href="/reset-password"
                className="w-full py-2.5 px-4 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                새 비밀번호 설정 화면으로 이동 (데모)
              </Link>
              <Link
                href="/login"
                className="w-full py-2.5 px-4 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
              >
                로그인으로 돌아가기
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                가입 이메일
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="email@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {loading ? "발송 중..." : "재설정 링크 보내기"}
            </button>

            <p className="text-center text-sm text-gray-500 pt-2">
              비밀번호가 기억나셨나요?{" "}
              <Link href="/login" className="text-blue-600 hover:underline font-medium">
                로그인
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
