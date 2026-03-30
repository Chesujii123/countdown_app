"use client";

import { useState, useEffect } from "react";

function getYearEnd() {
  const now = new Date();
  return new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
}

function calcTimeLeft() {
  const now = new Date();
  const end = getYearEnd();
  const diff = Math.max(0, end.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, diff };
}

function calcWorkDays(remainingDays: number, daysPerWeek: number): number {
  const fullWeeks = Math.floor(remainingDays / 7);
  const extraDays = remainingDays % 7;
  return fullWeeks * daysPerWeek + Math.min(extraDays, daysPerWeek);
}

const TARGET_OPTIONS = Array.from({ length: 100 }, (_, i) => (i + 1) * 10000);

export default function Home() {
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft());
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [targetAmount, setTargetAmount] = useState(100000);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const workDays = calcWorkDays(timeLeft.days, daysPerWeek);
  const dailyAmount = workDays > 0 ? Math.ceil(targetAmount / workDays) : 0;
  const year = new Date().getFullYear();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-[#f8f7f4]">
      <div className="w-full max-w-lg">

        {/* タイトル */}
        <div className="text-center mb-12">
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
            {year}年 終わりまで
          </h1>
        </div>

        {/* カウントダウン */}
        <div className="grid grid-cols-4 gap-3 mb-10">
          {[
            { value: timeLeft.days, label: "日" },
            { value: timeLeft.hours, label: "時間" },
            { value: timeLeft.minutes, label: "分" },
            { value: timeLeft.seconds, label: "秒" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center bg-white rounded-2xl py-6 px-2 shadow-sm border border-gray-100"
            >
              <span className="text-4xl font-bold text-gray-900 tabular-nums leading-none">
                {String(value).padStart(2, "0")}
              </span>
              <span className="mt-2 text-xs text-gray-400 font-medium">{label}</span>
            </div>
          ))}
        </div>

        {/* 残り日数 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">残り日数</span>
            <span className="text-3xl font-bold text-gray-900 tabular-nums">
              {timeLeft.days.toLocaleString("ja-JP")}
              <span className="text-base font-normal text-gray-400 ml-1">日</span>
            </span>
          </div>
        </div>

        {/* 仕事日数 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500">残りの仕事日数</span>
            <span className="text-3xl font-bold text-gray-900 tabular-nums">
              {workDays.toLocaleString("ja-JP")}
              <span className="text-base font-normal text-gray-400 ml-1">日</span>
            </span>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-400 shrink-0">週の勤務日数</span>
            <select
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Number(e.target.value))}
              className="ml-auto px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-gray-300 cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <option key={d} value={d}>
                  週{d}日
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 目標金額 & 1日あたり */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500">1日あたりの目標金額</span>
            <span className="text-3xl font-bold text-gray-900 tabular-nums">
              {dailyAmount.toLocaleString("ja-JP")}
              <span className="text-base font-normal text-gray-400 ml-1">円</span>
            </span>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-400 shrink-0">目標金額</span>
            <select
              value={targetAmount}
              onChange={(e) => setTargetAmount(Number(e.target.value))}
              className="ml-auto px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-gray-300 cursor-pointer"
            >
              {TARGET_OPTIONS.map((amount) => (
                <option key={amount} value={amount}>
                  {amount.toLocaleString("ja-JP")}円
                </option>
              ))}
            </select>
          </div>
        </div>

      </div>
    </main>
  );
}
