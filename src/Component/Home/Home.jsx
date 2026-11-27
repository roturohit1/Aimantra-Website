import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { useNavigate } from '../../navigation';

function GlassRibbon() {
  return (
    <svg
      viewBox="0 0 760 720"
      className="w-full h-full"
      aria-hidden
      fill="none"
    >
      <defs>
        <linearGradient id="bandA" x1="620" y1="0" x2="180" y2="680" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4FBFF" />
          <stop offset="18%" stopColor="#9FD0FF" />
          <stop offset="46%" stopColor="#4C86F8" />
          <stop offset="70%" stopColor="#7C8BFF" />
          <stop offset="100%" stopColor="#FB7185" />
        </linearGradient>
        <linearGradient id="bandB" x1="200" y1="80" x2="700" y2="640" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="35%" stopColor="#7DD3FC" />
          <stop offset="68%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#F9A8D4" />
        </linearGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.7" />
        </linearGradient>
        <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="blurEdge" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>

      <ellipse cx="470" cy="390" rx="230" ry="150" fill="#DBEAFE" opacity="0.45" filter="url(#blurEdge)" />

      <g filter="url(#softGlow)" opacity="0.98">
        <path
          d="M430 -20
             C 620 40, 680 180, 520 270
             C 340 370, 140 330, 120 430
             C 100 540, 260 640, 430 600
             C 620 555, 700 430, 600 320
             C 500 210, 300 200, 250 290
             C 200 380, 300 460, 430 430"
          stroke="url(#bandA)"
          strokeWidth="70"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M500 30
             C 380 110, 220 150, 170 260
             C 110 390, 200 510, 360 530
             C 530 552, 640 450, 600 330"
          stroke="url(#bandB)"
          strokeWidth="52"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M450 0
             C 600 70, 640 180, 500 250
             C 350 330, 180 310, 160 400
             C 145 490, 280 570, 420 545"
          stroke="url(#sheen)"
          strokeWidth="16"
          strokeLinecap="round"
          opacity="0.9"
        />
      </g>
    </svg>
  );
}

function TrustRow() {
  return (
    <div className="mt-14">
      <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-slate-400 font-medium">
        <span className="w-8 h-px bg-slate-300" />
        Trusted by teams at
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-semibold text-slate-500">
        <span>Fortune 500</span>
        <span className="text-slate-300 font-normal">|</span>
        <span>Google</span>
        <span className="text-slate-300 font-normal">|</span>
        <span className="inline-flex items-center gap-2">
          <span className="grid grid-cols-2 gap-[2px]" aria-hidden>
            <span className="w-[7px] h-[7px] bg-[#F25022]" />
            <span className="w-[7px] h-[7px] bg-[#7FBA00]" />
            <span className="w-[7px] h-[7px] bg-[#00A4EF]" />
            <span className="w-[7px] h-[7px] bg-[#FFB900]" />
          </span>
          Microsoft
        </span>
        <span className="text-slate-300 font-normal">|</span>
        <span className="inline-flex items-center gap-2">
          <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
            <path
              d="M4.4 11C1.7 11 .2 8.7.2 6S1.7 1 4.4 1c1.6 0 2.8.9 3.9 2.4C9.4 1.9 10.6 1 12.2 1c2.7 0 4.2 2.3 4.2 5s-1.5 5-4.2 5c-1.6 0-2.8-.9-3.9-2.4C7.2 10.1 6 11 4.4 11z"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.3"
            />
          </svg>
          Meta
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden bg-[#F3F7FC] flex items-center">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-32 -left-24 w-[480px] h-[420px] rounded-full bg-[#E7F1FF] blur-[40px]" />
        <div className="absolute top-0 right-0 w-[58%] h-full bg-gradient-to-l from-[#EAF3FF] via-[#F7FAFF] to-transparent" />
        <div className="absolute bottom-[-120px] right-[6%] w-[380px] h-[280px] rounded-full bg-[#FDE2EA] opacity-70 blur-[80px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-6 lg:px-12 pt-28 pb-10 grid md:grid-cols-2 items-center gap-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            className="text-[3.15rem] sm:text-6xl lg:text-[5.05rem] font-extrabold leading-[0.92] tracking-[-0.045em] text-[#0B1020]"
            style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}
          >
            <span className="text-[#E10613]">Ai</span>Mantra
            <br />
            Build{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #2F6BFF 0%, #5B5BF0 48%, #7A3FF2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Better.
            </span>
          </h1>

          <p
            className="mt-6 max-w-[440px] text-[16.5px] leading-[1.65] text-slate-500"
            style={{ fontFamily: "Inter, 'DM Sans', sans-serif" }}
          >
            A powerful infrastructure platform for developers building modern,
            production-ready applications — at scale.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 h-12 pl-6 pr-5 rounded-full text-white text-[15px] font-semibold shadow-[0_10px_24px_rgba(59,108,255,0.35)] hover:brightness-110 transition"
              style={{ background: 'linear-gradient(90deg, #3B6CFF 0%, #6D4AFF 100%)' }}
            >
              Start Building
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-3 text-[15px] font-semibold text-slate-800 hover:text-[#2F6BFF] transition"
            >
              <span className="w-11 h-11 rounded-full bg-white shadow-[0_8px_22px_rgba(15,23,42,0.08)] border border-white flex items-center justify-center">
                <Play size={15} className="fill-slate-900 text-slate-900 ml-0.5" />
              </span>
              Explore Services
            </button>
          </div>

          <TrustRow />
        </motion.div>

        <div className="relative h-[460px] hidden md:block">
          <div className="absolute right-0 top-0 w-[540px] h-[540px]">
            <GlassRibbon />
          </div>
          <div className="absolute top-[16%] left-[2%] z-10 bg-white/95 backdrop-blur-md rounded-2xl pl-2.5 pr-4 py-2.5 flex items-center gap-3 shadow-[0_16px_40px_rgba(59,108,255,0.12)] border border-white">
            <span className="w-10 h-10 rounded-xl bg-[#EEF3FF] text-[#3B6CFF] flex items-center justify-center text-[13px] font-semibold">
              &lt;/&gt;
            </span>
            <span className="leading-tight text-left">
              <span className="block text-[13px] font-semibold text-slate-800">Innovative Solutions</span>
              <span className="block text-[12px] text-slate-400">for a Smarter Tomorrow</span>
            </span>
          </div>
        </div>
      </div>

      <style>{`
      `}</style>
    </section>
  );
}
