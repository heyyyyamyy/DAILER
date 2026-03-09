import { useState } from 'react';
import { 
  Plus, 
  Settings, 
  UploadCloud, 
  PhoneCall, 
  PhoneIncoming, 
  PhoneOutgoing, 
  List, 
  Users,
  FileText,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Edit3
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormBuilderModal } from './FormBuilderModal';
import { useCampaigns, DialMode, CustomForm } from '../../store/CampaignContext';

export function CampaignManagement() {
  const { campaigns, setCampaigns, forms, setForms } = useCampaigns();
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(campaigns[0].id);
  const [activeTab, setActiveTab] = useState<'processes' | 'dispositions' | 'leadsets' | 'forms'>('processes');
  
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingForm, setEditingForm] = useState<CustomForm | null>(null);

  const selectedCampaign = campaigns.find(c => c.id === selectedCampaignId)!;

  const handleProcessModeChange = (processId: string, newMode: DialMode) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === selectedCampaignId) {
        return {
          ...c,
          processes: c.processes.map(p => p.id === processId ? { ...p, dialMode: newMode } : p)
        };
      }
      return c;
    }));
  };

  const handleProcessFormChange = (processId: string, formId: string) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === selectedCampaignId) {
        return {
          ...c,
          processes: c.processes.map(p => p.id === processId ? { ...p, assignedFormId: formId } : p)
        };
      }
      return c;
    }));
  };

  const handleLeadsetAssignment = (leadsetId: string, processId: string) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === selectedCampaignId) {
        return {
          ...c,
          leadsets: c.leadsets.map(l => l.id === leadsetId ? { ...l, assignedProcessId: processId } : l)
        };
      }
      return c;
    }));
  };

  const handleSaveForm = (form: CustomForm) => {
    if (editingForm) {
      setForms(forms.map(f => f.id === form.id ? form : f));
    } else {
      setForms([...forms, form]);
    }
  };

  const handleDeleteForm = (formId: string) => {
    if (confirm('Are you sure you want to delete this form? It will be removed from all assigned processes.')) {
      setForms(forms.filter(f => f.id !== formId));
      // Also remove it from any processes that had it assigned
      setCampaigns(prev => prev.map(c => ({
        ...c,
        processes: c.processes.map(p => p.assignedFormId === formId ? { ...p, assignedFormId: undefined } : p)
      })));
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      {/* Left Sidebar - Campaign List */}
      <div className="w-full lg:w-80 flex flex-col gap-4 shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Campaigns</h2>
          <button className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors">
            <Plus size={20} />
          </button>
        </div>
        
        <div className="flex flex-col gap-2 overflow-y-auto pr-2">
          {campaigns.map(campaign => (
            <button
              key={campaign.id}
              onClick={() => setSelectedCampaignId(campaign.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                selectedCampaignId === campaign.id 
                  ? 'bg-white border-indigo-500 shadow-sm ring-1 ring-indigo-500' 
                  : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-slate-800 truncate pr-2">{campaign.name}</span>
                <span className={`w-2 h-2 rounded-full shrink-0 ${campaign.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <div className="flex items-center gap-1"><Settings size={12} /> {campaign.processes.length} Processes</div>
                <div className="flex items-center gap-1"><Users size={12} /> {campaign.processes.reduce((acc, p) => acc + p.agentCount, 0)} Agents</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Content - Campaign Details */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden min-h-[600px]">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-slate-50/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{selectedCampaign.name}</h1>
              <p className="text-slate-500 text-sm mt-1">Manage processes, dispositions, and leads for this campaign.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-full border border-emerald-200">
                Active
              </span>
              <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                Edit Campaign
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-6 border-b border-slate-200">
            {[
              { id: 'processes', label: 'Processes & Dialing', icon: Settings },
              { id: 'dispositions', label: 'Call Dispositions', icon: List },
              { id: 'leadsets', label: 'Leadsets & Assignment', icon: Users },
              { id: 'forms', label: 'Custom Forms', icon: FileText },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                    isActive 
                      ? 'border-indigo-500 text-indigo-600' 
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* PROCESSES TAB */}
            {activeTab === 'processes' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-800">Campaign Processes</h3>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 text-sm font-medium rounded-lg hover:bg-indigo-100 transition-colors">
                    <Plus size={16} /> Add Process
                  </button>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                  {selectedCampaign.processes.map(process => (
                    <div key={process.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-slate-900 text-lg">{process.name}</h4>
                          <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                            <Users size={14} /> {process.agentCount} Agents Assigned
                          </div>
                        </div>
                        <button className="text-slate-400 hover:text-indigo-600 transition-colors"><Settings size={18} /></button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Dialing Mode</label>
                          <div className="grid grid-cols-1 gap-2">
                            <DialModeOption 
                              selected={process.dialMode === 'auto_preview'}
                              onClick={() => handleProcessModeChange(process.id, 'auto_preview')}
                              icon={PhoneCall}
                              title="Preview Auto-dialer"
                              description="Agents receive calls sequentially. Manual dialing is disabled."
                            />
                            <DialModeOption 
                              selected={process.dialMode === 'inbound'}
                              onClick={() => handleProcessModeChange(process.id, 'inbound')}
                              icon={PhoneIncoming}
                              title="Inbound Only"
                              description="Process only receives incoming calls from queues."
                            />
                            <DialModeOption 
                              selected={process.dialMode === 'manual'}
                              onClick={() => handleProcessModeChange(process.id, 'manual')}
                              icon={PhoneOutgoing}
                              title="Manual Outbound"
                              description="Agents can manually dial numbers using the dialpad."
                            />
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                          <label className="block text-sm font-medium text-slate-700 mb-2">Assigned Custom Form</label>
                          <select 
                            value={process.assignedFormId || ''}
                            onChange={(e) => handleProcessFormChange(process.id, e.target.value)}
                            className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-700"
                          >
                            <option value="">None (No extra info required)</option>
                            {forms.map(f => (
                              <option key={f.id} value={f.id}>{f.name}</option>
                            ))}
                          </select>
                          <p className="text-xs text-slate-500 mt-1.5">This form will be displayed to agents during calls in this process.</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* DISPOSITIONS TAB */}
            {activeTab === 'dispositions' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">Call Dispositions</h3>
                    <p className="text-sm text-slate-500">Define the possible outcomes agents can select after a call.</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50 flex gap-3">
                    <input 
                      type="text" 
                      placeholder="e.g., Interested, Call Back Later, Wrong Number..." 
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <select className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500">
                      <option value="success">Success</option>
                      <option value="neutral">Neutral</option>
                      <option value="failure">Failure</option>
                    </select>
                    <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
                      Add Disposition
                    </button>
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {selectedCampaign.dispositions.map(disp => (
                      <li key={disp.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                          {disp.type === 'success' && <CheckCircle2 size={18} className="text-emerald-500" />}
                          {disp.type === 'neutral' && <Clock size={18} className="text-amber-500" />}
                          {disp.type === 'failure' && <XCircle size={18} className="text-rose-500" />}
                          <span className="font-medium text-slate-700">{disp.label}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full uppercase tracking-wider ${
                            disp.type === 'success' ? 'bg-emerald-100 text-emerald-700' :
                            disp.type === 'neutral' ? 'bg-amber-100 text-amber-700' :
                            'bg-rose-100 text-rose-700'
                          }`}>
                            {disp.type}
                          </span>
                          <button className="text-slate-400 hover:text-rose-600 transition-colors p-1">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* LEADSETS TAB */}
            {activeTab === 'leadsets' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">Leadsets & Assignment</h3>
                    <p className="text-sm text-slate-500">Upload candidate/lead lists and assign them to processes.</p>
                  </div>
                </div>

                {/* Upload Area */}
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 bg-white flex flex-col items-center justify-center text-center hover:bg-slate-50 hover:border-indigo-400 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud size={24} />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">Click to upload or drag and drop</h4>
                  <p className="text-xs text-slate-500 mb-4">CSV, Excel files up to 50MB</p>
                  <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium shadow-sm group-hover:border-indigo-300">
                    Select File
                  </button>
                </div>

                {/* Uploaded Leadsets */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50">
                    <h4 className="font-semibold text-slate-800">Uploaded Leadsets</h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 bg-slate-50/50">
                          <th className="px-6 py-3 font-semibold">File Name</th>
                          <th className="px-6 py-3 font-semibold">Total Leads</th>
                          <th className="px-6 py-3 font-semibold">Upload Date</th>
                          <th className="px-6 py-3 font-semibold">Assigned Process</th>
                          <th className="px-6 py-3 font-semibold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedCampaign.leadsets.map(leadset => (
                          <tr key={leadset.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <FileText size={16} className="text-indigo-500" />
                                <span className="font-medium text-slate-900">{leadset.filename}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600">{leadset.count.toLocaleString()}</td>
                            <td className="px-6 py-4 text-sm text-slate-600">{leadset.uploadDate}</td>
                            <td className="px-6 py-4">
                              <select 
                                value={leadset.assignedProcessId || ''}
                                onChange={(e) => handleLeadsetAssignment(leadset.id, e.target.value)}
                                className="w-full max-w-[200px] text-sm bg-white border border-slate-300 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-700"
                              >
                                <option value="" disabled>Select Process...</option>
                                {selectedCampaign.processes.map(p => (
                                  <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                              </select>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-slate-400 hover:text-rose-600 transition-colors p-1">
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                        {selectedCampaign.leadsets.length === 0 && (
                          <tr>
                            <td colSpan={5} className="px-6 py-8 text-center text-slate-500 text-sm">
                              No leadsets uploaded for this campaign yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* FORMS TAB */}
            {activeTab === 'forms' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">Custom Forms</h3>
                    <p className="text-sm text-slate-500">Create forms to collect extra info during calls. Forms can be reused across campaigns.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setEditingForm(null);
                      setIsFormModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                  >
                    <Plus size={16} /> Create Form
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {forms.map(form => (
                    <div key={form.id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
                      <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                        <h4 className="font-semibold text-slate-800">{form.name}</h4>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setEditingForm(form);
                              setIsFormModalOpen(true);
                            }}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button 
                            onClick={() => handleDeleteForm(form.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="p-4 flex-1">
                        <div className="space-y-3">
                          {form.fields.map(field => (
                            <div key={field.id} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-slate-50/50">
                              <span className="text-sm font-medium text-slate-700">{field.label}</span>
                              <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-200 text-slate-600 uppercase tracking-wider">
                                {field.type}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="p-4 border-t border-slate-100 bg-slate-50/50 text-xs text-slate-500">
                        Assigned to {campaigns.flatMap(c => c.processes).filter(p => p.assignedFormId === form.id).length} processes
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {isFormModalOpen && (
        <FormBuilderModal 
          isOpen={isFormModalOpen}
          onClose={() => {
            setIsFormModalOpen(false);
            setEditingForm(null);
          }}
          onSave={handleSaveForm}
          initialForm={editingForm}
        />
      )}
    </div>
  );
}

function DialModeOption({ selected, onClick, icon: Icon, title, description }: any) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
        selected 
          ? 'bg-indigo-50 border-indigo-500 ring-1 ring-indigo-500' 
          : 'bg-white border-slate-200 hover:border-indigo-300'
      }`}
    >
      <div className={`mt-0.5 p-1.5 rounded-md ${selected ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
        <Icon size={16} />
      </div>
      <div className="flex-1">
        <h5 className={`text-sm font-semibold ${selected ? 'text-indigo-900' : 'text-slate-700'}`}>{title}</h5>
        <p className={`text-xs mt-0.5 ${selected ? 'text-indigo-700/80' : 'text-slate-500'}`}>{description}</p>
      </div>
      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
        selected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
      }`}>
        {selected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
      </div>
    </div>
  );
}
