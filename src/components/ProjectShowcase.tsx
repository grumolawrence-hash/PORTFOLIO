import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  FileCheck2,
  Maximize2,
  X,
} from 'lucide-react';
import {
  FEATURED_PROJECT,
  PROJECT_SCREENS,
  type ProjectScreenMode,
  type ProjectScreenSpec,
} from '../data/portfolioData';

const STUDENT_SIDEBAR = [
  { id: 'student-dashboard', label: 'Dashboard' },
  { id: 'student-scholarships', label: 'Scholarships' },
  { id: 'student-applications', label: 'My Applications' },
  { id: 'student-requirements', label: 'Requirements' },
  { id: 'student-deadlines', label: 'Deadlines' },
  { id: 'student-profile', label: 'Profile' },
];

const ADMIN_SIDEBAR = [
  { id: 'admin-dashboard', label: 'Dashboard' },
  { id: 'admin-manage', label: 'Manage Scholarships' },
  { id: 'admin-applications', label: 'Student Applications' },
  { id: 'admin-reports', label: 'Reports' },
  { id: 'admin-profile', label: 'Profile' },
];

const MODE_GROUPS: { id: ProjectScreenMode; label: string; defaultScreenId: string }[] = [
  { id: 'auth', label: 'Login', defaultScreenId: 'login' },
  { id: 'student', label: 'Student Mode', defaultScreenId: 'student-dashboard' },
  { id: 'admin', label: 'Admin Mode', defaultScreenId: 'admin-dashboard' },
  { id: 'database', label: 'MySQL Schema', defaultScreenId: 'mysql-schema' },
];

interface SwingWindowProps {
  screen: ProjectScreenSpec;
  onSelectScreenId: (screenId: string) => void;
  expanded?: boolean;
}

