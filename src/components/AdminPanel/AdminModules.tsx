import React from 'react';
import { Users, Building2, Network, PhoneCall, Mic, Clock, List, ShieldAlert, History, FileText, Settings, Headset, Plus, Search, MoreVertical, Filter, Play, Square, Download } from 'lucide-react';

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
        <Plus size={16} />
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

const DataTable = ({ columns, data }: { columns: string[], data: any[][] }) => (
  <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-medium">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="px-6 py-4">{col}</th>
            ))}
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="px-6 py-4 text-slate-700">{cell}</td>
              ))}
              <td className="px-6 py-4 text-right">
                <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                  <MoreVertical size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export function AgentMonitoring() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Agent Monitoring" description="Listen, whisper, or barge into active calls." icon={Headset} />
      <Toolbar />
      <DataTable 
        columns={['Agent Name', 'Status', 'Current Call', 'Duration', 'Campaign']}
        data={[
          ['John Doe', <span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full text-xs font-medium">On Call</span>, '+1 (555) 123-4567', '04:23', 'Sales Outbound'],
          ['Jane Smith', <span className="text-amber-600 bg-amber-50 px-2 py-1 rounded-full text-xs font-medium">Paused</span>, '-', '-', '-'],
          ['Mike Johnson', <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded-full text-xs font-medium">Waiting</span>, '-', '01:12', 'Support Inbound'],
        ]}
      />
    </div>
  );
}

export function UserManagement() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="User Management" description="Manage system users, roles, and permissions." icon={Users} action="Add User" />
      <Toolbar />
      <DataTable 
        columns={['Name', 'Email', 'Role', 'Status', 'Last Login']}
        data={[
          ['Admin User', 'admin@workholo.com', 'Administrator', 'Active', '2 mins ago'],
          ['John Doe', 'john@workholo.com', 'Agent', 'Active', '1 hour ago'],
          ['Jane Smith', 'jane@workholo.com', 'Manager', 'Active', '5 hours ago'],
        ]}
      />
    </div>
  );
}

export function TeamsGroups() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Teams & Groups" description="Organize users into functional teams." icon={Building2} action="Create Team" />
      <Toolbar />
      <DataTable 
        columns={['Team Name', 'Manager', 'Members', 'Status']}
        data={[
          ['Sales Tier 1', 'Jane Smith', '12', 'Active'],
          ['Support Escalations', 'Admin User', '5', 'Active'],
          ['Billing', 'Mike Johnson', '8', 'Active'],
        ]}
      />
    </div>
  );
}

export function Departments() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Departments" description="Manage organizational departments." icon={Network} action="Add Department" />
      <Toolbar />
      <DataTable 
        columns={['Department', 'Head', 'Teams', 'Total Users']}
        data={[
          ['Sales', 'Sarah Connor', '3', '45'],
          ['Customer Support', 'John Connor', '4', '62'],
          ['Operations', 'Kyle Reese', '2', '15'],
        ]}
      />
    </div>
  );
}

export function DIDs() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="My Numbers (DIDs)" description="Manage your inbound phone numbers." icon={PhoneCall} action="Buy Number" />
      <Toolbar />
      <DataTable 
        columns={['Phone Number', 'Friendly Name', 'Destination', 'Capabilities']}
        data={[
          ['+1 (800) 555-0199', 'Main Toll-Free', 'Main IVR', 'Voice, SMS'],
          ['+1 (212) 555-0122', 'NY Local Sales', 'Sales Queue', 'Voice'],
          ['+1 (415) 555-0188', 'SF Support', 'Support Queue', 'Voice, SMS'],
        ]}
      />
    </div>
  );
}

export function IVRRouting() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="IVR & Routing" description="Configure interactive voice response menus." icon={Mic} action="Create IVR" />
      <Toolbar />
      <DataTable 
        columns={['IVR Name', 'Description', 'Assigned Numbers', 'Status']}
        data={[
          ['Main Greeting', 'Primary business hours greeting', '2', 'Active'],
          ['After Hours', 'Out of office hours routing', '2', 'Active'],
          ['Holiday Menu', 'Special holiday routing', '0', 'Inactive'],
        ]}
      />
    </div>
  );
}

