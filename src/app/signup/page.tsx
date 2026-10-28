"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSecurityAlert, setShowSecurityAlert] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setShowSecurityAlert(false);

    if (password !== confirmPassword) {
      setError("비밀번호가 일치하지 않습니다.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("비밀번호는 6자 이상이어야 합니다.");
      setLoading(false);
      return;
    }

    // 화이트리스트 체크 시뮬레이션 (데모: admin@, test@, demo@ 등은 통과, 그 외에는 원본과 동일한 화이트리스트 보안 알림 표시)
    const lowerEmail = email.toLowerCase();
    const isWhitelisted =
      lowerEmail.startsWith("admin@") ||
      lowerEmail.startsWith("test@") ||
      lowerEmail.startsWith("demo@") ||
      lowerEmail.endsWith("@sajulab.kr");

    if (!isWhitelisted) {
      setError("등록되지 않은 이메일입니다.");
      setShowSecurityAlert(true);
      setLoading(false);
      return;
    }

    localStorage.setItem("sajulab_session_email", lowerEmail);
    setEmailSent(true);
    setLoading(false);
  };

  if (emailSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF0F5] px-4 relative overflow-hidden">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');
          .font-batang { font-family: 'Gowun Batang', serif; }
        `}</style>
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-rose-200/40 rounded-full blur-[80px]" />
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-pink-200/40 rounded-full blur-[80px]" />
        <div className="w-full max-w-md relative">
          <div className="backdrop-blur-xl bg-white/70 border border-white/80 rounded-[2rem] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(244,63,94,0.12)] text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-rose-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8 text-rose-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-3 font-batang">
              이메일을 확인해주세요
            </h2>
            <p className="text-gray-600 mb-6 font-batang text-sm leading-relaxed">
              <span className="text-rose-500 font-bold">{email}</span>로
              <br />
              인증 메일을 보냈습니다.
              <br />
              메일의 링크를 클릭하여 가입을 완료해주세요.
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                href="/onboarding"
                className="inline-block w-full py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-xl font-bold hover:from-rose-500 hover:to-pink-600 transition-all shadow-sm font-batang"
              >
                가맹점 등록(/onboarding) 바로 진행하기
              </Link>
              <Link
                href="/login"
                className="inline-block w-full py-3 bg-white text-rose-500 border border-rose-100 rounded-xl font-bold hover:bg-rose-50 transition-all shadow-sm font-batang"
              >
                로그인 페이지로
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF0F5] px-4 relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');
        .font-batang { font-family: 'Gowun Batang', serif; }
      `}</style>
      <div className="absolute -top-32 -left-32 w-64 h-64 bg-rose-200/40 rounded-full blur-[80px]" />
      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-pink-200/40 rounded-full blur-[80px]" />
      <div className="w-full max-w-md relative">
        <div className="backdrop-blur-xl bg-white/70 border border-white/80 rounded-[2rem] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(244,63,94,0.12)]">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 font-batang">
                카라반
              </span>
            </Link>
            <h1 className="text-xl font-batang font-bold text-gray-800">회원가입</h1>
            <p className="text-sm text-gray-500 mt-1 font-batang">
              새로운 여정을 시작해보세요
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600 mb-3 font-batang">
              {error}
            </div>
          )}

          {showSecurityAlert && (
            <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-xl mb-6 font-batang">
              <div className="flex items-start gap-2">
                <span className="text-xl flex-shrink-0">⚠️</span>
                <div className="text-xs text-amber-900 leading-relaxed">
                  <p className="font-bold text-amber-800 mb-2">보안 알림</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>
                      본 사이트는 <strong>사전 등록된 회원만</strong> 가입할 수 있습니다.
                    </li>
                    <li>
                      반복적인 무단 접근 시도는 <strong>「정보통신망법」</strong>에 따라 법적 조치 대상이 될 수 있습니다.
                    </li>
                    <li>
                      정상적으로 강의를 수강하신 분은 <strong>설문지에 남겨주신 메일</strong>로 다시 시도해주세요.
                    </li>
                    <li>
                      문의:{" "}
                      <a
                        href="https://pf.kakao.com/_EJixlG"
                        target="_blank"
                        rel="noreferrer"
                        className="underline text-amber-700 hover:text-amber-900 font-semibold"
                      >
                        디하클 채널톡
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-batang">
                이메일
              </label>
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/80 border border-rose-100 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-batang">
                비밀번호
              </label>
              <input
                type="password"
                placeholder="6자 이상 입력"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/80 border border-rose-100 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 font-batang">
                비밀번호 확인
              </label>
              <input
                type="password"
                placeholder="비밀번호를 다시 입력"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/80 border border-rose-100 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-rose-200/50 hover:shadow-rose-300/60 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-batang"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  가입 중...
                </span>
              ) : (
                "가입하기"
              )}
            </button>
          </form>

          <div className="my-8 w-full h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />

          <p className="text-center text-sm text-gray-500 font-batang">
            이미 계정이 있으신가요?{" "}
            <Link href="/login" className="text-rose-500 font-bold hover:text-rose-600">
              로그인
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