function ScholarTrackWindow({
  screen,
  onSelectScreenId,
  expanded = false,
}: SwingWindowProps) {
  const [adminStatusFilter, setAdminStatusFilter] = useState<'All Status' | 'Under Review' | 'Pending'>('All Status');

  const isStudent = screen.mode === 'student';
  const isAdmin = screen.mode === 'admin';
  const sidebarItems = isStudent ? STUDENT_SIDEBAR : isAdmin ? ADMIN_SIDEBAR : [];

  const renderMainBody = () => {
    if (screen.id === 'login') {
      return (
        <div className="flex h-full min-h-[340px] flex-col bg-[#1B3664]">
          <div className="border-b border-white/10 bg-[#14294D] px-4 py-2 text-[11px] font-semibold text-white">
            ScholarTrack
          </div>
          <div className="flex flex-1 items-center justify-center p-6">
            <div className="w-full max-w-[300px] rounded bg-white p-6 shadow-md">
              <h4 className="text-center font-display text-lg font-bold text-[#1B3664]">
                ScholarTrack
              </h4>
              <p className="mt-0.5 text-center text-[11px] text-zinc-500">
                Scholarship Management System
              </p>
              <div className="my-4 border-t border-zinc-200" />
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-center text-[11px] font-semibold text-zinc-800">
                    User ID / Student Number
                  </label>
                  <div className="mt-1 h-8 rounded border border-zinc-300 bg-white px-2.5 py-1.5 font-mono text-[11px] text-zinc-500">
                    202512345
                  </div>
                </div>
                <div>
                  <label className="block text-center text-[11px] font-semibold text-zinc-800">
                    Password
                  </label>
                  <div className="mt-1 h-8 rounded border border-zinc-300 bg-white px-2.5 py-1.5 font-mono text-[11px] text-zinc-400">
                    ••••••••
                  </div>
                </div>
                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectScreenId('student-dashboard')}
                    className="w-full rounded bg-[#1B3664] py-2 text-xs font-semibold text-white transition-colors hover:bg-[#14294D] cursor-pointer"
                  >
                    Login as Student
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectScreenId('admin-dashboard')}
                    className="w-full rounded bg-[#F4B400] py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#E0A500] cursor-pointer"
                  >
                    Login as Admin
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (screen.id === 'mysql-schema') {
      const tables = [
        ['admins', '1', 'InnoDB', '32.0 KiB'],
        ['applications', '2', 'InnoDB', '48.0 KiB'],
        ['application_requirements', '8', 'InnoDB', '48.0 KiB'],
        ['requirements', '15', 'InnoDB', '32.0 KiB'],
        ['scholarships', '4', 'InnoDB', '32.0 KiB'],
        ['students', '2', 'InnoDB', '32.0 KiB'],
        ['users', '3', 'InnoDB', '16.0 KiB'],
      ];

      return (
        <div className="min-h-[340px] bg-[#F4F6F9] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-[#1B3664]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold text-zinc-900">
                127.0.0.1 &raquo; scholartrack_db
              </span>
            </div>
            <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
              7 tables · 35 rows · utf8mb4_unicode_ci
            </span>
          </div>

          <div className="mt-4 overflow-x-auto rounded border border-zinc-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-[11px] font-semibold text-zinc-700">
                <tr>
                  <th className="px-3 py-2">Table</th>
                  <th className="px-3 py-2">Rows</th>
                  <th className="px-3 py-2">Engine</th>
                  <th className="px-3 py-2 text-right">Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {tables.map(([name, rows, engine, size]) => (
                  <tr key={name} className="hover:bg-zinc-50/80">
                    <td className="px-3 py-2 font-mono font-medium text-[#1B3664]">{name}</td>
                    <td className="px-3 py-2 font-mono text-zinc-700 tabular-nums">{rows}</td>
                    <td className="px-3 py-2 text-zinc-500">{engine}</td>
                    <td className="px-3 py-2 text-right font-mono text-zinc-500 tabular-nums">
                      {size}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (screen.id === 'student-dashboard') {
      return (
        <div className="space-y-4">
          <p className="text-[11px] text-zinc-500">
            Stay on top of your scholarship applications and requirements.
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              ['Available', '3', 'text-[#D99B00]'],
              ['Submitted', '1', 'text-[#1B3664]'],
              ['Pending', '0', 'text-amber-700'],
              ['Deadlines', '2', 'text-rose-800'],
            ].map(([label, count, color]) => (
              <div key={label} className="rounded border border-zinc-200 bg-white p-3">
                <p className={`font-display text-sm font-bold ${color}`}>{label}</p>
                <p className="mt-1 font-mono text-sm font-semibold text-zinc-800 tabular-nums">
                  {count}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="rounded border border-zinc-200 bg-white p-3 md:col-span-7">
              <p className="text-xs font-semibold text-zinc-900">Recent Applications</p>
              <div className="mt-2 overflow-hidden rounded border border-zinc-200 text-[10px]">
                <div className="grid grid-cols-12 gap-2 border-b border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-semibold text-zinc-700">
                  <span className="col-span-5">Scholarship</span>
                  <span className="col-span-4">Status</span>
                  <span className="col-span-3 text-right">Date</span>
                </div>
                <div className="grid grid-cols-12 items-center gap-2 px-2.5 py-2 text-zinc-700">
                  <span className="col-span-5 truncate font-medium">
                    USTP Academic Merit
                  </span>
                  <span className="col-span-4 truncate">Under Review</span>
                  <span className="col-span-3 whitespace-nowrap text-right font-mono tabular-nums">
                    2026-11-25
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 md:col-span-5">
              <div className="rounded border border-zinc-200 bg-white p-3 text-[11px]">
                <p className="text-xs font-semibold text-zinc-900">QuickStats</p>
                <div className="mt-2 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Active Applications</span>
                    <span className="font-mono font-semibold tabular-nums">1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Missed Deadlines</span>
                    <span className="font-mono font-semibold text-rose-700 tabular-nums">0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Total Scholarships Saved</span>
                    <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                      5
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded border border-zinc-200 bg-white p-3">
                <p className="text-xs font-semibold text-zinc-900">Quick Actions</p>
                <div className="mt-2 space-y-1.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => onSelectScreenId('student-scholarships')}
                    className="w-full rounded bg-[#1B3664] py-1.5 text-white hover:bg-[#14294D] cursor-pointer"
                  >
                    Browse Scholarships
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectScreenId('student-applications')}
                    className="w-full rounded bg-[#F4B400] py-1.5 text-zinc-950 hover:bg-[#E0A500] cursor-pointer"
                  >
                    Track Applications
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectScreenId('student-requirements')}
                    className="w-full rounded bg-[#F4B400] py-1.5 text-zinc-950 hover:bg-[#E0A500] cursor-pointer"
                  >
                    Update Requirements
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (screen.id === 'student-scholarships') {
      const grants = [
        {
          name: 'USTP Academic Merit Scholarship',
          desc: 'Awarded to students with outstanding academic performance across all university colleges.',
          deadline: '2026-11-30',
          status: 'Open',
          logoSrc: '/assets/aistudio/image_17bc10bd.png',
          logoAlt: 'USTP Academic Merit Scholarship emblem',
        },
        {
          name: 'CHED Tulong Dunong Program',
          desc: 'Financial assistance grant for deserving collegiate students requiring financial support.',
          deadline: '2026-10-15',
          status: 'Open',
          logoSrc: '/assets/aistudio/image_c1cff468.png',
          logoAlt: 'Commission on Higher Education seal',
        },
        {
          name: 'DOST-SEI Undergraduate Scholarship',
          desc: 'Nationwide scholarship for students pursuing Priority Science and Technology degrees.',
          deadline: '2026-12-01',
          status: 'Open',
          logoSrc: '/assets/aistudio/image_b2b21a30.png',
          logoAlt: 'Department of Science and Technology logo',
        },
        {
          name: 'Alumni Association Grant',
          desc: 'A one-time special grant provided by the USTP Alumni Association for graduating scholars.',
          deadline: '2026-09-30',
          status: 'Closed',
          logoSrc: '/assets/aistudio/image_6e007617.png',
          logoAlt: 'USTP Alumni Federation logo',
        },
      ];

      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {grants.map((grant) => (
            <div
              key={grant.name}
              className="flex flex-col justify-between rounded border border-zinc-200 bg-white p-3.5"
            >
              <div className="flex items-start gap-3">
                <img
                  src={grant.logoSrc}
                  alt={grant.logoAlt}
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 shrink-0 rounded object-contain bg-white"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-xs font-bold text-zinc-950">{grant.name}</h4>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        grant.status === 'Open'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {grant.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">{grant.desc}</p>
                  <p className="mt-2 font-mono text-[10px] text-zinc-500 tabular-nums">
                    Deadline: {grant.deadline}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectScreenId('student-applications')}
                className="mt-3 w-full rounded bg-[#1B3664] py-1.5 text-[11px] font-semibold text-white hover:bg-[#14294D] cursor-pointer"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      );
    }

    if (screen.id === 'student-applications') {
      return (
        <div className="rounded border border-zinc-200 bg-white p-3.5">
          <p className="text-xs font-semibold text-zinc-950">Application History</p>
          <div className="mt-2.5 overflow-x-auto rounded border border-zinc-200 text-[11px]">
            <table className="w-full text-left">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-semibold text-zinc-700">
                <tr>
                  <th className="px-2.5 py-2">Scholarship Name</th>
                  <th className="px-2.5 py-2">Date Applied</th>
                  <th className="px-2.5 py-2">Deadline</th>
                  <th className="px-2.5 py-2">Status</th>
                  <th className="px-2.5 py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-100">
                  <td className="px-2.5 py-2 font-medium text-zinc-900">
                    USTP Academic Merit Scholarship
                  </td>
                  <td className="px-2.5 py-2 font-mono text-zinc-600 tabular-nums">2026-11-25</td>
                  <td className="px-2.5 py-2 font-mono text-zinc-600 tabular-nums">2026-11-30</td>
                  <td className="px-2.5 py-2 text-zinc-700">Under Review</td>
                  <td className="px-2.5 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => onSelectScreenId('student-requirements')}
                      className="rounded bg-[#F4B400] px-3 py-1 font-semibold text-zinc-950 cursor-pointer"
                    >
                      View
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (screen.id === 'student-requirements') {
      const items = [
        ['Application Form', 'dsa.pdf · Uploaded'],
        ['Certificate of Enrollment', 'IMG_20260328_135216.jpg · Uploaded'],
        ['Grades / GWA', 'Screenshot_2025-09-24_230707.png · Uploaded'],
        ['Good Moral Certificate', 'Screenshot_2025-09-24_230715.png · Uploaded'],
      ];

      return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="font-semibold text-zinc-800">Select Application:</span>
            <span className="rounded border border-zinc-300 bg-white px-2.5 py-1 text-zinc-700">
              USTP Academic Merit Scholarship
            </span>
          </div>

          <div className="rounded border border-zinc-200 bg-white p-3.5">
            <p className="text-xs font-semibold text-zinc-950">
              Requirements for USTP Academic Merit Scholarship
            </p>
            <div className="mt-2 h-4 w-full overflow-hidden rounded bg-[#0078D4] text-center font-mono text-[10px] leading-4 font-semibold text-white tabular-nums">
              100% (4/4)
            </div>

            <div className="mt-3.5 space-y-2.5">
              {items.map(([title, file]) => (
                <div
                  key={title}
                  className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-2 last:border-b-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
                      <FileCheck2
                        className="h-3.5 w-3.5 shrink-0 text-[#0078D4]"
                        aria-hidden="true"
                      />
                      <span>{title}</span>
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-zinc-500">{file}</p>
                  </div>
                  <span className="shrink-0 rounded bg-[#F4B400] px-2.5 py-1 text-[10px] font-semibold text-zinc-950">
                    Replace
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (screen.id === 'student-deadlines') {
      return (
        <div className="rounded border border-zinc-200 bg-white p-4">
          <h4 className="text-xs font-semibold text-zinc-950">Upcoming Deadlines</h4>
          <p className="mt-2 text-xs text-zinc-500">No upcoming deadlines.</p>
        </div>
      );
    }

    if (screen.id === 'student-profile') {
      return (
        <div className="rounded border border-zinc-200 bg-white p-4">
          <p className="text-xs font-semibold text-zinc-950">Student Information</p>
          <div className="mt-3 flex items-center gap-3 border-b border-zinc-200 pb-3.5">
            <div className="flex h-11 w-11 items-center justify-center bg-[#1B3664] font-display text-xs font-bold text-white">
              MT
            </div>
            <div>
              <p className="font-display text-sm font-bold text-zinc-950">Michael Tejano II</p>
              <p className="text-[11px] text-zinc-500">BS Information Technology, 2nd Year</p>
              <span className="mt-1 inline-block rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                Active Scholar
              </span>
            </div>
          </div>
          <div className="mt-3.5 grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-[11px] text-zinc-500">Student ID</p>
              <p className="font-mono font-semibold text-zinc-900 tabular-nums">202512345</p>
            </div>
            <div>
              <p className="text-[11px] text-zinc-500">Contact Email</p>
              <p className="font-medium text-zinc-900 break-all">michaeltejano@ustp.edu.ph</p>
            </div>
            <div>
              <p className="text-[11px] text-zinc-500">Course</p>
              <p className="font-medium text-zinc-900">BS Information Technology</p>
            </div>
            <div>
              <p className="text-[11px] text-zinc-500">Year Level</p>
              <p className="font-medium text-zinc-900">2nd Year</p>
            </div>
          </div>
        </div>
      );
    }

    if (screen.id === 'admin-dashboard') {
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              ['Scholarships', '4', 'text-[#D99B00]'],
              ['Applications', '2', 'text-[#1B3664]'],
              ['Pending', '1', 'text-amber-700'],
              ['Approved', '0', 'text-emerald-800'],
            ].map(([label, count, color]) => (
              <div key={label} className="min-w-0 rounded border border-zinc-200 bg-white p-2.5">
                <p className={`truncate font-display text-xs font-bold ${color}`}>{label}</p>
                <p className="mt-1 font-mono text-sm font-semibold text-zinc-800 tabular-nums">
                  {count}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded border border-zinc-200 bg-white p-3.5">
            <p className="text-xs font-semibold text-zinc-950">Recent Activity</p>
            <div className="mt-3 space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-blue-50 font-mono text-xs font-bold text-[#1B3664]">
                  •
                </span>
                <div>
                  <p className="font-semibold text-zinc-900">
                    New application submitted for USTP Merit
                  </p>
                  <p className="text-[11px] text-zinc-500">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-emerald-50 text-xs font-bold text-emerald-700">
                  ✓
                </span>
                <div>
                  <p className="font-semibold text-zinc-900">
                    Approved 5 applications for Tulong Dunong
                  </p>
                  <p className="text-[11px] text-zinc-500">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (screen.id === 'admin-manage') {
      const rows = [
        [
          'USTP Academic Merit Scholarship',
          'Full Tuition + 5,000 PHP',
          '2026-11-30',
          'Open',
          '/assets/aistudio/image_17bc10bd.png',
        ],
        [
          'CHED Tulong Dunong Program',
          '7,500 PHP per semester',
          '2026-10-15',
          'Open',
          '/assets/aistudio/image_c1cff468.png',
        ],
        [
          'DOST-SEI Undergraduate',
          'Tuition + 7,000 PHP/mo',
          '2026-12-01',
          'Open',
          '/assets/aistudio/image_b2b21a30.png',
        ],
        [
          'Alumni Association Grant',
          '10,000 PHP one-time',
          '2026-09-30',
          'Closed',
          '/assets/aistudio/image_6e007617.png',
        ],
      ];

      return (
        <div className="space-y-3 rounded border border-zinc-200 bg-white p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-zinc-900">Scholarship Programs</span>
            <span className="rounded bg-[#1B3664] px-2.5 py-1 text-[11px] font-semibold text-white">
              + Add Scholarship
            </span>
          </div>
          <div className="overflow-x-auto rounded border border-zinc-200 text-[11px]">
            <table className="w-full text-left">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-semibold text-zinc-700">
                <tr>
                  <th className="px-2.5 py-2">Scholarship Name</th>
                  <th className="px-2.5 py-2">Deadline</th>
                  <th className="px-2.5 py-2">Status</th>
                  <th className="px-2.5 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {rows.map(([name, , deadline, status, logoSrc]) => (
                  <tr key={name}>
                    <td className="px-2.5 py-2 font-medium text-zinc-900">
                      <div className="flex items-center gap-2">
                        <img
                          src={logoSrc}
                          alt={`${name} emblem`}
                          referrerPolicy="no-referrer"
                          className="h-5 w-5 shrink-0 rounded object-contain"
                        />
                        <span>{name}</span>
                      </div>
                    </td>
                    <td className="px-2.5 py-2 font-mono text-zinc-600 tabular-nums">
                      {deadline}
                    </td>
                    <td className="px-2.5 py-2 text-zinc-700">{status}</td>
                    <td className="px-2.5 py-2 text-right whitespace-nowrap">
                      <span className="mr-1 rounded bg-[#F4B400] px-2 py-0.5 font-semibold text-zinc-950">
                        Edit
                      </span>
                      <span className="rounded bg-[#7F1D1D] px-2 py-0.5 font-semibold text-white">
                        Delete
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

    if (screen.id === 'admin-applications') {
      const allApps = [
        ['Michael Tejano II', '202512345', 'USTP Academic Merit Scholarship', '2026-11-25', 'Under Review'],
        ['Michael Tejano II', '202512345', 'CHED Tulong Dunong Program', '2026-12-05', 'Pending'],
      ];
      const filtered =
        adminStatusFilter === 'All Status'
          ? allApps
          : allApps.filter((row) => row[4] === adminStatusFilter);

      return (
        <div className="space-y-3 rounded border border-zinc-200 bg-white p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-zinc-900">Submitted Applications</span>
            <select
              aria-label="Filter student applications by status"
              value={adminStatusFilter}
              onChange={(e) =>
                setAdminStatusFilter(
                  e.target.value as 'All Status' | 'Under Review' | 'Pending'
                )
              }
              className="rounded border border-zinc-300 bg-white px-2.5 py-1 text-[11px] text-zinc-700"
            >
              <option value="All Status">All Status</option>
              <option value="Under Review">Under Review</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <div className="overflow-x-auto rounded border border-zinc-200 text-[11px]">
            <table className="w-full text-left">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-semibold text-zinc-700">
                <tr>
                  <th className="px-2.5 py-2">Student Name</th>
                  <th className="px-2.5 py-2">Scholarship</th>
                  <th className="px-2.5 py-2">Status</th>
                  <th className="px-2.5 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filtered.map(([student, id, scholarship, , status]) => (
                  <tr key={`${id}-${scholarship}`}>
                    <td className="px-2.5 py-2 font-medium text-zinc-900">
                      {student} <span className="font-mono text-zinc-400">({id})</span>
                    </td>
                    <td className="px-2.5 py-2 text-zinc-700">{scholarship}</td>
                    <td className="px-2.5 py-2 text-zinc-700">{status}</td>
                    <td className="px-2.5 py-2 text-right whitespace-nowrap">
                      <span className="mr-1 rounded bg-[#F4B400] px-2 py-0.5 font-semibold text-zinc-950">
                        View
                      </span>
                      <span className="rounded bg-[#1B3664] px-2 py-0.5 font-semibold text-white">
                        Update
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

    if (screen.id === 'admin-reports') {
      return (
        <div className="space-y-3">
          <div className="rounded border border-zinc-200 bg-white p-3.5 text-[11px]">
            <p className="text-xs font-semibold text-zinc-950">Applications by Status</p>
            <div className="mt-2.5 space-y-2">
              {[
                ['Approved', 'w-0'],
                ['Pending', 'w-1/2'],
                ['Rejected', 'w-0'],
                ['Under Review', 'w-1/2'],
              ].map(([label, widthClass]) => (
                <div key={label} className="grid grid-cols-12 items-center gap-2">
                  <span className="col-span-4 text-zinc-700">{label}</span>
                  <div className="col-span-8 h-3.5 overflow-hidden rounded-xs border border-zinc-300 bg-zinc-100">
                    <div className={`h-full bg-[#0078D4] ${widthClass}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded border border-zinc-200 bg-white p-3.5 text-[11px]">
            <p className="text-xs font-semibold text-zinc-950">Applications per Scholarship</p>
            <div className="mt-2.5 space-y-2">
              {[
                ['USTP Academic Merit', 'w-1/2'],
                ['CHED Tulong Dunong', 'w-1/2'],
                ['DOST-SEI Undergraduate', 'w-0'],
                ['Alumni Association Grant', 'w-0'],
              ].map(([label, widthClass]) => (
                <div key={label} className="grid grid-cols-12 items-center gap-2">
                  <span className="col-span-5 truncate text-zinc-700">{label}</span>
                  <div className="col-span-7 h-3.5 overflow-hidden rounded-xs border border-zinc-300 bg-zinc-100">
                    <div className={`h-full bg-[#0078D4] ${widthClass}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="rounded border border-zinc-200 bg-white p-4">
        <p className="text-xs font-semibold text-zinc-950">Administrator Information</p>
        <div className="mt-3 border-t border-zinc-200 pt-3 grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-[11px] text-zinc-500">Name</p>
            <p className="font-semibold text-zinc-950">Admin User</p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-500">Email</p>
            <p className="font-semibold text-zinc-950">admin@ustp.edu.ph</p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-500">Admin ID</p>
            <p className="font-mono font-semibold text-zinc-950">admin</p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-500">Department</p>
            <p className="font-semibold text-zinc-950">Scholarship Office</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSelectScreenId('admin-manage')}
          className="mt-4 rounded bg-[#1B3664] px-3 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
        >
          Manage Scholarships
        </button>
      </div>
    );
  };

  if (screen.mode === 'auth' || screen.mode === 'database') {
    return renderMainBody();
  }

  const pageHeading =
    screen.id === 'student-scholarships'
      ? 'Scholarship Listing'
      : screen.id === 'student-deadlines'
        ? 'Deadline Reminders'
        : screen.id === 'student-requirements'
          ? 'Requirements Checklist'
          : screen.id === 'admin-profile'
            ? 'Administrator Profile'
            : screen.label;

  return (
    <div className={`flex flex-col bg-[#F4F6F9] ${expanded ? 'min-h-[430px]' : 'min-h-[340px]'}`}>
      <div className="flex items-center justify-between border-b border-white/10 bg-[#14294D] px-4 py-1.5 text-[11px] font-semibold text-white">
        <span>ScholarTrack</span>
        <button
          type="button"
          onClick={() => onSelectScreenId('login')}
          className="text-[10px] font-medium text-slate-300 hover:text-white sm:hidden cursor-pointer"
        >
          Logout
        </button>
      </div>

      {/* Compact mobile navigation strip so window content gets full width on small screens */}
      <nav
        aria-label="ScholarTrack mobile window navigation"
        className="flex gap-1 overflow-x-auto bg-[#1B3664] px-2.5 py-2 sm:hidden"
      >
        {sidebarItems.map((item) => {
          const active = screen.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectScreenId(item.id)}
              className={`rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#F4B400] font-semibold text-zinc-950'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="grid flex-1 grid-cols-12">
        <aside className="hidden sm:col-span-3 sm:flex flex-col justify-between bg-[#1B3664] py-3 text-white">
          <div>
            <p className="px-3 font-display text-[11px] font-bold tracking-wide text-white">
              SCHOLARTRACK
            </p>
            <nav aria-label="ScholarTrack application sidebar" className="mt-3 space-y-0.5">
              {sidebarItems.map((item) => {
                const active = screen.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectScreenId(item.id)}
                    className={`block w-full px-3 py-1.5 text-left text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F4B400] font-semibold text-zinc-950'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="px-3 pt-3">
            <button
              type="button"
              onClick={() => onSelectScreenId('login')}
              className="w-full rounded bg-[#14294D] py-1.5 text-center text-[11px] font-medium text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              Logout
            </button>
          </div>
        </aside>

        <div className="col-span-12 sm:col-span-9 flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-zinc-200 bg-white px-4 py-2.5">
            <h4 className="font-display text-xs font-bold text-zinc-950 truncate sm:text-sm">
              {pageHeading}
            </h4>
            <span className="text-[11px] text-zinc-500 whitespace-nowrap shrink-0">
              {isStudent ? 'Student Mode' : 'Administrator Mode'}
            </span>
          </div>
          <div className="flex-1 p-3.5 sm:p-4">{renderMainBody()}</div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectShowcase() {
  const [activeScreenId, setActiveScreenId] = useState<string>('student-dashboard');
  const [detailTab, setDetailTab] = useState<'features' | 'engineering'>('features');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeScreen =
    PROJECT_SCREENS.find((item) => item.id === activeScreenId) ?? PROJECT_SCREENS[1];
  const modeScreens = PROJECT_SCREENS.filter((item) => item.mode === activeScreen.mode);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="projects" className="border-b border-zinc-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#1E3A8A]">
              03. Featured Project
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance sm:text-3xl">
              {FEATURED_PROJECT.title} — {FEATURED_PROJECT.subtitle}
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              {FEATURED_PROJECT.technologies.join(' · ')}
            </p>
          </div>

          <a
            href={FEATURED_PROJECT.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <span>View GitHub Repository</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Java Swing Desktop Preview with Student & Admin Modes */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <div
                role="tablist"
                aria-label="ScholarTrackJava system roles and views"
                className="grid w-full grid-cols-2 gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-1 sm:inline-flex sm:w-auto sm:items-center"
              >
                {MODE_GROUPS.map((group) => {
                  const isActive = activeScreen.mode === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveScreenId(group.defaultScreenId)}
                      className={`min-h-[34px] rounded-md px-3 py-1 text-center text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-zinc-950 shadow-2xs'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Expand ScholarTrackJava preview"
                className="inline-flex min-h-[36px] self-end items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 whitespace-nowrap hover:bg-zinc-50 hover:text-zinc-950 sm:self-auto cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Expand</span>
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
              <div className="flex items-center justify-between gap-3 border-b border-zinc-200 bg-white px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-xs font-medium text-zinc-800 truncate">
                    <span className="sm:hidden">ScholarTrack</span>
                    <span className="hidden sm:inline">
                      ScholarTrack — Scholarship Management System
                    </span>
                  </span>
                </div>
                <span className="font-mono text-[11px] text-zinc-500 whitespace-nowrap shrink-0">
                  {activeScreen.label}
                </span>
              </div>

              <ScholarTrackWindow
                screen={activeScreen}
                onSelectScreenId={setActiveScreenId}
              />

              <div className="border-t border-zinc-200 bg-white px-4 py-3">
                <p className="text-xs font-semibold text-zinc-950">{activeScreen.title}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{activeScreen.summary}</p>
              </div>
            </div>

            {modeScreens.length > 1 && (
              <div
                role="tablist"
                aria-label={`${activeScreen.mode} screens`}
                className="mt-3 flex flex-wrap gap-2"
              >
                {modeScreens.map((screen) => {
                  const isSelected = activeScreen.id === screen.id;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveScreenId(screen.id)}
                      className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#1B3664] bg-[#1B3664]/5 text-[#1B3664]'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
                      }`}
                    >
                      {screen.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Structured Case Study Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-sm font-semibold text-zinc-950">
                Project Description & Purpose
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {FEATURED_PROJECT.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {FEATURED_PROJECT.purpose}
              </p>
            </div>

            <div className="border-t border-zinc-200/80 pt-5">
              <h3 className="font-display text-sm font-semibold text-zinc-950">
                Role — {FEATURED_PROJECT.role}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {FEATURED_PROJECT.roleDetails}
              </p>
            </div>

            <div className="border-t border-zinc-200/80 pt-5">
              <div
                role="tablist"
                aria-label="Project details view"
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={detailTab === 'features'}
                  onClick={() => setDetailTab('features')}
                  className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    detailTab === 'features'
                      ? 'bg-white text-zinc-950 shadow-2xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  Main Features
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={detailTab === 'engineering'}
                  onClick={() => setDetailTab('engineering')}
                  className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    detailTab === 'engineering'
                      ? 'bg-white text-zinc-950 shadow-2xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  Challenges & Solutions
                </button>
              </div>

              {detailTab === 'features' ? (
                <ul className="mt-4 space-y-2.5">
                  {FEATURED_PROJECT.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 space-y-4">
                  <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4">
                    <h4 className="font-display text-xs font-semibold text-zinc-950">
                      Challenges Encountered
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {FEATURED_PROJECT.challenges}
                    </p>
                  </div>
                  <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4">
                    <h4 className="font-display text-xs font-semibold text-zinc-950">
                      Solutions Implemented
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {FEATURED_PROJECT.solutions}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-zinc-200/80 pt-4 text-xs text-zinc-500">
              <p>{FEATURED_PROJECT.liveDemoNote}</p>
              <a
                href={FEATURED_PROJECT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 font-mono text-zinc-700 hover:text-[#1E3A8A]"
              >
                <span>{FEATURED_PROJECT.repoDisplay}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-xs"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5">
              <div>
                <h3
                  id="project-lightbox-title"
                  className="font-display text-sm font-semibold text-zinc-950"
                >
                  ScholarTrackJava — {activeScreen.title}
                </h3>
                <p className="text-xs text-zinc-500">{activeScreen.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ScholarTrackWindow
              screen={activeScreen}
              onSelectScreenId={setActiveScreenId}
              expanded
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 bg-zinc-50 px-5 py-3">
              <div className="flex flex-wrap gap-1.5">
                {MODE_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveScreenId(group.defaultScreenId)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      activeScreen.mode === group.id
                        ? 'bg-[#09090B] text-white'
                        : 'border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950'
                    }`}
                  >
                    {group.label}
                  </button>
                ))}
              </div>
              <span className="text-xs text-zinc-500">
                Click sidebar items inside the preview to navigate · Press Esc to close
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