export function TimeManagement() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Time Management" description="Set business hours and holiday schedules." icon={Clock} action="Add Schedule" />
      <Toolbar />
      <DataTable 
        columns={['Schedule Name', 'Timezone', 'Type', 'Status']}
        data={[
          ['Standard Business Hours', 'America/New_York', 'Weekly', 'Active'],
          ['24/7 Support', 'UTC', 'Always Open', 'Active'],
          ['US Holidays 2026', 'America/New_York', 'Holiday', 'Active'],
        ]}
      />
    </div>
  );
}

export function LeadLists() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Lead Lists" description="Manage outbound dialing lists." icon={List} action="Import Leads" />
      <Toolbar />
      <DataTable 
        columns={['List Name', 'Campaign', 'Total Leads', 'Dialed', 'Status']}
        data={[
          ['Q3 Cold Outreach', 'Sales Outbound', '5,000', '1,240 (24%)', 'Active'],
          ['Winback Campaign', 'Customer Retention', '850', '850 (100%)', 'Completed'],
          ['Newsletter Subs', 'Sales Outbound', '1,200', '0 (0%)', 'New'],
        ]}
      />
    </div>
  );
}

export function PauseCodes() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Pause Codes" description="Manage agent break and pause reasons." icon={ShieldAlert} action="Add Code" />
      <Toolbar />
      <DataTable 
        columns={['Code Name', 'Billable', 'Color', 'Status']}
        data={[
          ['Lunch Break', 'No', 'Orange', 'Active'],
          ['Training', 'Yes', 'Blue', 'Active'],
          ['Restroom', 'No', 'Yellow', 'Active'],
          ['Meeting', 'Yes', 'Purple', 'Active'],
        ]}
      />
    </div>
  );
}

export function CallLogs() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Call Logs (CDR)" description="Detailed call detail records." icon={History} action="Export CSV" />
      <Toolbar />
      <DataTable 
        columns={['Date/Time', 'Direction', 'From', 'To', 'Duration', 'Disposition', 'Recording']}
        data={[
          ['2026-03-09 10:15:22', 'Inbound', '+1 (555) 123-4567', 'Sales Queue', '04:12', 'Sale Made', <Play size={16} className="text-indigo-600 cursor-pointer" />],
          ['2026-03-09 10:10:05', 'Outbound', 'John Doe', '+1 (555) 987-6543', '01:05', 'Voicemail', <Play size={16} className="text-indigo-600 cursor-pointer" />],
          ['2026-03-09 10:05:11', 'Inbound', '+1 (555) 555-5555', 'Support Queue', '12:45', 'Resolved', <Play size={16} className="text-indigo-600 cursor-pointer" />],
        ]}
      />
    </div>
  );
}

export function Analytics() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Analytics & Reports" description="Generate and view system reports." icon={FileText} action="New Report" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {['Agent Performance', 'Campaign ROI', 'Call Volume Trends'].map((report, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
              <FileText size={20} />
            </div>
            <h3 className="font-semibold text-slate-800">{report}</h3>
            <p className="text-sm text-slate-500 mt-1">View detailed metrics and historical data.</p>
          </div>
        ))}
      </div>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Reports</h3>
      <DataTable 
        columns={['Report Name', 'Generated By', 'Date', 'Format']}
        data={[
          ['Weekly Sales Summary', 'Admin User', '2026-03-08', 'PDF'],
          ['Agent SLA Compliance', 'Jane Smith', '2026-03-07', 'CSV'],
          ['Monthly Inbound Volume', 'Admin User', '2026-03-01', 'Excel'],
        ]}
      />
    </div>
  );
}

export function SettingsModule() {
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="System Settings" description="Configure global platform settings." icon={Settings} />
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-slate-200">
          {['General', 'Security', 'Integrations', 'Billing'].map((tab, i) => (
            <button key={i} className={`py-4 text-sm font-medium ${i === 0 ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}>
              {tab}
            </button>
          ))}
        </div>
        <div className="p-6 max-w-2xl">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
              <input type="text" defaultValue="Acme Corp" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
              <input type="email" defaultValue="support@acmecorp.com" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Timezone</label>
              <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500">
                <option>America/New_York (EST)</option>
                <option>America/Chicago (CST)</option>
                <option>America/Denver (MST)</option>
                <option>America/Los_Angeles (PST)</option>
              </select>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
