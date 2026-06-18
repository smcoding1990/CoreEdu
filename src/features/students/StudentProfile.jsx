import { useState } from 'react';
import { 
  Phone, Mail, MapPin, Calendar, 
  CreditCard, Award, Clock, FileText,
  CheckCircle2, AlertCircle
} from 'lucide-react';

export default function StudentProfile({ meta }) {
  // CRM Style Internal Tabs (Entity-Centric View)
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'attendance', label: 'Attendance', icon: Clock },
    { id: 'fees', label: 'Fees Ledger', icon: CreditCard },
    { id: 'results', label: 'Results', icon: Award },
  ];

  // Dummy data based on the meta prop passed from StudentList
  const studentName = meta?.name || 'Unknown Student';
  const studentId = meta?.studentId || 'N/A';

  return (
    <div className="h-full flex flex-col bg-gray-50 animate-in fade-in duration-300">
      
      {/* ── Profile Header (Fixed) ── */}
      <div className="bg-white border-b border-gray-200 px-6 py-6 shrink-0">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md shrink-0">
              <span className="text-white text-2xl font-bold">
                {studentName.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold text-gray-900">{studentName}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wide border border-emerald-100">
                  Active
                </span>
              </div>
              <p className="text-sm text-gray-500 font-medium">Class 10-A • Reg: {studentId}</p>
              
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                <span className="flex items-center gap-1.5"><Phone size={13} className="text-gray-400"/> +92 300 1234567</span>
                <span className="flex items-center gap-1.5"><Mail size={13} className="text-gray-400"/> parent@email.com</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
              Edit Profile
            </button>
            <button className="px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors shadow-sm shadow-violet-200">
              Collect Fee
            </button>
          </div>
        </div>

        {/* ── Internal Tabs (CRM Style) ── */}
        <div className="flex items-center gap-6 mt-8 border-b border-gray-100">
          {sections.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`
                  flex items-center gap-2 pb-3 text-sm font-medium transition-all relative
                  ${isActive ? 'text-violet-700' : 'text-gray-500 hover:text-gray-800'}
                `}
              >
                <Icon size={16} className={isActive ? 'text-violet-600' : 'text-gray-400'} />
                {sec.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-violet-600 rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Scrollable Content Area ── */}
      <div className="flex-1 overflow-auto p-6">
        {activeSection === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Quick Stats */}
            <div className="col-span-1 md:col-span-3 grid grid-cols-3 gap-4 mb-2">
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={20} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Attendance</p>
                  <p className="text-lg font-bold text-gray-900">92%</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                  <AlertCircle size={20} className="text-rose-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Pending Dues</p>
                  <p className="text-lg font-bold text-gray-900">Rs 4,500</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center shrink-0">
                  <Award size={20} className="text-sky-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Last Exam Score</p>
                  <p className="text-lg font-bold text-gray-900">A+</p>
                </div>
              </div>
            </div>

            {/* Personal Info Card */}
            <div className="col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Personal Information</h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div>
                  <p className="text-gray-400 text-xs mb-1">Father's Name</p>
                  <p className="font-medium text-gray-800">Muhammad Ahmad</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Date of Birth</p>
                  <p className="font-medium text-gray-800">14 August, 2008</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Blood Group</p>
                  <p className="font-medium text-gray-800">O+</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Admission Date</p>
                  <p className="font-medium text-gray-800">01 April, 2021</p>
                </div>
                <div className="col-span-2">
                  <p className="text-gray-400 text-xs mb-1">Home Address</p>
                  <p className="font-medium text-gray-800 flex items-start gap-1.5">
                    <MapPin size={14} className="text-gray-400 mt-0.5 shrink-0" />
                    House 123, Street 4, Model Town, City
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Activity Card */}
            <div className="col-span-1 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Fee Paid</p>
                    <p className="text-xs text-gray-500">Monthly fee for October cleared.</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">2 days ago</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Absent</p>
                    <p className="text-xs text-gray-500">Uninformed leave.</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">1 week ago</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        )}

        {/* Placeholder for other tabs */}
        {activeSection !== 'overview' && (
          <div className="h-40 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
            <p className="text-gray-400 text-sm">Detailed {activeSection} view goes here...</p>
          </div>
        )}
      </div>
      
    </div>
  );
}