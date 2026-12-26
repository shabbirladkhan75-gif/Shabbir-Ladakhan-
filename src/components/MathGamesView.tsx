import React, { useState } from 'react';
import { ClassLevel } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Gamepad2, Pizza, Scale, Shapes, ArrowRight, RotateCcw } from 'lucide-react';

interface MathGamesProps {
  currentClass: ClassLevel;
  onAddStars: (stars: number) => void;
}

export const MathGamesView: React.FC<MathGamesProps> = ({ onAddStars }) => {
  const [activeGame, setActiveGame] = useState<'pizza' | 'balance' | 'shapes'>('pizza');

  // Pizza fraction game state
  const [pizzaDen, setPizzaDen] = useState<number>(4);
  const [pizzaNum, setPizzaNum] = useState<number>(1);
  const [targetNum, setTargetNum] = useState<number>(3);
  const [pizzaStars, setPizzaStars] = useState<number>(0);

  const handleSliceClick = (index: number) => {
    if (index + 1 === targetNum) {
      soundEffects.playStarSound();
      setPizzaStars((prev) => prev + 1);
      onAddStars(3);
      // New random target
      const newTarget = Math.floor(Math.random() * pizzaDen) + 1;
      setTargetNum(newTarget);
    } else {
      soundEffects.playWrongSound();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Game Selector Banner */}
      <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-indigo-700 text-white p-6 rounded-3xl shadow-lg border-b-4 border-amber-300">
        <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold font-num w-fit text-teal-100 mb-2">
          <Gamepad2 className="w-4 h-4" />
          <span>INTERACTIVE MATH GAMES</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black font-urdu">
          ریاضی کے تفریحی کھیل (Maths Games)
        </h2>
        <p className="text-xs sm:text-sm text-teal-100 font-urdu mt-1">
          کھیل ہی کھیل میں ریاضی کی مہارتیں سیکھیں اور انعامی ستارے ⭐ جیتیں!
        </p>

        {/* Game Switcher Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveGame('pizza')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-urdu transition cursor-pointer flex items-center gap-1.5 ${
              activeGame === 'pizza'
                ? 'bg-amber-400 text-teal-950 font-black shadow-md'
                : 'bg-teal-800/60 hover:bg-teal-700/80 text-white'
            }`}
          >
            <Pizza className="w-4 h-4" />
            <span>پیزا فریکشن گیم (Fraction Pizza)</span>
          </button>

          <button
            onClick={() => setActiveGame('balance')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-urdu transition cursor-pointer flex items-center gap-1.5 ${
              activeGame === 'balance'
                ? 'bg-amber-400 text-teal-950 font-black shadow-md'
                : 'bg-teal-800/60 hover:bg-teal-700/80 text-white'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>ترازو توازن گیم (Balance Scale)</span>
          </button>
        </div>
      </div>

      {/* Pizza Fraction Game */}
      {activeGame === 'pizza' && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 sm:p-8 space-y-6 text-center">
          <div className="space-y-1">
            <h3 className="text-xl font-bold font-urdu text-slate-900">
              پیزا فریکشن آرڈر: پیزا پر <span className="font-num text-amber-600 font-black text-2xl">{targetNum}/{pizzaDen}</span> سلائسز منتخب کریں!
            </h3>
            <p className="text-xs font-urdu text-slate-500">
              کل {pizzaDen} سلائسز میں سے مطلوبہ حصے پر کلک کریں۔
            </p>
          </div>

          <div className="relative w-48 h-48 mx-auto rounded-full border-8 border-amber-600 bg-amber-100 shadow-lg overflow-hidden flex items-center justify-center">
            <div className="grid grid-cols-2 grid-rows-2 w-full h-full">
              {Array.from({ length: pizzaDen }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleSliceClick(i)}
                  className={`border border-amber-700/40 hover:bg-amber-400 transition cursor-pointer flex items-center justify-center font-bold font-num text-amber-900 ${
                    i < pizzaNum ? 'bg-amber-500' : 'bg-amber-200'
                  }`}
                >
                  🍕 {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs font-bold font-urdu text-amber-700 bg-amber-50 p-3 rounded-2xl border border-amber-200 inline-block">
            حاصل کردہ ستارے: <span className="font-num text-sm">{pizzaStars} ⭐</span>
          </div>
        </div>
      )}

      {/* Balance Scale Game */}
      {activeGame === 'balance' && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 sm:p-8 space-y-6 text-center">
          <div className="space-y-1">
            <h3 className="text-xl font-bold font-urdu text-slate-900">
              ترازو کا توازن برقرار رکھیں! (Equate Both Sides)
            </h3>
            <p className="text-xs font-urdu text-slate-500">
              بائیں طرف 15 ہے۔ دائیں طرف 10 میں کیا ملایا جائے تاکہ توازن برابر ہو جائے؟
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 max-w-md mx-auto space-y-4">
            <div className="flex items-center justify-between text-xl font-black font-num">
              <div className="bg-indigo-100 p-4 rounded-2xl text-indigo-900 border border-indigo-200">
                LHS = 15
              </div>
              <div className="text-2xl text-amber-500">⚖️</div>
              <div className="bg-amber-100 p-4 rounded-2xl text-amber-900 border border-amber-200">
                RHS = 10 + ?
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              {[3, 5, 8, 10].map((val) => (
                <button
                  key={val}
                  onClick={() => {
                    if (val === 5) {
                      soundEffects.playStarSound();
                      onAddStars(3);
                      alert('شاباش! توازن برابر ہو گیا! (+3 ⭐)');
                    } else {
                      soundEffects.playWrongSound();
                    }
                  }}
                  className="w-12 h-12 bg-white hover:bg-emerald-500 hover:text-white border-2 border-slate-300 rounded-2xl font-black font-num text-lg shadow-xs transition cursor-pointer"
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
