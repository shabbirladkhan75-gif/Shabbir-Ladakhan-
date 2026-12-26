import React from 'react';
import { VisualType } from '../types';

interface VisualizerProps {
  type: VisualType;
  num1?: number;
  num2?: number;
  operator?: string;
  numerator?: number;
  denominator?: number;
  angleDegrees?: number;
}

export const InteractiveMathVisualizer: React.FC<VisualizerProps> = ({
  type,
  num1 = 5,
  num2 = 3,
  operator = '+',
  numerator = 1,
  denominator = 4,
  angleDegrees = 60
}) => {
  // 1. Blocks / Counting Visualizer
  if (type === 'blocks') {
    const blocksCount1 = Math.min(Math.max(num1, 1), 20);
    const blocksCount2 = Math.min(Math.max(num2, 1), 20);

    return (
      <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 flex flex-col items-center justify-center gap-3 my-3">
        <div className="text-xs font-semibold text-slate-500 font-urdu mb-1">تصویری بلاکس (Counting Blocks):</div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* First Group */}
          <div className="flex flex-wrap gap-1 max-w-[160px] justify-center p-2 bg-emerald-50 rounded-lg border border-emerald-200">
            {Array.from({ length: blocksCount1 }).map((_, i) => (
              <div
                key={`b1-${i}`}
                className="w-6 h-6 bg-emerald-500 rounded-md shadow-sm border border-emerald-600 flex items-center justify-center text-[10px] text-white font-bold font-num"
              >
                {i + 1}
              </div>
            ))}
          </div>

          <div className="text-2xl font-black text-indigo-600 font-num">{operator}</div>

          {/* Second Group */}
          {operator !== '' && (
            <div className="flex flex-wrap gap-1 max-w-[160px] justify-center p-2 bg-amber-50 rounded-lg border border-amber-200">
              {Array.from({ length: blocksCount2 }).map((_, i) => (
                <div
                  key={`b2-${i}`}
                  className="w-6 h-6 bg-amber-500 rounded-md shadow-sm border border-amber-600 flex items-center justify-center text-[10px] text-white font-bold font-num"
                >
                  {i + 1}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 2. Place Value Visualizer (Hundreds, Tens, Ones)
  if (type === 'placeValue') {
    const total = num1;
    const hundreds = Math.floor((total % 1000) / 100);
    const tens = Math.floor((total % 100) / 10);
    const ones = total % 10;

    return (
      <div className="bg-indigo-50/70 p-4 rounded-xl border border-indigo-100 my-3">
        <div className="text-center font-bold text-indigo-900 font-urdu mb-2 text-sm">
          مقام کی قیمت کا خاکہ (Place Value Chart) - عدد: <span className="font-num text-lg">{total}</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
          <div className="bg-purple-100 p-2 rounded-lg border border-purple-200">
            <div className="text-purple-800 font-urdu mb-1">سینکڑہ (Hundreds)</div>
            <div className="text-xl font-num text-purple-900">{hundreds}</div>
            <div className="flex flex-wrap justify-center gap-1 mt-2">
              {Array.from({ length: Math.min(hundreds, 9) }).map((_, i) => (
                <div key={`h-${i}`} className="w-8 h-8 bg-purple-400 rounded grid grid-cols-3 gap-0.5 p-0.5">
                  {Array.from({ length: 9 }).map((_, j) => (
                    <div key={j} className="bg-purple-200 rounded-[1px]"></div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-100 p-2 rounded-lg border border-blue-200">
            <div className="text-blue-800 font-urdu mb-1">دہائی (Tens)</div>
            <div className="text-xl font-num text-blue-900">{tens}</div>
            <div className="flex flex-wrap justify-center gap-1 mt-2">
              {Array.from({ length: Math.min(tens, 9) }).map((_, i) => (
                <div key={`t-${i}`} className="w-2 h-10 bg-blue-500 rounded-sm"></div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-100 p-2 rounded-lg border border-emerald-200">
            <div className="text-emerald-800 font-urdu mb-1">اکائی (Ones)</div>
            <div className="text-xl font-num text-emerald-900">{ones}</div>
            <div className="flex flex-wrap justify-center gap-1 mt-2">
              {Array.from({ length: Math.min(ones, 9) }).map((_, i) => (
                <div key={`o-${i}`} className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Fraction Pie Visualizer
  if (type === 'fraction') {
    const den = Math.max(denominator, 2);
    const num = Math.min(numerator, den);
    const sliceAngle = 360 / den;

    return (
      <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200 flex flex-col items-center justify-center gap-2 my-3">
        <div className="text-sm font-bold text-amber-900 font-urdu">
          کسر کا تصویری روپ (Fraction Visualizer): <span className="font-num text-lg">{num}/{den}</span>
        </div>
        <div className="relative w-32 h-32 rounded-full border-4 border-amber-600 bg-amber-100 overflow-hidden shadow-inner my-2">
          {Array.from({ length: den }).map((_, i) => {
            const isFilled = i < num;
            const startAngle = i * sliceAngle;
            return (
              <div
                key={`slice-${i}`}
                className="absolute inset-0 origin-center"
                style={{
                  transform: `rotate(${startAngle}deg)`,
                  clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.tan((sliceAngle * Math.PI) / 180)}% 0%)`
                }}
              >
                <div
                  className={`w-full h-full ${
                    isFilled ? 'bg-amber-500' : 'bg-amber-100'
                  } border-r border-amber-700/30 transition-colors`}
                />
              </div>
            );
          })}
        </div>
        <div className="text-xs text-amber-800 font-urdu">
          کل <span className="font-num font-bold">{den}</span> برابر حصوں میں سے <span className="font-num font-bold">{num}</span> حصے رنگین ہیں۔
        </div>
      </div>
    );
  }

  // 4. Angle Visualizer
  if (type === 'angle') {
    const deg = Math.min(Math.max(angleDegrees, 10), 180);

    return (
      <div className="bg-slate-900 text-white p-4 rounded-xl flex flex-col items-center justify-center my-3 shadow-lg">
        <div className="text-sm font-bold text-slate-200 font-urdu mb-2">
          زاویہ پیما (Angle Protractor): <span className="font-num text-amber-400 text-lg">{deg}°</span>
        </div>
        <div className="relative w-48 h-28 border-b-2 border-slate-400 flex items-end justify-center overflow-hidden">
          {/* Base ray */}
          <div className="absolute bottom-0 right-1/2 w-20 h-0.5 bg-amber-400" />
          {/* Rotated ray */}
          <div
            className="absolute bottom-0 left-1/2 w-20 h-0.5 bg-indigo-400 origin-left transition-transform duration-500"
            style={{ transform: `rotate(-${deg}deg)` }}
          />
          {/* Center vertex */}
          <div className="w-3 h-3 bg-white rounded-full z-10 border-2 border-amber-500 -mb-1.5" />
        </div>
        <div className="mt-2 text-xs text-slate-300 font-urdu font-semibold">
          {deg < 90 ? 'حادہ زاویہ (Acute Angle)' : deg === 90 ? 'قائمہ زاویہ (Right Angle)' : 'منفرجہ زاویہ (Obtuse Angle)'}
        </div>
      </div>
    );
  }

  // 5. Number Line Visualizer
  if (type === 'numberLine') {
    const center = num1;
    const points = Array.from({ length: 9 }).map((_, i) => center - 4 + i);

    return (
      <div className="bg-sky-50 p-4 rounded-xl border border-sky-200 flex flex-col items-center my-3 overflow-x-auto">
        <div className="text-xs font-bold text-sky-900 font-urdu mb-2">عددی خط (Number Line):</div>
        <div className="relative flex items-center min-w-[280px] py-4 px-2">
          <div className="absolute inset-x-0 h-1 bg-sky-600 top-1/2 -translate-y-1/2 rounded" />
          <div className="flex justify-between w-full z-10">
            {points.map((pt) => (
              <div key={pt} className="flex flex-col items-center">
                <div
                  className={`w-3 h-3 rounded-full border-2 ${
                    pt === center ? 'bg-amber-500 border-amber-600 scale-125' : 'bg-sky-200 border-sky-600'
                  }`}
                />
                <span
                  className={`text-xs mt-1 font-num font-bold ${
                    pt === center ? 'text-amber-700' : 'text-sky-900'
                  }`}
                >
                  {pt}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default fallback visualizer
  return (
    <div className="bg-indigo-50/50 p-3 rounded-lg border border-indigo-100 text-center font-urdu text-xs text-indigo-700 my-2">
      ریاضیاتی تصویر: <span className="font-num font-bold">{num1}</span> {operator} <span className="font-num font-bold">{num2}</span>
    </div>
  );
};
