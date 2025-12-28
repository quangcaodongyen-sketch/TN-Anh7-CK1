
import React, { useState, useRef, useEffect } from 'react';
import { Question, DifficultyLevel, QuizPhase } from './types';
import { POOL_6 } from './constants';

const SHUFFLE = (pool: Question[], level: DifficultyLevel): Question[] => {
  return [...pool].sort(() => Math.random() - 0.5).slice(0, 20);
};

const SOUNDS = {
  correct: "https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3",
  wrong: "https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3",
  final: "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3"
};

const OPTION_STYLES = [
  "bg-blue-500 shadow-[0_4px_0_0_rgba(29,78,216,1)]",
  "bg-emerald-500 shadow-[0_4px_0_0_rgba(4,120,87,1)]",
  "bg-amber-500 shadow-[0_4px_0_0_rgba(180,83,9,1)]",
  "bg-purple-500 shadow-[0_4px_0_0_rgba(109,40,217,1)]"
];

const LEVEL_CONFIG = {
  EASY: { label: "CƠ BẢN", color: "text-emerald-600", certBg: "#e6fffa", certBorder: "#38b2ac", badge: "🥉 BRONZE" },
  MEDIUM: { label: "THÔNG THẠO", color: "text-blue-600", certBg: "#ebf8ff", certBorder: "#4299e1", badge: "🥈 SILVER" },
  HARD: { label: "THỬ THÁCH", color: "text-rose-600", certBg: "#fffaf0", certBorder: "#ed8936", badge: "🥇 GOLD" }
};

