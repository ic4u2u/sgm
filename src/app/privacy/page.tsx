import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침 | 사주연구소",
  description: "사주연구소 개인정보처리방침",
};

const PRIVACY_HTML = `
<p>운명연구소(이하 "회사")는 「개인정보 보호법」 제30조에 따라 정보주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보처리방침을 수립·공개합니다.</p>

<h2>1. 개인정보의 처리 목적</h2>
<p>회사는 개인정보를 다음의 목적을 위하여 처리하며, 다음의 목적 이외의 용도로는 이용하지 않습니다. 이용 목적이 변경되는 경우 「개인정보 보호법」 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행합니다.</p>
<ul>
  <li>회원 가입 및 관리: 본인 식별·인증, 회원자격 유지·관리, 부정 이용 방지, 분쟁 조정을 위한 기록 보존</li>
  <li>서비스 제공: 사주 분석 서비스, 상세페이지 / 랜딩페이지 자동 생성, SNS 게시 대행, 알림톡·SMS·카카오톡 발송</li>
  <li>요금 결제 및 정산: 포인트 충전·차감, 환불 처리, 구매 이력 관리</li>
  <li>고객 지원: 문의 응대, 공지사항·약관 변경 안내</li>
  <li>서비스 개선 및 보안: 이용 통계 분석, 부정 사용 탐지, 침해 행위 입증을 위한 증거 보전</li>
</ul>

<h2>2. 개인정보의 처리 및 보유 기간</h2>
<p>① 회사는 정보주체로부터 개인정보를 수집할 때 동의받은 개인정보 보유·이용기간 또는 법령에 따른 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.</p>
<p>② 구체적인 개인정보 처리 및 보유 기간은 다음과 같습니다.</p>
<ul>
  <li>회원 가입 및 관리: 회원 탈퇴 시까지. 단, 채권·채무 관계 잔존 시 정산 시까지, 부정 이용 의심 계정에 대한 조사·소송 진행 중인 경우 종료 시까지</li>
  <li>전자상거래에서의 계약·청약철회·대금결제·재화 공급 기록: 「전자상거래 등에서의 소비자보호에 관한 법률」에 따라 5년</li>
  <li>접속 기록: 「통신비밀보호법」에 따라 3개월</li>
  <li>분석 결과 (PDF·이미지): 생성일로부터 최대 3개월 보관 후 삭제 (그 전에 가맹점이 삭제를 요청하거나 회원이 탈퇴하면 즉시 삭제)</li>
  <li>SNS 연동 정보: 연동 해제 시 즉시 삭제</li>
  <li>부정 사용 탐지·증거 보전 데이터: 수집일로부터 최대 3년 (관계 법령상 의무 보존 기간 또는 분쟁·수사·소송 종료 시까지)</li>
</ul>

<h2>3. 처리하는 개인정보의 항목</h2>

<h3>① 회원(가맹점) 정보</h3>
<ul>
  <li>필수: 이메일, 비밀번호(암호화 저장), 이름(닉네임), 가맹점명</li>
  <li>선택: 휴대전화번호, 사업자등록번호, 주소</li>
</ul>

<h3>② 가맹점이 등록한 고객(피상담자) 정보</h3>
<ul>
  <li>필수: 이름, 생년월일(양·음력), 출생 시각, 성별</li>
  <li>선택: 휴대전화번호, 이메일, 메모</li>
</ul>
<p style="font-size:12px;color:#6b7280;margin-left:24px">※ 가맹점이 자신의 고객으로부터 「개인정보 보호법」에 따른 동의를 적법하게 받아 입력하며, 회사는 가맹점의 위탁에 따라 분석 처리합니다.</p>

<h3>③ 서비스 이용 시 자동 수집</h3>
<ul>
  <li>접속 IP, 접속 일시, 브라우저 정보, 기기 정보, 디바이스 핑거프린트</li>
  <li>서비스 이용 기록, 결제 기록, 페이지 이동 경로</li>
  <li>보안 이벤트 로그 (로그인 시각·IP, 비정상 접근 시도 등)</li>
</ul>

<h3>④ SNS 연동 시 (Threads, Instagram 등)</h3>
<ul>
  <li>SNS 계정 식별자(ID), 사용자명, 접근 토큰(암호화하여 저장)</li>
</ul>

<h2>4. 개인정보의 제3자 제공</h2>
<p>회사는 정보주체의 동의, 법률의 특별한 규정 등 「개인정보 보호법」 제17조 및 제18조에 해당하는 경우에만 개인정보를 제3자에게 제공합니다. 현재 회사는 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다.</p>
<p>다만, 다음의 경우에는 예외로 합니다.</p>
<ul>
  <li>이용자가 사전에 명시적으로 동의한 경우 (예: SNS 자동 게시 기능 이용 시 Meta Platforms, Inc.로 정보 전달)</li>
  <li>법령에 따라 제공이 요구되는 경우</li>
</ul>

<h2>5. 개인정보 처리업무의 위탁</h2>
<p>회사는 원활한 서비스 제공을 위하여 다음과 같이 개인정보 처리업무를 외부 전문업체에 위탁하고 있으며, 「개인정보 보호법」 제26조에 따라 위탁 계약 시 개인정보 보호를 위한 안전성 확보 조치, 재위탁 제한, 위탁 업무 목적 외 처리 금지 등을 명확히 규정하고 있습니다.</p>
<table style="border-collapse:collapse;width:100%;margin-left:0;font-size:14px">
  <thead>
    <tr style="background:#f9fafb">
      <th style="border:1px solid #e5e7eb;padding:8px 12px;text-align:left">수탁업체</th>
      <th style="border:1px solid #e5e7eb;padding:8px 12px;text-align:left">위탁 업무 내용</th>
      <th style="border:1px solid #e5e7eb;padding:8px 12px;text-align:left">제공되는 정보</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">(주)알리는사람들</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">알림톡 / 친구톡 / SMS·LMS 발송 대행</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">수신자 휴대폰번호, 메시지 내용</td>
    </tr>
    <tr>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">NHN Cloud (Toast)</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">SMS·LMS 발송 인프라 제공</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">수신자 휴대폰번호, 메시지 내용</td>
    </tr>
    <tr>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">㈜카카오</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">카카오톡 채널 메시지·알림톡 발송</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">수신자 카카오톡 식별자, 메시지 내용</td>
    </tr>
    <tr>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">Supabase, Inc. / Vercel, Inc.</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">서비스 운영을 위한 클라우드 인프라 (DB·스토리지·호스팅)</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">서비스 이용에 필요한 회원·고객 데이터 (암호화 저장)</td>
    </tr>
    <tr>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">Google LLC (Google Gemini AI)</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">사주 분석 결과 및 마케팅 원고 생성을 위한 최신 Gemini AI 모델 호출</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">분석 입력 데이터 (이름·생년월일 등 — 모델 학습에 사용되지 않는 API 옵션으로 호출)</td>
    </tr>
    <tr>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">(주)유디아이디 (페이앱)</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">구독료 정기결제 처리 및 결제 내역 관리</td>
      <td style="border:1px solid #e5e7eb;padding:8px 12px">휴대전화번호, 결제 금액·일시, 카드사명 (카드번호 등 결제수단 정보는 페이앱이 직접 수집하며 회사는 보관하지 않음)</td>
    </tr>
  </tbody>
</table>
<p style="font-size:12px;color:#6b7280;margin-top:8px">※ 수탁업체 또는 위탁 업무가 변경될 경우 본 처리방침 개정을 통해 공지합니다.</p>

<h2>6. 정보주체의 권리·의무 및 그 행사 방법</h2>
<p>이용자는 개인정보 주체로서 회사에 대하여 언제든지 다음 각 호의 권리를 행사할 수 있습니다.</p>
<ol>
  <li>개인정보 열람 요구</li>
  <li>오류 등이 있을 경우 정정 요구</li>
  <li>삭제 요구</li>
  <li>처리정지 요구</li>
  <li>SNS 연동 해제</li>
</ol>
<p>위 권리 행사는 서비스 내 [설정] 메뉴 또는 아래 10번의 개인정보 보호책임자에게 이메일을 통해 요청하실 수 있으며, 회사는 지체 없이 조치합니다.</p>

<h2>7. 개인정보의 파기 절차 및 기한</h2>
<p>회사는 원칙적으로 개인정보 처리목적이 달성된 경우에는 지체 없이 해당 개인정보를 파기합니다.</p>
<ul>
  <li>파기 절차: 이용자가 입력한 정보는 목적 달성 후 내부 방침 및 관련 법령에 따라 일정 기간 저장된 후 또는 즉시 파기됩니다. 이때 개인정보는 법률에 의한 경우가 아니고서는 다른 목적으로 이용되지 않습니다.</li>
  <li>파기 기한: 보유기간이 경과한 경우에는 종료일로부터 5일 이내에, 처리 목적 달성 등 해당 서비스가 불필요하게 되었을 때에는 그날로부터 5일 이내에 파기합니다.</li>
  <li>파기 방법: 전자적 파일 형태의 정보는 복구 및 재생할 수 없는 기술적 방법으로 영구 삭제하며, 종이 문서는 분쇄 또는 소각합니다.</li>
</ul>

<h2>8. 개인정보 자동 수집 장치의 설치·운영 및 거부에 관한 사항</h2>
<p>① 회사는 이용자에게 개별적인 맞춤서비스를 제공하기 위해 이용정보를 저장하고 수시로 불러오는 '쿠키(cookie)'를 사용합니다.</p>
<ul>
  <li>쿠키란: 웹사이트가 브라우저에 저장하는 작은 텍스트 파일</li>
  <li>사용 목적: 로그인 유지, 이용자 설정 저장, 서비스 이용 분석</li>
</ul>
<p>② 이용자는 웹브라우저 옵션 설정을 통해 쿠키 저장을 거부할 수 있으나, 이 경우 일부 서비스 이용에 어려움이 발생할 수 있습니다.</p>

<h2>9. 개인정보의 안전성 확보 조치</h2>
<p>회사는 「개인정보 보호법」 제29조에 따라 다음과 같이 안전성 확보에 필요한 조치를 하고 있습니다.</p>
<ol>
  <li>관리적 조치: 내부관리계획 수립·시행, 개인정보 취급 직원의 최소화 및 정기 교육</li>
  <li>기술적 조치: 개인정보 처리시스템 등의 접근권한 관리, 접근통제시스템 설치, 비밀번호 등 중요 데이터의 암호화 저장 및 전송 (SSL/TLS), 보안 프로그램 설치 및 갱신</li>
  <li>물리적 조치: 전산실 등 비인가자 출입통제</li>
  <li>접속기록의 보관 및 위·변조 방지: 6개월 이상 보관, 접속기록 보안 기능 적용</li>
</ol>

<h2>10. 개인정보 보호책임자</h2>
<p>회사는 개인정보 처리에 관한 업무를 총괄하여 책임지고, 개인정보 처리와 관련한 정보주체의 불만 처리 및 피해 구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.</p>
<div style="background:#f9fafb;padding:12px 16px;border-radius:8px;margin-left:0">
  <p style="font-weight:600;margin-bottom:8px">개인정보 보호책임자</p>
  <ul>
    <li>성명: 정기웅</li>
    <li>직책/직급: 대표</li>
    <li>이메일: destinylab.team@gmail.com</li>
  </ul>
</div>
<p>정보주체는 회사의 서비스를 이용하시면서 발생한 모든 개인정보 보호 관련 문의, 불만 처리, 피해 구제 등에 관한 사항을 위 보호책임자에게 문의할 수 있으며, 회사는 정보주체의 문의에 대하여 지체 없이 답변 및 처리해드립니다.</p>

<h2>11. 권익침해 구제 방법</h2>
<p>정보주체는 개인정보 침해로 인한 구제를 받기 위하여 아래 기관에 분쟁 해결이나 상담 등을 신청할 수 있습니다.</p>
<ul>
  <li>개인정보분쟁조정위원회: (국번없이) 1833-6972, kopico.go.kr</li>
  <li>개인정보침해신고센터: (국번없이) 118, privacy.kisa.or.kr</li>
  <li>대검찰청 사이버범죄수사단: (국번없이) 1301, spo.go.kr</li>
  <li>경찰청 사이버수사국: (국번없이) 182, cyberbureau.police.go.kr</li>
</ul>

<h2>12. 개인정보 처리방침의 변경</h2>
<p>이 개인정보처리방침은 시행일로부터 적용되며, 법령 및 방침에 따른 변경 내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 공지사항을 통하여 고지합니다.</p>

<p><strong>부칙</strong></p>
<p>본 방침은 2026년 12월 1일부터 시행합니다. (2025년 12월 1일 시행 방침은 그 전날까지 적용)</p>
<p>운명연구소 | 사주연구소 (sajulab.kr)</p>
`;

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">개인정보처리방침</h1>
        <p className="text-sm text-gray-500 mb-8">
          시행일자: 2026. 12. 1.
          <span className="ml-2 opacity-75">(버전 3.1)</span>
        </p>
        <div
          className="text-gray-700 leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:font-semibold [&_h3]:text-gray-800 [&_h3]:mt-4 [&_h3]:mb-2 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-3 [&_li]:my-1 [&_a]:text-rose-500 [&_a]:underline hover:[&_a]:text-rose-600 [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{ __html: PRIVACY_HTML }}
        />
      </div>
    </div>
  );
}
