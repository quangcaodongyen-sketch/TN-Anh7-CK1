
import React, { useState, useRef, useEffect } from 'react';
import { Question, DifficultyLevel, QuizPhase } from './types';
import { POOL_7 } from './constants';

const SHUFFLE = (pool: Question[], level: DifficultyLevel): Question[] => {
  return [...pool].sort(() => Math.random() - 0.5).slice(0, 20);
};

const SOUNDS = {
  correct: "https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3",
  wrong: "https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3",
  final: "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3"
};

const OPTION_COLORS = [
  "border-sky-200 bg-white text-sky-700",
  "border-emerald-200 bg-white text-emerald-700",
  "border-amber-200 bg-white text-amber-700",
  "border-purple-200 bg-white text-purple-700"
];

const LEVEL_CONFIG = {
  EASY: { label: "CƠ BẢN", color: "text-emerald-600", certBg: "#f0fff4", certBorder: "#48bb78", badge: "🥉 BRONZE - CƠ BẢN" },
  MEDIUM: { label: "THÔNG THẠO", color: "text-blue-600", certBg: "#ebf8ff", certBorder: "#4299e1", badge: "🥈 SILVER - THÔNG THẠO" },
  HARD: { label: "THỬ THÁCH", color: "text-rose-600", certBg: "#fffaf0", certBorder: "#ed8936", badge: "🥇 GOLD - THỬ THÁCH" }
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
    setQuestions(SHUFFLE(POOL_7, level));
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
      setTimeout(() => setShowPlusTen(false), 3100); 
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
    }, 2200); 
  };

  const finalScore10 = Number(((score / 20) * 10).toFixed(1));

  const downloadCert = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const config = LEVEL_CONFIG[quizLevel];
    
    ctx.fillStyle = config.certBg;
    ctx.fillRect(0, 0, 1200, 800);
    ctx.strokeStyle = config.certBorder;
    ctx.lineWidth = 30;
    ctx.strokeRect(40, 40, 1120, 720);
    
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1a202c';
    ctx.font = 'bold 70px "Playfair Display"';
    ctx.fillText('CERTIFICATE OF ACHIEVEMENT', 600, 150);
    ctx.font = 'bold 22px "Quicksand"';
    ctx.fillStyle = '#4a5568';
    ctx.fillText('GIẤY CHỨNG NHẬN HOÀN THÀNH XUẤT SẮC', 600, 190);

    ctx.font = 'bold 30px "Quicksand"';
    ctx.fillStyle = config.certBorder;
    ctx.fillText(`${config.badge}`, 600, 240);

    ctx.fillStyle = '#d32f2f';
    ctx.font = 'bold 75px "Quicksand"';
    ctx.fillText(userName.toUpperCase(), 600, 360);
    
    ctx.fillStyle = '#4a5568';
    ctx.font = '600 32px "Quicksand"';
    ctx.fillText(`Class / Lớp: ${userClass}`, 600, 420);

    ctx.font = 'italic 26px "Quicksand"';
    ctx.fillText('Successfully completed Semester 1 Review - English 7', 600, 490);
    ctx.font = 'italic 18px "Quicksand"';
    ctx.fillText('(Đã hoàn thành chương trình ôn tập Học kỳ 1 - Tiếng Anh 7)', 600, 520);

    ctx.font = 'bold 90px "Quicksand"';
    ctx.fillStyle = '#2c5282';
    ctx.fillText(`${finalScore10}/10`, 600, 640);
    ctx.font = 'bold 22px "Quicksand"';
    ctx.fillStyle = '#718096';
    ctx.fillText('FINAL SCORE / ĐIỂM SỐ TỔNG KẾT', 600, 680);

    if (userPhoto) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 880, 80, 220, 280);
        finish();
      };
      img.src = userPhoto;
    } else finish();
    
    function finish() {
      const link = document.createElement('a');
      link.download = `ChungNhan_English7_${userName}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex flex-col items-center p-4 md:p-8 font-sans select-none overflow-x-hidden">
      <audio ref={audioRef} />

      {phase === 'REG' && (
        <div className="w-full max-w-lg mt-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="text-center mb-10">
            <div className="inline-block p-4 bg-white rounded-full shadow-2xl mb-6 border-4 border-sky-400 animate-pulse-soft">
              <span className="text-6xl">✨</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-sky-600 mb-2 uppercase italic tracking-tighter drop-shadow-sm">
              English 7 🏆
            </h1>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.3em] mb-4">Semester 1 Review Challenge</p>
            <div className="bg-sky-600 h-1.5 w-24 mx-auto rounded-full mb-6"></div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-700 leading-relaxed px-4">
              Chào mừng em đến với đấu trường trí tuệ của <span className="text-sky-600">Mrs. Hương</span>!
            </h2>
            <p className="text-slate-500 mt-3 font-medium">Hành trình chinh phục 10 điểm Tiếng Anh bắt đầu từ đây.</p>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border-b-[16px] border-sky-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-sky-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
            
            <div className="relative space-y-6">
              <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 ml-4 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-sky-400 rounded-full"></span> Họ và tên học sinh
                  </label>
                  <input 
                    type="text" 
                    placeholder="Nhập tên của em..." 
                    className="w-full px-6 py-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100 outline-none transition-all text-lg shadow-inner" 
                    value={userName} 
                    onChange={e => setUserName(e.target.value)} 
                  />
              </div>
              <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 ml-4 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span> Lớp học của em
                  </label>
                  <input 
                    type="text" 
                    placeholder="Ví dụ: 7A1" 
                    className="w-full px-6 py-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100 outline-none transition-all text-lg shadow-inner" 
                    value={userClass} 
                    onChange={e => setUserClass(e.target.value)} 
                  />
              </div>
              
              <div className="pt-4">
                <button 
                  disabled={!userName || !userClass} 
                  onClick={() => setPhase('PHOTO')} 
                  className="w-full bg-sky-600 hover:bg-sky-500 text-white py-6 rounded-[2rem] font-black shadow-xl shadow-sky-200 uppercase text-lg tracking-widest disabled:opacity-20 disabled:shadow-none active:scale-95 transition-all flex items-center justify-center gap-4 border-b-8 border-sky-800"
                >
                  Sẵn sàng chưa? Đi thôi 🚀
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-12 flex justify-center gap-6 opacity-40">
             <div className="flex flex-col items-center">
               <span className="text-3xl">🎮</span>
               <span className="text-[10px] font-bold uppercase mt-1">Vui nhộn</span>
             </div>
             <div className="flex flex-col items-center">
               <span className="text-3xl">📚</span>
               <span className="text-[10px] font-bold uppercase mt-1">Bổ ích</span>
             </div>
             <div className="flex flex-col items-center">
               <span className="text-3xl">🎓</span>
               <span className="text-[10px] font-bold uppercase mt-1">Thành tích</span>
             </div>
          </div>
        </div>
      )}

      {phase === 'PHOTO' && (
        <div className="w-full max-w-sm bg-white p-6 rounded-[2.5rem] shadow-xl mt-4 text-center animate-in zoom-in duration-300">
          <h2 className="text-2xl font-black text-slate-800 mb-4 uppercase italic">Ảnh đại diện 📸</h2>
          <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (ev) => setUserPhoto(ev.target?.result as string);
              reader.readAsDataURL(file);
            }
          }} />
          {!userPhoto ? (
            <button onClick={() => fileInputRef.current?.click()} className="w-full py-14 bg-sky-50 text-sky-600 rounded-[2rem] border-4 border-dashed border-sky-200 flex flex-col items-center gap-4 active:scale-95 transition-all">
              <span className="text-6xl animate-bounce">🤳</span>
              <span className="font-black text-xs uppercase tracking-widest">Tải ảnh học sinh</span>
            </button>
          ) : (
            <div className="space-y-5">
              <div className="relative inline-block w-full">
                <img src={userPhoto} className="w-full rounded-[2rem] shadow-md aspect-[3/4] object-cover border-8 border-sky-50 mx-auto max-h-[320px]" />
                <div className="absolute -top-3 -right-3 bg-rose-500 text-white p-2 rounded-full shadow-lg">✨</div>
              </div>
              <button onClick={() => setPhase('LEVEL')} className="w-full py-4.5 bg-emerald-600 text-white rounded-2xl font-black text-base shadow-lg uppercase tracking-widest border-b-4 border-emerald-800">Bắt đầu ➡️</button>
              <button onClick={() => setUserPhoto(null)} className="text-slate-400 font-bold text-[10px] uppercase underline hover:text-sky-600">Thay đổi ảnh</button>
            </div>
          )}
        </div>
      )}

      {phase === 'LEVEL' && (
        <div className="w-full max-w-sm bg-white p-7 rounded-[2.5rem] shadow-xl mt-6 animate-in fade-in slide-in-from-bottom-6 text-center">
            <h2 className="text-2xl font-black text-slate-800 mb-6 uppercase italic">Độ khó 🎮</h2>
            <div className="space-y-4">
                <button onClick={() => startQuiz('EASY')} className="w-full p-5 bg-emerald-50 border-b-4 border-emerald-200 rounded-[1.5rem] flex items-center justify-between active:scale-95 transition-all">
                    <span className="text-3xl">🌱</span>
                    <span className="font-black text-emerald-700 text-base">CƠ BẢN</span>
                    <span className="text-[10px] font-black text-emerald-500 bg-white px-3 py-1 rounded-full uppercase">Easy</span>
                </button>
                <button onClick={() => startQuiz('MEDIUM')} className="w-full p-5 bg-blue-50 border-b-4 border-blue-200 rounded-[1.5rem] flex items-center justify-between active:scale-95 transition-all">
                    <span className="text-3xl">🌊</span>
                    <span className="font-black text-blue-700 text-base">THÔNG THẠO</span>
                    <span className="text-[10px] font-black text-blue-500 bg-white px-3 py-1 rounded-full uppercase">Med</span>
                </button>
                <button onClick={() => startQuiz('HARD')} className="w-full p-5 bg-rose-50 border-b-4 border-rose-200 rounded-[1.5rem] flex items-center justify-between active:scale-95 transition-all">
                    <span className="text-3xl">🔥</span>
                    <span className="font-black text-rose-700 text-base">THỬ THÁCH</span>
                    <span className="text-[10px] font-black text-rose-500 bg-white px-3 py-1 rounded-full uppercase">Hard</span>
                </button>
            </div>
        </div>
      )}

      {phase === 'QUIZ' && (
        <div className="w-full max-w-md animate-in slide-in-from-bottom-10 relative px-2 mb-20">
          {showPlusTen && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none">
                <div className="text-emerald-500 font-black text-9xl drop-shadow-2xl animate-float-up">+10</div>
            </div>
          )}
          
          <div className="flex justify-between items-center mb-4 px-4 bg-white/95 py-3.5 rounded-2xl shadow-md border border-sky-100">
            <div className="font-black text-sky-700 text-sm tracking-wide">⏱️ {Math.floor(timeLeft/60)}:{timeLeft%60 < 10 ? '0' : ''}{timeLeft%60}</div>
            <div className="px-4 py-1.5 bg-sky-600 text-white rounded-xl text-[11px] font-black uppercase tracking-widest">CÂU {currentIdx + 1}/20</div>
          </div>
          
          <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-b-[12px] border-slate-100">
            <div className="h-2.5 bg-slate-50"><div className="h-full bg-sky-500 transition-all duration-700 ease-out" style={{width: `${((currentIdx+1)/20)*100}%`}} /></div>
            <div className="p-6 md:p-10">
              <div className="flex justify-between items-center mb-6">
                 <span className="text-[11px] font-black text-slate-300 uppercase tracking-[0.2em]">{questions[currentIdx]?.unit}</span>
                 <span className={`text-[10px] font-black px-3 py-1 rounded-full ${LEVEL_CONFIG[questions[currentIdx].difficulty].color} bg-slate-50 border border-slate-100`}>{questions[currentIdx].difficulty}</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-10 leading-tight min-h-[5rem] text-center">
                {questions[currentIdx]?.question.split('______').map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && <span className="mx-1 border-b-4 border-sky-400 px-4 text-sky-600">?</span>}
                  </React.Fragment>
                ))}
              </h3>
              
              <div className="flex flex-col gap-4">
                {questions[currentIdx]?.options.map((opt, i) => {
                  const isAnswered = feedback !== 'NONE';
                  const isCorrect = i === questions[currentIdx].correctAnswer;
                  const colors = OPTION_COLORS[i];
                  
                  return (
                    <button 
                      key={i} 
                      onClick={() => handleAnswer(i)} 
                      disabled={isAnswered}
                      className={`relative w-full py-5 px-6 text-left rounded-2xl font-black text-lg transition-all flex items-center gap-5 active:scale-[0.96] border-2 shadow-sm
                        ${isAnswered ? 
                          (isCorrect ? 'bg-emerald-500 border-emerald-600 text-white scale-105 z-10 shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-300 opacity-40') 
                          : colors + ' hover:border-sky-400 hover:shadow-md'}`}
                    >
                      <span className={`flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-xl border-2 
                        ${isAnswered ? (isCorrect ? 'bg-white/20 border-white/40' : 'bg-slate-100 border-slate-200') : 'bg-slate-50 border-slate-100'}`}>
                        {String.fromCharCode(65+i)}
                      </span>
                      <span className="flex-1 leading-tight">{opt}</span>
                      {isAnswered && isCorrect && <span className="text-2xl animate-bounce">✨</span>}
                    </button>
                  );
                })}
              </div>

              {feedback !== 'NONE' && (
                <div className={`mt-10 p-6 rounded-[2rem] border-l-8 animate-in zoom-in slide-in-from-top-6 ${feedback === 'CORRECT' ? 'bg-emerald-50 border-emerald-500 shadow-emerald-100' : 'bg-rose-50 border-rose-500 shadow-rose-100'} shadow-xl`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{feedback === 'CORRECT' ? '✅' : '❌'}</span>
                    <p className={`font-black text-lg ${feedback === 'CORRECT' ? 'text-emerald-700' : 'text-rose-700'}`}>{feedbackMsg}</p>
                  </div>
                  <p className="text-slate-600 text-sm font-bold italic leading-relaxed pl-9">
                    {questions[currentIdx]?.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {phase === 'CERT' && (
        <div className="w-full flex flex-col items-center animate-in fade-in duration-700 pb-16 px-3">
           <div 
             className="w-full max-w-sm rounded-[2.5rem] border-[12px] p-7 shadow-2xl relative mt-4 overflow-hidden"
             style={{ backgroundColor: LEVEL_CONFIG[quizLevel].certBg, borderColor: LEVEL_CONFIG[quizLevel].certBorder }}
           >
                <div className="text-center mb-5">
                    <h1 className="text-2xl font-bold text-slate-800 cert-font uppercase tracking-tight leading-none">Certificate of Achievement</h1>
                    <p className="text-[10px] font-black text-slate-500 mt-1 uppercase tracking-[0.15em]">Giấy chứng nhận thành tích</p>
                    <div className="h-1 w-20 bg-slate-400 mx-auto rounded-full mt-3 opacity-20"></div>
                </div>
                
                <div className="flex flex-col items-center gap-5 mb-6">
                    {userPhoto && <img src={userPhoto} className="w-28 h-36 object-cover border-4 border-white shadow-2xl rounded-2xl rotate-1" />}
                    <div className="text-center">
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">Awarded to / Trao tặng học sinh</p>
                        <h2 className="text-3xl font-black text-rose-600 my-1">{userName || "Student"}</h2>
                        <p className="text-sm font-black text-slate-600 opacity-80 uppercase tracking-widest">Class / Lớp: {userClass}</p>
                    </div>
                </div>

                <div className="bg-white/90 p-5 rounded-[2rem] text-center mb-6 border-2 border-white/50 shadow-inner">
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Badge Achievement / Danh hiệu</p>
                    <p className="text-base font-black text-slate-800 mb-3">{LEVEL_CONFIG[quizLevel].badge}</p>
                    <div className="flex flex-col items-center">
                      <span className="text-5xl font-black text-emerald-600 tabular-nums">{finalScore10}/10</span>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Final Score / Điểm tổng kết</span>
                    </div>
                </div>

                <div className="flex justify-between items-end px-3">
                    <div className="text-left">
                        <p className="text-[9px] font-black text-slate-400 uppercase">Issue Date / Ngày cấp</p>
                        <p className="font-bold text-sm">{new Date().toLocaleDateString('vi-VN')}</p>
                    </div>
                    <div className="text-right">
                        <p className="sig-font text-4xl text-indigo-900 leading-none">Mrs. Hương</p>
                        <div className="h-[2px] w-28 bg-slate-300 ml-auto mt-2"></div>
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-tighter mt-1">English Teacher / Giáo viên</p>
                    </div>
                </div>
           </div>
           
           <div className="w-full max-w-sm mt-10 space-y-4 px-4">
                <button onClick={downloadCert} className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-lg active:scale-95 transition-all uppercase tracking-widest border-b-4 border-emerald-800">Lưu thành tích 💾</button>
                <button onClick={() => setPhase('LEVEL')} className="w-full bg-white text-sky-600 py-4.5 rounded-2xl font-black border-2 border-sky-100 shadow-md text-base uppercase tracking-widest active:scale-95 transition-all">Làm lại bài thi 🔄</button>
           </div>
           <p className="mt-10 text-xs text-slate-400 font-bold uppercase text-center px-12 opacity-80 italic leading-relaxed">Cô tin rằng em sẽ còn tiến xa hơn nữa. Hãy luôn giữ vững đam mê học Tiếng Anh nhé!</p>
        </div>
      )}
    </div>
  );
};

export default App;