const App: React.FC = () => {
  const [phase, setPhase] = useState<QuizPhase>('REG');
  const [userName, setUserName] = useState('');
  const [userClass, setUserClass] = useState('');
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [quizLevel, setQuizLevel] = useState<DifficultyLevel>('MEDIUM');

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showPlusTen, setShowPlusTen] = useState(false);
  const [feedback, setFeedback] = useState<'NONE' | 'CORRECT' | 'WRONG'>('NONE');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [timeLeft, setTimeLeft] = useState(1200);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (phase === 'QUIZ' && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setPhase('CERT');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [phase]);

  const playSound = (type: keyof typeof SOUNDS) => {
    if (audioRef.current) audioRef.current.src = SOUNDS[type];
    audioRef.current?.play().catch(() => {});
  };

  const startQuiz = (level: DifficultyLevel) => {
    setQuizLevel(level);
    setQuestions(SHUFFLE(POOL_6, level));
    setPhase('QUIZ');
    setCurrentIdx(0);
    setScore(0);
    setFeedback('NONE');
    setTimeLeft(1200);
  };

  const handleAnswer = (idx: number) => {
    if (feedback !== 'NONE') return;
    const isCorrect = idx === questions[currentIdx].correctAnswer;
    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback('CORRECT');
      setFeedbackMsg("Chính xác! +10 điểm 🌟");
      setShowPlusTen(true);
      setTimeout(() => setShowPlusTen(false), 3000); // Khớp với animation chậm
      playSound('correct');
      // @ts-ignore
      if (typeof confetti === 'function') confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
    } else {
      setFeedback('WRONG');
      setFeedbackMsg("Cố gắng ở câu sau nhé! 😢");
      playSound('wrong');
    }
    setTimeout(() => {
      if (currentIdx < questions.length - 1) {
        setCurrentIdx(i => i + 1);
        setFeedback('NONE');
      } else {
        setPhase('CERT');
        playSound('final');
        // @ts-ignore
        if (typeof confetti === 'function') confetti({ particleCount: 300, spread: 120, origin: { y: 0.5 } });
      }
    }, 2000); 
  };

  // Tính điểm hệ 10
  const finalScore10 = Number(((score / 20) * 10).toFixed(1));

  const downloadCert = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const config = LEVEL_CONFIG[quizLevel];
    
    // Background
    ctx.fillStyle = config.certBg;
    ctx.fillRect(0, 0, 1200, 800);
    ctx.strokeStyle = config.certBorder;
    ctx.lineWidth = 30;
    ctx.strokeRect(40, 40, 1120, 720);
    
    // Title Song ngữ
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1a202c';
    ctx.font = 'bold 70px "Playfair Display"';
    ctx.fillText('CERTIFICATE OF ACHIEVEMENT', 600, 150);
    ctx.font = 'bold 25px "Quicksand"';
    ctx.fillStyle = '#4a5568';
    ctx.fillText('GIẤY CHỨNG NHẬN HOÀN THÀNH', 600, 190);

    // Badge
    ctx.font = 'bold 30px "Quicksand"';
    ctx.fillStyle = config.certBorder;
    ctx.fillText(`${config.badge}`, 600, 240);

    // User Info
    ctx.fillStyle = '#d32f2f';
    ctx.font = 'bold 70px "Quicksand"';
    ctx.fillText(userName.toUpperCase(), 600, 360);
    
    ctx.fillStyle = '#4a5568';
    ctx.font = '600 30px "Quicksand"';
    ctx.fillText(`Class / Lớp: ${userClass}`, 600, 420);

    // Description
    ctx.font = 'italic 25px "Quicksand"';
    ctx.fillText('Has successfully completed the Semester 1 English 6 review', 600, 480);
    ctx.font = 'italic 20px "Quicksand"';
    ctx.fillText('(Đã hoàn thành xuất sắc bài ôn luyện Tiếng Anh 6 Học kỳ 1)', 600, 510);

    // Score
    ctx.font = 'bold 75px "Quicksand"';
    ctx.fillStyle = '#2c5282';
    ctx.fillText(`${finalScore10}/10`, 600, 630);
    ctx.font = 'bold 20px "Quicksand"';
    ctx.fillStyle = '#718096';
    ctx.fillText('FINAL SCORE / ĐIỂM SỐ CUỐI CÙNG', 600, 670);

    if (userPhoto) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 900, 80, 200, 260);
        finish();
      };
      img.src = userPhoto;
    } else finish();
    
    function finish() {
      const link = document.createElement('a');
      link.download = `ChungNhan_Anh6_${userName}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col items-center p-3 md:p-6 font-sans select-none">
      <audio ref={audioRef} />

      {phase === 'REG' && (
        <div className="w-full max-w-sm bg-white p-6 md:p-8 rounded-[2rem] shadow-xl mt-8 animate-in fade-in slide-in-from-top-4">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-black text-sky-600 mb-1 uppercase italic tracking-tight">English 6 🚀</h1>
            <p className="text-slate-400 font-bold uppercase text-[9px]">Global Success • Mrs. Hương</p>
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 ml-2 uppercase">Họ và tên</label>
                <input type="text" placeholder="Nhập tên em..." className="w-full px-5 py-3.5 bg-slate-50 rounded-xl font-bold border-2 focus:border-sky-500 outline-none transition-all text-sm" value={userName} onChange={e => setUserName(e.target.value)} />
            </div>
            <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 ml-2 uppercase">Lớp học</label>
                <input type="text" placeholder="Nhập lớp em..." className="w-full px-5 py-3.5 bg-slate-50 rounded-xl font-bold border-2 focus:border-sky-500 outline-none transition-all text-sm" value={userClass} onChange={e => setUserClass(e.target.value)} />
            </div>
            <button disabled={!userName || !userClass} onClick={() => setPhase('PHOTO')} className="w-full bg-sky-600 text-white py-4 rounded-xl font-black shadow-lg shadow-sky-100 uppercase text-sm tracking-widest disabled:opacity-30 active:scale-95 transition-all mt-2">Tiếp tục ➡️</button>
          </div>
        </div>
      )}

      {phase === 'PHOTO' && (
        <div className="w-full max-w-sm bg-white p-5 rounded-[2rem] shadow-xl mt-4 text-center animate-in zoom-in duration-200">
          <h2 className="text-xl font-black text-slate-800 mb-4 uppercase">Ảnh đại diện 📸</h2>
          <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (ev) => setUserPhoto(ev.target?.result as string);
              reader.readAsDataURL(file);
            }
          }} />
          {!userPhoto ? (
            <button onClick={() => fileInputRef.current?.click()} className="w-full py-12 bg-sky-50 text-sky-600 rounded-2xl border-2 border-dashed border-sky-200 flex flex-col items-center gap-3">
              <span className="text-5xl">🤳</span>
              <span className="font-black text-[11px] uppercase tracking-wider">Tải ảnh thẻ lên</span>
            </button>
          ) : (
            <div className="space-y-4">
              <img src={userPhoto} className="w-full rounded-2xl shadow-md aspect-[3/4] object-cover border-4 border-white mx-auto max-h-[300px]" />
              <button onClick={() => setPhase('LEVEL')} className="w-full py-4 bg-emerald-600 text-white rounded-xl font-black text-base shadow-lg uppercase">Bắt đầu chọn mức độ ➡️</button>
              <button onClick={() => setUserPhoto(null)} className="text-slate-400 font-bold text-[10px] uppercase underline">Sử dụng ảnh khác</button>
            </div>
          )}
        </div>
      )}

      {phase === 'LEVEL' && (
        <div className="w-full max-w-sm bg-white p-6 rounded-[2rem] shadow-xl mt-6 animate-in fade-in slide-in-from-bottom-4 text-center">
            <h2 className="text-xl font-black text-slate-800 mb-6 uppercase">Mức độ ôn luyện 🎮</h2>
            <div className="space-y-3">
                <button onClick={() => startQuiz('EASY')} className="w-full p-4 bg-emerald-50 border-2 border-emerald-100 rounded-xl flex items-center justify-between active:scale-95 transition-all">
                    <span className="text-2xl">🌱</span>
                    <span className="font-black text-emerald-700 text-sm">CƠ BẢN</span>
                    <span className="text-[9px] font-bold text-emerald-500 bg-white px-2 py-0.5 rounded-full uppercase">Easy</span>
                </button>
                <button onClick={() => startQuiz('MEDIUM')} className="w-full p-4 bg-blue-50 border-2 border-blue-100 rounded-xl flex items-center justify-between active:scale-95 transition-all">
                    <span className="text-2xl">🌊</span>
                    <span className="font-black text-blue-700 text-sm">THÔNG THẠO</span>
                    <span className="text-[9px] font-bold text-blue-500 bg-white px-2 py-0.5 rounded-full uppercase">Med</span>
                </button>
                <button onClick={() => startQuiz('HARD')} className="w-full p-4 bg-rose-50 border-2 border-rose-100 rounded-xl flex items-center justify-between active:scale-95 transition-all">
                    <span className="text-2xl">🔥</span>
                    <span className="font-black text-rose-700 text-sm">THỬ THÁCH</span>
                    <span className="text-[9px] font-bold text-rose-500 bg-white px-2 py-0.5 rounded-full uppercase">Hard</span>
                </button>
            </div>
        </div>
      )}

      {phase === 'QUIZ' && (
        <div className="w-full max-w-md animate-in slide-in-from-bottom-10 relative">
          {showPlusTen && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none">
                <div className="text-emerald-500 font-black text-7xl drop-shadow-2xl animate-float-up">+10</div>
            </div>
          )}
          
          <div className="flex justify-between items-center mb-3 px-3 bg-white/90 py-2 rounded-xl shadow-sm border border-sky-100">
            <div className="font-black text-sky-700 text-xs">⏱️ {Math.floor(timeLeft/60)}:{timeLeft%60 < 10 ? '0' : ''}{timeLeft%60}</div>
            <div className="px-3 py-0.5 bg-sky-600 text-white rounded-full text-[9px] font-black uppercase">Câu {currentIdx + 1}/20</div>
          </div>
          
          <div className="bg-white rounded-[1.5rem] shadow-xl overflow-hidden border-b-4 border-slate-200">
            <div className="h-1.5 bg-slate-100"><div className="h-full bg-sky-500 transition-all duration-500" style={{width: `${((currentIdx+1)/20)*100}%`}} /></div>
            <div className="p-5 md:p-8">
              <div className="flex justify-between items-center mb-3">
                 <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{questions[currentIdx]?.unit}</span>
                 <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${LEVEL_CONFIG[questions[currentIdx].difficulty].color} bg-slate-50`}>{questions[currentIdx].difficulty}</span>
              </div>
              
              {questions[currentIdx]?.imageUrl && (
                <div className="mb-4 rounded-xl overflow-hidden shadow-sm border border-slate-50">
                  <img src={questions[currentIdx].imageUrl} className="w-full h-32 md:h-44 object-cover" />
                </div>
              )}
              
              <h3 className="text-lg md:text-xl font-black text-slate-800 mb-6 leading-tight min-h-[3rem]">{questions[currentIdx]?.question}</h3>
              
              <div className="grid grid-cols-1 gap-3">
                {questions[currentIdx]?.options.map((opt, i) => {
                  const isAnswered = feedback !== 'NONE';
                  const isCorrect = i === questions[currentIdx].correctAnswer;
                  return (
                    <button 
                      key={i} 
                      onClick={() => handleAnswer(i)} 
                      disabled={isAnswered}
                      className={`relative w-full p-4 text-left rounded-xl text-white font-black text-sm md:text-base transition-all flex items-center gap-3 active:scale-[0.98]
                        ${isAnswered ? 
                          (isCorrect ? 'bg-emerald-500 shadow-none' : 'bg-slate-200 text-slate-400 shadow-none opacity-40') 
                          : OPTION_STYLES[i]}`}
                    >
                      <span className="flex-shrink-0 w-7 h-7 md:w-9 md:h-9 bg-white/20 rounded-lg flex items-center justify-center text-xs md:text-sm">{String.fromCharCode(65+i)}</span>
                      <span className="flex-1 drop-shadow-sm leading-tight">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {feedback !== 'NONE' && ( feedback === 'CORRECT' ? (
                <div className="mt-6 p-4 rounded-xl bg-emerald-50 border-l-4 border-emerald-500 animate-in zoom-in slide-in-from-top-2">
                  <p className="font-black text-emerald-700 text-sm mb-0.5">{feedbackMsg}</p>
                  <p className="text-slate-600 text-[10px] font-medium italic">{questions[currentIdx]?.explanation}</p>
                </div>
              ) : (
                <div className="mt-6 p-4 rounded-xl bg-rose-50 border-l-4 border-rose-500 animate-in shake">
                  <p className="font-black text-rose-700 text-sm mb-0.5">{feedbackMsg}</p>
                  <p className="text-slate-600 text-[10px] font-medium italic">{questions[currentIdx]?.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase === 'CERT' && (
        <div className="w-full flex flex-col items-center animate-in fade-in duration-500 pb-10">
           <div 
             className="w-full max-w-sm rounded-xl border-[8px] p-5 shadow-xl relative mt-4 overflow-hidden"
             style={{ backgroundColor: LEVEL_CONFIG[quizLevel].certBg, borderColor: LEVEL_CONFIG[quizLevel].certBorder }}
           >
                <div className="text-center mb-4">
                    <h1 className="text-2xl font-bold text-slate-800 cert-font uppercase tracking-tighter">Certificate of Achievement</h1>
                    <p className="text-[9px] font-bold text-slate-500 -mt-1 uppercase">Giấy chứng nhận hoàn thành</p>
                    <div className="h-0.5 w-12 bg-slate-300 mx-auto rounded-full mt-1 opacity-50"></div>
                </div>
                
                <div className="flex flex-col items-center gap-3 mb-4">
                    {userPhoto && <img src={userPhoto} className="w-20 h-28 object-cover border-2 border-white shadow-sm rounded-md" />}
                    <div className="text-center">
                        <p className="text-[8px] font-black uppercase text-slate-400">Awarded to student / Tặng cho em</p>
                        <h2 className="text-2xl font-black text-rose-600 border-b border-rose-100 mb-1">{userName || "Student"}</h2>
                        <p className="text-[11px] font-bold text-slate-600">Class / Lớp: {userClass}</p>
                    </div>
                </div>

                <div className="bg-white/60 p-3 rounded-lg text-center mb-4 border border-white">
                    <p className="text-[9px] font-black uppercase text-slate-500 mb-0.5">Level Achievement / Cấp độ</p>
                    <p className="text-sm font-black text-slate-800 mb-1">{LEVEL_CONFIG[quizLevel].badge}</p>
                    <p className="text-2xl font-black text-emerald-600">{finalScore10}/10</p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase">Final Score / Điểm tổng kết</p>
                </div>

                <div className="flex justify-between items-end">
                    <div className="text-left">
                        <p className="text-[7px] font-black text-slate-400 uppercase">Issue Date / Ngày cấp</p>
                        <p className="font-bold text-[10px]">{new Date().toLocaleDateString('vi-VN')}</p>
                    </div>
                    <div className="text-right">
                        <p className="sig-font text-2xl text-indigo-900 leading-none">Mrs. Hương</p>
                        <p className="text-[8px] font-black border-t border-slate-300 pt-0.5 mt-0.5 uppercase tracking-tighter">English Teacher / Giáo viên</p>
                    </div>
                </div>
           </div>
           
           <div className="w-full max-w-sm mt-6 space-y-3 px-2">
                <button onClick={downloadCert} className="w-full bg-emerald-600 text-white py-4 rounded-xl font-black text-sm shadow-md active:scale-95 transition-all uppercase tracking-widest">Lưu chứng nhận 💾</button>
                <button onClick={() => setPhase('LEVEL')} className="w-full bg-white text-sky-600 py-3.5 rounded-xl font-black border border-sky-100 shadow-sm text-sm uppercase tracking-widest">Thử thách lại 🔄</button>
           </div>
           <p className="mt-6 text-[9px] text-slate-400 font-black uppercase text-center px-8 opacity-70 italic">Em đã hoàn thành rất tốt chương trình Anh 6 HK1. Hãy tiếp tục phát huy nhé!</p>
        </div>
      )}
    </div>
  );
};

export default App;
