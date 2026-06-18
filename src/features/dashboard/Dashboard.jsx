import { useTabs } from '../../contexts/TabContext';
import {
  TrendingUp, Users, DollarSign, BookOpen,
  ArrowUpRight, LayoutDashboard
} from 'lucide-react';

const STATS = [
  { label: 'Total Students', value: '1,284', delta: '+12 this month', icon: Users,       color: 'from-violet-500 to-indigo-500'  },
  { label: 'Fee Collected',  value: '₨ 4.2M', delta: '+8% vs last month', icon: DollarSign, color: 'from-emerald-500 to-teal-500' },
  { label: 'Active Classes', value: '48',    delta: '6 streams',    icon: BookOpen,   color: 'from-orange-500 to-rose-500'    },
  { label: 'Attendance Rate',value: '94.3%', delta: '+1.2% this week', icon: TrendingUp, color: 'from-sky-500 to-blue-500'    },
];

const RECENT_STUDENTS = [
  { id: 'student-1042', name: 'Ali Hassan',      class: 'Class 10-A', fee: 'Paid',    avatar: 'AH' },
  { id: 'student-1043', name: 'Sara Malik',      class: 'Class 9-B',  fee: 'Pending', avatar: 'SM' },
  { id: 'student-1044', name: 'Omar Farooq',     class: 'Class 11-C', fee: 'Paid',    avatar: 'OF' },
  { id: 'student-1045', name: 'Ayesha Siddiqui', class: 'Class 8-A',  fee: 'Overdue', avatar: 'AS' },
  { id: 'student-1046', name: 'Bilal Chaudhry',  class: 'Class 12-B', fee: 'Paid',    avatar: 'BC' },
];

const feeColor = { Paid: 'bg-emerald-50 text-emerald-700', Pending: 'bg-amber-50 text-amber-700', Overdue: 'bg-rose-50 text-rose-700' };

export default function Dashboard() {
  const { openTab } = useTabs();

  const openStudent = (student) => {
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
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <LayoutDashboard size={16} className="text-violet-500" />
          <span className="text-xs font-medium text-violet-600 uppercase tracking-wider">Overview</span>
        </div>
        <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Welcome back, Super Admin — here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-sm`}>
                  <Icon size={18} className="text-white" />
                </div>
                <ArrowUpRight size={14} className="text-gray-300" />
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
              <p className="text-xs text-emerald-600 font-medium mt-1">{stat.delta}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Students Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">Recent Students</h2>
          <button
            onClick={() => openTab({ id: 'students-list', title: 'Students', component: 'StudentList', icon: 'Users' })}
            className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
          >
            View all <ArrowUpRight size={12} />
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-50">
              <th className="text-left text-xs font-medium text-gray-400 px-5 py-3">Student</th>
              <th className="text-left text-xs font-medium text-gray-400 px-5 py-3">Class</th>
              <th className="text-left text-xs font-medium text-gray-400 px-5 py-3">Fee Status</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {RECENT_STUDENTS.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50/80 transition-colors group">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold">{s.avatar}</span>
                    </div>
                    <span className="font-medium text-gray-800">{s.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-gray-500">{s.class}</td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${feeColor[s.fee]}`}>
                    {s.fee}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <button
                    onClick={() => openStudent(s)}
                    className="text-xs text-violet-600 hover:text-violet-800 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1"
                  >
                    Open <ArrowUpRight size={11} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
