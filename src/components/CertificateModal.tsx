import React from 'react';
import { StudentProfile } from '../types';
import { Award, Printer, X, School, Sparkles } from 'lucide-react';

interface CertificateModalProps {
  student: StudentProfile;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ student, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl relative space-y-6">
        {/* Close Button - Hidden on Print */}
        <button
          onClick={onClose}
          className="no-print absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Action Header - Hidden on Print */}
        <div className="no-print flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-bold font-urdu text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>ریاضی سرٹیفکیٹ کا پیش نظارہ (Certificate Preview)</span>
          </h3>
          <button
            onClick={handlePrint}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold font-urdu px-5 py-2 rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>پرنٹ کریں (Print)</span>
          </button>
        </div>

        {/* Certificate Printable Canvas */}
        <div className="printable-worksheet border-8 border-double border-amber-500 p-8 rounded-2xl bg-gradient-to-b from-amber-50/40 via-white to-amber-50/20 text-center space-y-6 relative overflow-hidden">
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center text-slate-100 font-black text-8xl font-num pointer-events-none opacity-20">
            UHPS
          </div>

          {/* Header */}
          <div className="space-y-1 relative z-10">
            <div className="w-16 h-16 bg-amber-400 rounded-2xl mx-auto flex items-center justify-center shadow-md text-indigo-950 font-black mb-2 border-2 border-amber-300">
              <School className="w-9 h-9" />
            </div>
            <div className="text-2xl font-black font-num text-amber-900 tracking-wider">
              UHPS LAKSHMESHWAR
            </div>
            <div className="text-base font-bold font-urdu text-slate-700">
              یونیورسل ہائر پرائمری اسکول لکشمیشور
            </div>
          </div>

          {/* Award Title */}
          <div className="space-y-2 relative z-10 py-2">
            <div className="text-3xl font-black font-urdu text-indigo-900 tracking-wide">
              عزت مآب سندِ کامیابی
            </div>
            <div className="text-xs font-bold font-num text-amber-700 tracking-widest uppercase">
              CERTIFICATE OF MATHEMATICS EXCELLENCE
            </div>
          </div>

          {/* Recipient */}
          <div className="space-y-3 relative z-10 py-2">
            <div className="text-sm font-urdu text-slate-600">یہ سند برائے شاندار کارکردگی عطا کی جاتی ہے:</div>
            <div className="text-3xl font-black font-urdu text-amber-900 border-b-2 border-amber-400 inline-block px-8 py-1">
              {student.name}
            </div>
            <div className="text-sm font-urdu text-slate-700">
              طالب علم جماعت <span className="font-num font-bold text-indigo-900">Class {student.classLevel}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs font-urdu text-slate-600 max-w-lg mx-auto leading-relaxed relative z-10">
            بذریعہ یہ تصدیق کی جاتی ہے کہ موصوف نے ریاضی تعلیمی پورٹل پر جماعت {student.classLevel} کے نصاب میں شاندار کامیابی حاصل کرکے کل <span className="font-num font-bold text-amber-700">{student.totalStars} ⭐</span> ستارے حاصل کیے ہیں۔
          </p>

          {/* Signature Line */}
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-amber-200/80 text-xs font-bold font-urdu text-slate-800 relative z-10">
            <div>
              <div className="h-10 border-b border-slate-400 w-36 mx-auto mb-1" />
              <div>دستخط ہیڈ ماسٹر / ٹیچر</div>
            </div>
            <div>
              <div className="font-num text-slate-600 mb-1">{new Date().toLocaleDateString('en-GB')}</div>
              <div>تاریخ (Date)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
