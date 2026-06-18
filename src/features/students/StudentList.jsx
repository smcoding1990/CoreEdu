import { useState } from 'react';
import { useTabs } from '../../contexts/TabContext';
import { Search, Plus, Filter, ArrowUpRight, Users } from 'lucide-react';

const STUDENTS = [
  { id: 'student-1042', name: 'Ali Hassan',      reg: 'REG-1042', class: 'Class 10-A', fee: 'Paid',    avatar: 'AH', gender: 'Male'   },
  { id: 'student-1043', name: 'Sara Malik',      reg: 'REG-1043', class: 'Class 9-B',  fee: 'Pending', avatar: 'SM', gender: 'Female' },
  { id: 'student-1044', name: 'Omar Farooq',     reg: 'REG-1044', class: 'Class 11-C', fee: 'Paid',    avatar: 'OF', gender: 'Male'   },
  { id: 'student-1045', name: 'Ayesha Siddiqui', reg: 'REG-1045', class: 'Class 8-A',  fee: 'Overdue', avatar: 'AS', gender: 'Female' },
  { id: 'student-1046', name: 'Bilal Chaudhry',  reg: 'REG-1046', class: 'Class 12-B', fee: 'Paid',    avatar: 'BC', gender: 'Male'   },
  { id: 'student-1047', name: 'Fatima Zahra',    reg: 'REG-1047', class: 'Class 10-B', fee: 'Paid',    avatar: 'FZ', gender: 'Female' },
  { id: 'student-1048', name: 'Hamza Iqbal',     reg: 'REG-1048', class: 'Class 9-A',  fee: 'Pending', avatar: 'HI', gender: 'Male'   },
];

const feeColor = {
  Paid:    'bg-emerald-50 text-emerald-700',
  Pending: 'bg-amber-50 text-amber-700',
  Overdue: 'bg-rose-50 text-rose-700',
};

export default function StudentList() {
  const { openTab } = useTabs();
  const [query, setQuery] = useState('');

  const filtered = STUDENTS.filter((s) =>
    `${s.name} ${s.reg} ${s.class}`.toLowerCase().includes(query.toLowerCase())
  );

  const openProfile = (student) => {
    openTab({
      id: student.id,
      title: student.name,
      component: 'StudentProfile',
      icon: 'UserCircle',
      meta: { studentId: student.id, name: student.name },
    });
  };

  return (
    <div className="h-full overflow-auto bg-gray-50 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users size={16} className="text-violet-500" />
            <span className="text-xs font-medium text-violet-600 uppercase tracking-wider">Academic</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">Students</h1>
          <p className="text-sm text-gray-500">{STUDENTS.length} enrolled students</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-xl shadow-sm shadow-violet-200 transition-colors">
          <Plus size={15} />
          Add Student
        </button>
      </div>

      {/* Filters Row */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search students…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-xl outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
          <Filter size={13} />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-medium text-gray-400 px-5 py-3">Student</th>
              <th className="text-left text-xs font-medium text-gray-400 px-5 py-3">Reg #</th>
              <th className="text-left text-xs font-medium text-gray-400 px-5 py-3">Class</th>
              <th className="text-left text-xs font-medium text-gray-400 px-5 py-3">Fee Status</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((s) => (
              <tr
                key={s.id}
                onClick={() => openProfile(s)}
                className="hover:bg-violet-50/40 transition-colors cursor-pointer group"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center shrink-0">
                      <span className="text-white text-[10px] font-bold">{s.avatar}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{s.name}</p>
                      <p className="text-xs text-gray-400">{s.gender}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-gray-500 font-mono text-xs">{s.reg}</td>
                <td className="px-5 py-3.5 text-gray-600">{s.class}</td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${feeColor[s.fee]}`}>
                    {s.fee}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <span className="text-xs text-violet-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end gap-1">
                    Open profile <ArrowUpRight size={11} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
