import { useState, useEffect } from 'react';
import { Phone, Delete, Mic, Pause, UserPlus, Hash, PhoneOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DialpadProps {
  compact?: boolean;
  onCallStart?: () => void;
  onCallEnd?: () => void;
  externalCallState?: 'idle' | 'ringing' | 'in_call' | 'wrap_up';
  value?: string;
  onChange?: (num: string) => void;
}

export function Dialpad({ compact = false, onCallStart, onCallEnd, externalCallState, value, onChange }: DialpadProps) {
  const [internalNumber, setInternalNumber] = useState('');
  const [internalIsCalling, setInternalIsCalling] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  const number = value !== undefined ? value : internalNumber;
  const setNumber = (newNum: string | ((prev: string) => string)) => {
    if (onChange) {
      onChange(typeof newNum === 'function' ? newNum(number) : newNum);
    } else {
      setInternalNumber(newNum);
    }
  };

  const isCalling = externalCallState ? (externalCallState === 'in_call' || externalCallState === 'ringing') : internalIsCalling;

  useEffect(() => {
    let interval: any;
    if (isCalling && externalCallState !== 'ringing') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [isCalling, externalCallState]);

  const handleDigitClick = (digit: string) => {
    if (number.length < 15) {
      setNumber(prev => prev + digit);
    }
  };

  const handleDelete = () => {
    setNumber(prev => prev.slice(0, -1));
  };

  const handleCall = () => {
    if (number.length > 0) {
      if (onCallStart) onCallStart();
      else setInternalIsCalling(true);
    }
  };

  const handleEndCall = () => {
    if (onCallEnd) onCallEnd();
    else setInternalIsCalling(false);
    setNumber('');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const formatNumber = (num: string) => {
    if (!num) return '';
    if (num.length > 3 && num.length <= 6) return `${num.slice(0, 3)}-${num.slice(3)}`;
    if (num.length > 6) return `${num.slice(0, 3)}-${num.slice(3, 6)}-${num.slice(6)}`;
    return num;
  };

  const digits = [
    { num: '1', letters: '' },
    { num: '2', letters: 'ABC' },
    { num: '3', letters: 'DEF' },
    { num: '4', letters: 'GHI' },
    { num: '5', letters: 'JKL' },
    { num: '6', letters: 'MNO' },
    { num: '7', letters: 'PQRS' },
    { num: '8', letters: 'TUV' },
    { num: '9', letters: 'WXYZ' },
    { num: '*', letters: '' },
    { num: '0', letters: '+' },
    { num: '#', letters: '' },
  ];

  return (
    <div className={`w-full max-w-[320px] mx-auto flex flex-col ${compact ? 'gap-4' : 'gap-6'}`}>
      
      {/* Display Area */}
      <div className="relative flex flex-col items-center justify-center min-h-[80px]">
        <AnimatePresence mode="wait">
          {isCalling ? (
            <motion.div 
              key="calling"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center"
            >
              <div className="text-sm font-medium text-emerald-500 mb-1 animate-pulse">
                {externalCallState === 'ringing' ? 'Ringing...' : 'Connected'}
              </div>
              <div className="text-3xl font-light text-slate-800 tracking-wider">{formatNumber(number)}</div>
              {externalCallState !== 'ringing' && (
                <div className="text-slate-500 font-mono mt-1">{formatTime(callDuration)}</div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="dialing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full relative flex items-center justify-center"
            >
              <input
                type="text"
                value={formatNumber(number)}
                readOnly
                placeholder="Enter number..."
                className="w-full text-center text-3xl font-light text-slate-800 bg-transparent outline-none placeholder:text-slate-300 tracking-wider"
              />
              {number.length > 0 && (
                <button 
                  onClick={handleDelete}
                  className="absolute right-0 p-2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <Delete size={24} />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Numpad */}
      <div className={`grid grid-cols-3 ${compact ? 'gap-3' : 'gap-4'} justify-items-center`}>
        {digits.map((item, idx) => (
          <button
            key={idx}
            onClick={() => handleDigitClick(item.num)}
            disabled={isCalling}
            className={`w-16 h-16 rounded-full flex flex-col items-center justify-center transition-all
              ${isCalling 
                ? 'opacity-50 cursor-not-allowed bg-slate-50 text-slate-400' 
                : 'bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-slate-700 shadow-sm border border-slate-100'
              }`}
          >
            <span className="text-2xl font-medium leading-none">{item.num}</span>
            {item.letters && <span className="text-[10px] text-slate-400 font-medium mt-0.5 tracking-widest">{item.letters}</span>}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mt-2 flex justify-center items-center gap-6">
        {isCalling ? (
          <>
            <button className="w-12 h-12 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-colors">
              <Mic size={20} />
            </button>
            <button 
              onClick={handleEndCall}
              className="w-16 h-16 rounded-full bg-rose-500 text-white flex items-center justify-center hover:bg-rose-600 shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95"
            >
              <PhoneOff size={28} />
            </button>
            <button className="w-12 h-12 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-colors">
              <Pause size={20} />
            </button>
          </>
        ) : (
          <button 
            onClick={handleCall}
            disabled={number.length === 0}
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all
              ${number.length > 0 
                ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-500/30 hover:scale-105 active:scale-95' 
                : 'bg-emerald-200 text-emerald-50 cursor-not-allowed'
              }`}
          >
            <Phone size={28} />
          </button>
        )}
      </div>

      {/* Extra Call Controls */}
      <AnimatePresence>
        {isCalling && !compact && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex justify-center gap-4 mt-4 pt-4 border-t border-slate-100"
          >
            <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-indigo-600 transition-colors">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200">
                <UserPlus size={18} />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-wider">Add</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-indigo-600 transition-colors">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200">
                <Hash size={18} />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-wider">Keypad</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
