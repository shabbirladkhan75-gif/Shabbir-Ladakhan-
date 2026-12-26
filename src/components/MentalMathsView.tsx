import React, { useState, useEffect } from 'react';
import { ClassLevel } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Zap, Flame, Star, Trophy, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';

interface MentalMathsProps {
  currentClass: ClassLevel;
  onAddStars: (stars: number) => void;
}

interface SpeedProblem {
  textUrdu: string;
  ans: number;
  opts: number[];
}

export const MentalMathsView: React.FC<MentalMathsProps> = ({ currentClass, onAddStars }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timerSec, setTimerSec] = useState<number>(30);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [problem, setProblem] = useState<SpeedProblem | null>(null);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  // Timer loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && timerSec > 0) {
      interval = setInterval(() => {
        setTimerSec((prev) => {
          if (prev <= 1) {
            handleGameOver();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timerSec]);

  const generateSpeedProblem = (): SpeedProblem => {
    const isClassLow = currentClass <= 2;
    const max = isClassLow ? 10 : currentClass <= 4 ? 20 : 50;

    const opType = Math.floor(Math.random() * (isClassLow ? 2 : 4));
    let a = Math.floor(Math.random() * max) + 1;
    let b = Math.floor(Math.random() * max) + 1;
    let textUrdu = '';
    let ans = 0;

    if (opType === 0) {
      ans = a + b;
      textUrdu = `${a} + ${b} = ?`;
    } else if (opType === 1) {
      if (a < b) [a, b] = [b, a];
      ans = a - b;
      textUrdu = `${a} - ${b} = ?`;
    } else if (opType === 2) {
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
      ans = a * b;
      textUrdu = `${a} × ${b} = ?`;
    } else {
      b = Math.floor(Math.random() * 8) + 1;
      ans = Math.floor(Math.random() * 8) + 1;
      a = b * ans;
      textUrdu = `${a} ÷ ${b} = ?`;
    }

    const opts = [ans, ans + 1, ans - 1 > 0 ? ans - 1 : ans + 2, ans + 3].sort(() => Math.random() - 0.5);

    return { textUrdu, ans, opts };
  };

  const handleStartGame = () => {
    setScore(0);
    setStreak(0);
    setTimerSec(30);
    setIsGameOver(false);
    setIsPlaying(true);
    setProblem(generateSpeedProblem());
  };

  const handleSelectAnswer = (selectedAns: number) => {
    if (!problem || !isPlaying) return;

    if (selectedAns === problem.ans) {
      soundEffects.playStarSound();
      setScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      onAddStars(2);
    } else {
      soundEffects.playWrongSound();
      setStreak(0);
    }

    setProblem(generateSpeedProblem());
  };

  const handleGameOver = () => {
    setIsPlaying(false);
    setIsGameOver(true);
    soundEffects.playFanfareSound();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white p-6 sm:p-8 rounded-3xl shadow-lg border-b-4 border-amber-300">
        <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold font-num w-fit text-amber-100 mb-2">
          <Zap className="w-4 h-4 fill-amber-300" />
          <span>MENTAL MATHS SPRINT • 30 SECONDS</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black font-urdu">
          ذہنی ریاضی تیز رفتار چیلنج (Mental Maths)
        </h2>
        <p className="text-xs sm:text-sm text-amber-50 font-urdu mt-1">
          30 سیکنڈز میں زیادہ سے زیادہ ریاضی کے سوالات حل کریں اور تیزی سے ستارے ⭐ جمع کریں!
        </p>
      </div>

      {!isPlaying && !isGameOver && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto shadow-inner border-2 border-amber-300 text-amber-600">
            <Zap className="w-10 h-10 fill-amber-400" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-black font-urdu text-slate-900">
              کیا آپ تیز رفتار حساب کے لیے تیار ہیں؟
            </h3>
            <p className="text-xs font-urdu text-slate-600">
              ہر صحیح جواب پر <span className="font-num font-bold text-amber-600">+2 ⭐</span> ملیں گے۔
            </p>
          </div>

          <button
            onClick={handleStartGame}
            className="bg-amber-500 hover:bg-amber-600 text-indigo-950 font-black font-urdu text-lg px-8 py-3.5 rounded-2xl shadow-lg transition cursor-pointer"
          >
            اسپرنٹ شروع کریں (Start Sprint)
          </button>
        </div>
      )}

      {/* Playing Game Screen */}
      {isPlaying && problem && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          {/* Top Timer & Streak Bar */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-400/40 px-3 py-1.5 rounded-xl text-orange-600 font-num font-bold text-sm">
                <Flame className="w-4 h-4 fill-orange-500" />
                <span>Streak: {streak}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-900 text-amber-400 font-num font-bold px-4 py-2 rounded-xl text-lg animate-pulse">
              <span>⏱️ {timerSec}s</span>
            </div>
          </div>

          {/* Question Text */}
          <div className="text-center py-6 space-y-2">
            <div className="text-xs font-bold font-urdu text-slate-400">تیزی سے جواب منتخب کریں:</div>
            <div className="text-4xl sm:text-5xl font-black font-num text-slate-900">
              {problem.textUrdu}
            </div>
          </div>

          {/* Option Buttons */}
          <div className="grid grid-cols-2 gap-4">
            {problem.opts.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelectAnswer(opt)}
                className="p-5 bg-indigo-50 hover:bg-indigo-600 hover:text-white border-2 border-indigo-200 hover:border-indigo-700 rounded-2xl font-black font-num text-2xl text-indigo-950 shadow-sm transition cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Game Over Screen */}
      {isGameOver && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-xl p-8 text-center space-y-6 animate-fadeIn">
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner border-2 border-amber-300">
            🏆
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-black font-urdu text-slate-900">
              وقت ختم! (Sprint Completed)
            </h3>
            <p className="text-xs font-urdu text-slate-600">
              آپ کی تیز رفتار کارکردگی کا نتیجہ:
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 inline-block min-w-[260px] space-y-2">
            <div className="text-xs font-bold font-urdu text-slate-500">حل شدہ سوالات</div>
            <div className="text-4xl font-black font-num text-indigo-600">{score}</div>
            <div className="text-xs font-urdu text-amber-600 font-bold">
              حاصل کردہ ستارے: <span className="font-num text-sm">{score * 2} ⭐</span>
            </div>
          </div>

          <div>
            <button
              onClick={handleStartGame}
              className="bg-amber-500 hover:bg-amber-600 text-indigo-950 font-black font-urdu px-8 py-3 rounded-2xl transition shadow-md flex items-center gap-2 mx-auto cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>دوبارہ کھیلیں</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
