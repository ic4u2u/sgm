"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const REMEMBER_EMAIL_KEY = "caravan_remember_email";
const REMEMBER_ME_KEY = "caravan_remember_me";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedRemember = localStorage.getItem(REMEMBER_ME_KEY) === "true";
    const savedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
    if (savedRemember && savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 데모/초기 단계 또는 백엔드 인증 연동 전 처리
      if (!email || !password) {
        setError("이메일 또는 비밀번호가 올바르지 않습니다.");
        setLoading(false);
        return;
      }

      if (rememberMe) {
        localStorage.setItem(REMEMBER_ME_KEY, "true");
        localStorage.setItem(REMEMBER_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(REMEMBER_ME_KEY);
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }

      // 2단계 대시보드 구축 전까지는 로그인 시도 시 안내 또는 리다이렉트
      localStorage.setItem("sajulab_session_email", email);
      router.push(redirect);
    } catch {
      setError("이메일 또는 비밀번호가 올바르지 않습니다.");
      setLoading(false);
    }
  };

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
            <h1 className="text-xl font-batang font-bold text-gray-800">로그인</h1>
            <p className="text-sm text-gray-500 mt-1 font-batang">다시 만나서 반가워요</p>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600 mb-6 font-batang">
              {error}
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
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/80 border border-rose-100 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-rose-200 text-rose-500 focus:ring-rose-300 focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-800 font-batang">
                  자동 로그인
                </span>
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-rose-500 hover:text-rose-600 font-batang"
              >
                비밀번호를 잊으셨나요?
              </Link>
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
                  로그인 중...
                </span>
              ) : (
                "로그인"
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                localStorage.setItem("sajulab_session_email", "master@sajulab.kr");
                router.push("/dashboard");
              }}
              className="w-full py-3 bg-white/90 border border-rose-200 text-rose-600 rounded-xl font-bold text-sm hover:bg-rose-50 transition-all font-batang"
            >
              ✨ 데모 가맹점 계정으로 즉시 입장 (클릭)
            </button>
          </form>

          <div className="my-8 w-full h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />

          <p className="text-center text-sm text-gray-500 font-batang">
            아직 계정이 없으신가요?{" "}
            <Link href="/signup" className="text-rose-500 font-bold hover:text-rose-600">
              회원가입
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FFF0F5]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
