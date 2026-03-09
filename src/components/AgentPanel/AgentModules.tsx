import React from 'react';
import { Users, Voicemail, Search, Filter, Phone, Mail, Play, Trash2, Archive } from 'lucide-react';

const PageHeader = ({ title, description, icon: Icon, action }: any) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
        <Icon size={24} />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="text-slate-500 text-sm mt-1">{description}</p>
      </div>
    </div>
    {action && (
      <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
        {action}
      </button>
    )}
  </div>
);

const Toolbar = () => (
  <div className="flex flex-col sm:flex-row gap-4 mb-6">
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
      <input 
        type="text" 
        placeholder="Search..." 
        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
      />
    </div>
    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors text-sm font-medium">
      <Filter size={16} />
      Filters
    </button>
  </div>
);

export function Contacts() {
  const contacts = [
    { name: 'Alice Smith', company: 'TechCorp', phone: '+1 (555) 123-4567', email: 'alice@techcorp.com', status: 'Customer' },
    { name: 'Bob Johnson', company: 'Global Industries', phone: '+1 (555) 987-6543', email: 'bob@globalind.com', status: 'Lead' },
    { name: 'Charlie Davis', company: 'Startup Inc', phone: '+1 (555) 555-5555', email: 'charlie@startup.io', status: 'Prospect' },
    { name: 'Diana Prince', company: 'Amazonia', phone: '+1 (555) 111-2222', email: 'diana@amazonia.com', status: 'Customer' },
  ];

  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Contacts" description="Manage your leads, prospects, and customers." icon={Users} action="Add Contact" />
      <Toolbar />
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-medium">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Contact Info</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {contacts.map((contact, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{contact.name}</td>
                  <td className="px-6 py-4 text-slate-600">{contact.company}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-2 text-slate-600"><Phone size={14} /> {contact.phone}</span>
                      <span className="flex items-center gap-2 text-slate-500 text-xs"><Mail size={14} /> {contact.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      contact.status === 'Customer' ? 'bg-emerald-50 text-emerald-600' :
                      contact.status === 'Lead' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {contact.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm transition-colors">
                      Call Now
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function VoicemailModule() {
  const voicemails = [
    { from: '+1 (555) 123-4567', name: 'Alice Smith', date: 'Today, 10:45 AM', duration: '0:45', read: false },
    { from: '+1 (555) 987-6543', name: 'Unknown Caller', date: 'Yesterday, 4:20 PM', duration: '1:12', read: true },
    { from: '+1 (555) 555-5555', name: 'Charlie Davis', date: 'Mar 7, 2026', duration: '0:30', read: true },
  ];

  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Voicemail" description="Listen to and manage your voice messages." icon={Voicemail} />
      <Toolbar />
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {voicemails.map((vm, i) => (
            <div key={i} className={`p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-slate-50/50 ${!vm.read ? 'bg-indigo-50/30' : ''}`}>
              <div className="flex items-start gap-4">
                <button className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 hover:bg-indigo-200 transition-colors">
                  <Play size={18} className="ml-1" />
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`font-medium ${!vm.read ? 'text-slate-900 font-semibold' : 'text-slate-700'}`}>{vm.name}</h3>
                    {!vm.read && <span className="w-2 h-2 rounded-full bg-indigo-500"></span>}
                  </div>
                  <p className="text-sm text-slate-500 mt-1">{vm.from}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-400 font-medium">
                    <span>{vm.date}</span>
                    <span>•</span>
                    <span>{vm.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:ml-auto">
                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Call Back">
                  <Phone size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="Archive">
                  <Archive size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Delete">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
