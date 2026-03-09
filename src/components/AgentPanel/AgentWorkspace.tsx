import { useState, useEffect } from 'react';
import { Phone, User, Building, Mail, MapPin, CheckCircle2, Clock, XCircle, Play, PhoneIncoming, Pause, Mic, PhoneOff, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialpad } from './Dialpad';
import { useCampaigns, DialMode } from '../../store/CampaignContext';

type CallState = 'idle' | 'ringing' | 'in_call' | 'wrap_up';

const mockLead = {
  name: 'Alex Johnson',
  company: 'TechFlow Inc.',
  phone: '+1 (555) 284-8921',
  email: 'alex.j@techflow.com',
  location: 'San Francisco, CA',
  history: 'Last called 2 days ago. Requested callback.'
};

export function AgentWorkspace() {
  const { campaigns, forms } = useCampaigns();
  const [mode, setMode] = useState<DialMode>('auto_preview');
  const [callState, setCallState] = useState<CallState>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const [selectedDisposition, setSelectedDisposition] = useState<string | null>(null);
  const [manualNumber, setManualNumber] = useState('');
  const [formData, setFormData] = useState<Record<string, any>>({});

  // Find the active campaign and process based on mode (mocking agent assignment)
  const activeCampaign = campaigns[0];
  const activeProcess = activeCampaign?.processes.find(p => p.dialMode === mode) || activeCampaign?.processes[0];
  const activeForm = forms.find(f => f.id === activeProcess?.assignedFormId);
  const dispositions = activeCampaign?.dispositions || [];

  // Match lead if manual number matches digits of mockLead
  const matchedLead = (mode === 'manual' && manualNumber.replace(/\D/g, '') === '15552848921') ? mockLead : null;
  
  // In auto_preview or inbound (when ringing/in_call), we always show the mockLead.
  const activeLead = mode === 'manual' ? matchedLead : (mode === 'inbound' && callState === 'idle' ? null : mockLead);

  useEffect(() => {
    let interval: any;
    if (callState === 'in_call') {
      interval = setInterval(() => setCallDuration(p => p + 1), 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [callState]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStartCall = () => {
    setCallState('ringing');
    setTimeout(() => setCallState('in_call'), 2000);
  };

  const handleEndCall = () => {
    setCallState('wrap_up');
  };

  const handleSaveDisposition = () => {
    setSelectedDisposition(null);
    setFormData({});
    setCallState('idle');
    if (mode === 'manual') setManualNumber('');
  };

  const simulateInbound = () => {
    setCallState('ringing');
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col h-full">
      {/* Header / Mode Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Agent Workspace</h2>
          <p className="text-sm text-slate-500">Current Campaign: Q4 Enterprise Sales</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-600 hidden sm:block">Active Process:</span>
          <select 
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as DialMode);
              setCallState('idle');
              setManualNumber('');
            }}
            disabled={callState !== 'idle'}
            className="text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-slate-800 disabled:opacity-50"
          >
            <option value="auto_preview">Sales Tier 1 (Preview Auto-dialer)</option>
            <option value="manual">Sales Tier 2 (Manual Outbound)</option>
            <option value="inbound">Inbound Queries (Inbound Only)</option>
          </select>
        </div>
      </div>

      {/* Main Workspace Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0 pb-6">
        
        {/* Left Column: Lead Info & Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center shrink-0">
            <h3 className="font-semibold text-slate-800">Contact Information</h3>
            {callState === 'in_call' && (
              <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                Live: {formatTime(callDuration)}
              </div>
            )}
          </div>
          
          <div className="p-6 flex-1 overflow-y-auto">
            {!activeLead ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                {mode === 'manual' ? (
                  <>
                    <User size={48} className="mb-4 opacity-20" />
                    <p>Dial a number to load contact info</p>
                    <p className="text-xs mt-2 opacity-60">(Try typing 15552848921)</p>
                  </>
                ) : (
                  <>
                    <PhoneIncoming size={48} className="mb-4 opacity-20" />
                    <p>Waiting for incoming calls...</p>
                    <button onClick={simulateInbound} className="mt-4 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm hover:bg-slate-200 font-medium transition-colors">
                      Simulate Call
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-8">
                {/* Lead Details */}
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold shrink-0">
                      {activeLead.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-slate-900">{activeLead.name}</h1>
                      <div className="flex items-center gap-2 text-slate-500 mt-1">
                        <Building size={16} />
                        <span>{activeLead.company}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 mt-6 border-t border-slate-100">
                    <div className="space-y-5">
                      <div>
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Phone Number</label>
                        <div className="flex items-center gap-2 text-slate-800 font-medium mt-1.5">
                          <Phone size={16} className="text-slate-400" />
                          {activeLead.phone}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email</label>
                        <div className="flex items-center gap-2 text-slate-800 font-medium mt-1.5">
                          <Mail size={16} className="text-slate-400" />
                          {activeLead.email}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-5">
                      <div>
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</label>
                        <div className="flex items-center gap-2 text-slate-800 font-medium mt-1.5">
                          <MapPin size={16} className="text-slate-400" />
                          {activeLead.location}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recent History</label>
                        <div className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {activeLead.history}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Custom Form Section */}
                {activeForm && (
                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-2 mb-4">
                      <FileText size={18} className="text-indigo-500" />
                      <h3 className="font-semibold text-slate-800">{activeForm.name}</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeForm.fields.map(field => (
                        <div key={field.id} className="space-y-1.5">
                          <label className="text-sm font-medium text-slate-700">{field.label}</label>
                          {field.type === 'text' && (
                            <input 
                              type="text" 
                              value={formData[field.id] || ''}
                              onChange={(e) => setFormData({...formData, [field.id]: e.target.value})}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                            />
                          )}
                          {field.type === 'select' && (
                            <select 
                              value={formData[field.id] || ''}
                              onChange={(e) => setFormData({...formData, [field.id]: e.target.value})}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                            >
                              <option value="" disabled>Select...</option>
                              {field.options?.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                              ))}
                            </select>
                          )}
                          {field.type === 'checkbox' && (
                            <div className="flex items-center gap-2 mt-2">
                              <input 
                                type="checkbox" 
                                checked={formData[field.id] || false}
                                onChange={(e) => setFormData({...formData, [field.id]: e.target.checked})}
                                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                              />
                              <span className="text-sm text-slate-600">Yes</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Script Area */}
                <div className="p-5 bg-amber-50 border border-amber-100 rounded-xl">
                  <h4 className="text-sm font-bold text-amber-800 mb-2">Campaign Script</h4>
                  <p className="text-sm text-amber-900/80 leading-relaxed">
                    "Hi {activeLead.name.split(' ')[0]}, this is [Your Name] from WorkHolo Dailer. I'm calling because you recently downloaded our Q4 Enterprise guide. Did you have a moment to discuss your current communication setup?"
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Controls & Dispositions */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 shrink-0">
            <h3 className="font-semibold text-slate-800">
              {callState === 'wrap_up' ? 'Call Disposition' : 'Dialer Controls'}
            </h3>
          </div>

          <div className="flex-1 p-6 flex flex-col overflow-y-auto">
            <AnimatePresence mode="wait">
              {callState === 'wrap_up' ? (
                <motion.div 
                  key="wrap_up"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col h-full"
                >
                  <p className="text-sm text-slate-600 mb-4">Select the outcome of the call with {activeLead?.name}:</p>
                  <div className="space-y-2 flex-1 overflow-y-auto pr-1">
                    {dispositions.map(disp => (
                      <button
                        key={disp.id}
                        onClick={() => setSelectedDisposition(disp.id)}
                        className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                          selectedDisposition === disp.id 
                            ? 'bg-indigo-50 border-indigo-500 ring-1 ring-indigo-500' 
                            : 'bg-white border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        <span className={`font-medium ${selectedDisposition === disp.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                          {disp.label}
                        </span>
                        {disp.type === 'success' && <CheckCircle2 size={18} className="text-emerald-500" />}
                        {disp.type === 'neutral' && <Clock size={18} className="text-amber-500" />}
                        {disp.type === 'failure' && <XCircle size={18} className="text-rose-500" />}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-3 shrink-0">
                    <textarea 
                      placeholder="Add call notes..." 
                      className="w-full p-3 border border-slate-200 rounded-xl text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    ></textarea>
                    <button 
                      onClick={handleSaveDisposition}
                      disabled={!selectedDisposition}
                      className="w-full py-3.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                    >
                      Save & Continue
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="controls"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col h-full items-center justify-center"
                >
                  {mode === 'manual' ? (
                    <div className="w-full scale-95 origin-top">
                      <Dialpad 
                        value={manualNumber}
                        onChange={setManualNumber}
                        onCallStart={handleStartCall} 
                        onCallEnd={handleEndCall} 
                        externalCallState={callState} 
                      />
                    </div>
                  ) : mode === 'auto_preview' ? (
                    <div className="flex flex-col items-center text-center w-full">
                      <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                        <Play size={32} className="text-indigo-600 ml-1" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2">Next Lead Ready</h3>
                      <p className="text-slate-500 text-sm mb-8">Review the contact information and start the call when ready.</p>
                      
                      {callState === 'idle' && (
                        <button 
                          onClick={handleStartCall}
                          className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
                        >
                          <Phone size={20} /> Dial {activeLead?.phone}
                        </button>
                      )}
                      
                      {callState === 'ringing' && (
                        <div className="w-full flex flex-col items-center">
                          <p className="text-emerald-500 font-medium mb-4 animate-pulse">Ringing...</p>
                          <button 
                            onClick={handleEndCall}
                            className="w-16 h-16 rounded-full bg-rose-500 text-white flex items-center justify-center hover:bg-rose-600 shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95"
                          >
                            <PhoneOff size={24} />
                          </button>
                        </div>
                      )}

                      {callState === 'in_call' && (
                        <div className="w-full flex flex-col items-center gap-6">
                          <div className="flex justify-center gap-4 w-full">
                            <button className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors flex flex-col items-center gap-1">
                              <Mic size={20} />
                              <span className="text-xs font-medium">Mute</span>
                            </button>
                            <button className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors flex flex-col items-center gap-1">
                              <Pause size={20} />
                              <span className="text-xs font-medium">Hold</span>
                            </button>
                          </div>
                          <button 
                            onClick={handleEndCall}
                            className="w-full py-4 bg-rose-500 text-white font-bold rounded-xl hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/30 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
                          >
                            <PhoneOff size={20} /> End Call
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-center w-full">
                      {callState === 'idle' ? (
                        <>
                          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                            <PhoneIncoming size={32} className="text-slate-400" />
                          </div>
                          <h3 className="text-xl font-bold text-slate-800 mb-2">Ready for Inbound</h3>
                          <p className="text-slate-500 text-sm">Your status is Available. Waiting for calls to be routed to you.</p>
                        </>
                      ) : callState === 'ringing' ? (
                        <>
                          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6 animate-bounce">
                            <PhoneIncoming size={32} className="text-emerald-500" />
                          </div>
                          <h3 className="text-xl font-bold text-slate-800 mb-2">Incoming Call</h3>
                          <p className="text-slate-500 text-sm mb-8">{activeLead?.phone}</p>
                          <div className="flex gap-4 w-full">
                            <button 
                              onClick={handleEndCall}
                              className="flex-1 py-3 bg-rose-100 text-rose-700 font-bold rounded-xl hover:bg-rose-200 transition-colors"
                            >
                              Decline
                            </button>
                            <button 
                              onClick={() => setCallState('in_call')}
                              className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/30"
                            >
                              Answer
                            </button>
                          </div>
                        </>
                      ) : (
                        <div className="w-full flex flex-col items-center gap-6">
                          <div className="flex justify-center gap-4 w-full">
                            <button className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors flex flex-col items-center gap-1">
                              <Mic size={20} />
                              <span className="text-xs font-medium">Mute</span>
                            </button>
                            <button className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors flex flex-col items-center gap-1">
                              <Pause size={20} />
                              <span className="text-xs font-medium">Hold</span>
                            </button>
                          </div>
                          <button 
                            onClick={handleEndCall}
                            className="w-full py-4 bg-rose-500 text-white font-bold rounded-xl hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/30 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
                          >
                            <PhoneOff size={20} /> End Call
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
