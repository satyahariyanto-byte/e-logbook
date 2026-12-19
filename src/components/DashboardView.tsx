import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  ReferenceLine,
} from 'recharts';
import { ArrowRight, CheckCircle2, FileDown, Lock, ShieldCheck } from 'lucide-react';
import {
  AppView,
  CompetencyItem,
  CompetencyUnit,
  NurseProfile,
  RoleDefinition,
} from '../types/logbook';
import {
  computeNurseStats,
  computeUnitProgress,
  categoryLabel,
  QueueItem,
} from '../utils/logbookStats';

interface DashboardViewProps {
  activeRole: RoleDefinition;
  selectedNurse: NurseProfile;
  nurses: NurseProfile[];
  units: CompetencyUnit[];
  items: CompetencyItem[];
  queueItems: QueueItem[];
  onSelectNurse: (nurseId: string) => void;
  onNavigate: (view: AppView) => void;
  onApproveFinal: (nurseId: string, note: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  activeRole,
  selectedNurse,
  nurses,
  units,
  items,
  queueItems,
  onSelectNurse,
  onNavigate,
  onApproveFinal,
}) => {
  const stats = useMemo(
    () => computeNurseStats(selectedNurse, items, activeRole),
    [selectedNurse, items, activeRole]
  );

  const unitData = useMemo(
    () => computeUnitProgress(selectedNurse, units, items),
    [selectedNurse, units, items]
  );

  const pieData = useMemo(
    () => [
      { name: 'Mandiri Tervalidasi', value: stats.mandiriValidated, color: '#1b8146' },
      { name: 'Belum Mandiri', value: Math.max(0, stats.totalActive - stats.mandiriValidated), color: '#e2e8f0' },
    ],
    [stats]
  );

  const chartData = useMemo(
    () =>
      unitData.map((u) => ({
        name: `U${u.unitNo}`,
        fullTitle: `Unit ${u.unitNo}: ${u.namaUnit}`,
        Supervisi: u.supervisi,
        Peer: u.peer,
        Mandiri: u.mandiri,
        Total: u.total,
        pct: u.pct,
      })),
    [unitData]
  );

  const actionableQueue = useMemo(
    () => queueItems.filter((q) => q.canValidate).slice(0, 5),
    [queueItems]
  );

  const allNursesSummary = useMemo(
    () =>
      nurses.map((nurse) => ({
        nurse,
        stats: computeNurseStats(nurse, items, activeRole),
      })),
    [nurses, items, activeRole]
  );

  const canSignFinal =
    activeRole.canApproveFinal &&
    stats.isEligibleForApproval &&
    !selectedNurse.finalApproval?.approved;

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Ringkasan Capaian · {selectedNurse.unit} · {selectedNurse.shiftGroup}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            {selectedNurse.nama} — PK {selectedNurse.pkLevel} Gadar
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            NIK <span className="font-mono tabular-nums text-slate-800">{selectedNurse.nik}</span> ·
            Peran aktif: <span className="font-medium text-slate-900">{activeRole.label}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('logbook')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            Buka Tabel Logbook
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('output')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#146637] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#104226] whitespace-nowrap shrink-0"
          >
            <FileDown className="h-4 w-4" />
            Pratinjau & Ekspor PDF
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Capaian Mandiri (Syarat ≥ 90%)</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-3xl font-semibold tabular-nums text-slate-900">
              {stats.overallPct.toFixed(1)}%
            </span>
            <span
              className={`text-xs font-medium ${
                stats.isEligibleForApproval ? 'text-[#146637]' : 'text-amber-700'
              }`}
            >
              {stats.isEligibleForApproval ? 'Memenuhi syarat' : `Kurang ${(90 - stats.overallPct).toFixed(1)}%`}
            </span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all ${
                stats.isEligibleForApproval ? 'bg-[#1b8146]' : 'bg-amber-500'
              }`}
              style={{ width: `${Math.min(100, stats.overallPct)}%` }}
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Kompetensi Tervalidasi Lengkap</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-semibold tabular-nums text-slate-900">
              {stats.fullyCompleted}
            </span>
            <span className="text-sm text-slate-500 tabular-nums">/ {stats.totalActive} standar</span>
          </div>
          <p className="mt-2 text-xs text-slate-500 tabular-nums">
            Supervisi {stats.supervisiValidated} · Peer {stats.peerValidated} · Mandiri {stats.mandiriValidated}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Menunggu Validasi</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-semibold tabular-nums text-slate-900">
              {stats.pendingTotal}
            </span>
            <span className="text-xs text-slate-500">pengajuan</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {activeRole.id === 'perawat'
              ? `${stats.rejectedTotal} perlu revisi`
              : `${stats.pendingForRole} menjadi wewenang ${activeRole.shortLabel}`}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Persetujuan Akhir Logbook</p>
          <div className="mt-2 flex items-center gap-2">
            {selectedNurse.finalApproval?.approved ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-[#1b8146] shrink-0" />
                <span className="text-lg font-semibold text-[#146637]">Disetujui</span>
              </>
            ) : stats.isEligibleForApproval ? (
              <>
                <ShieldCheck className="h-5 w-5 text-[#1b8146] shrink-0" />
                <span className="text-lg font-semibold text-slate-900">Siap Disetujui</span>
              </>
            ) : (
              <>
                <Lock className="h-5 w-5 text-slate-400 shrink-0" />
                <span className="text-lg font-semibold text-slate-700">Belum Memenuhi</span>
              </>
            )}
          </div>
          <p className="mt-2 text-xs text-slate-500 truncate">
            {selectedNurse.finalApproval?.approved
              ? `Oleh ${selectedNurse.finalApproval.approvedBy} (${selectedNurse.finalApproval.approvedAt})`
              : 'Syarat wajib capaian minimal 90%'}
          </p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
        <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-2 flex flex-col">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Capaian per Unit Kompetensi (U1 – U23)
              </h2>
              <p className="text-xs text-slate-500">
                Perbandingan jumlah item tervalidasi pada tahap Supervisi, Peer, dan Mandiri.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-600 mt-2 sm:mt-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#94a3b8]" />
                Supervisi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#d97706]" />
                Peer
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#1b8146]" />
                Mandiri
              </span>
            </div>
          </div>

          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    boxShadow: '0 4px 12px rgba(15,23,42,0.06)',
                    fontSize: '12px',
                  }}
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.fullTitle ?? ''}
                />
                <ReferenceLine y={0} stroke="#cbd5e1" />
                <Bar dataKey="Supervisi" fill="#94a3b8" radius={[2, 2, 0, 0]} maxBarSize={14} />
                <Bar dataKey="Peer" fill="#d97706" radius={[2, 2, 0, 0]} maxBarSize={14} />
                <Bar dataKey="Mandiri" fill="#1b8146" radius={[2, 2, 0, 0]} maxBarSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Target Attainment Card */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Target Kelulusan 90%</h2>
            <p className="mt-1 text-xs text-slate-500">
              Sesuai ketentuan logbook: persetujuan tidak dapat dirapel dan capaian wajib ≥ 90%.
            </p>
          </div>

          <div className="relative mx-auto my-3 h-48 w-full max-w-[210px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={82}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value ?? 0} standar`, 'Jumlah']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-2xl font-semibold tabular-nums text-slate-900">
                {stats.overallPct.toFixed(1)}%
              </span>
              <span className="text-[11px] text-slate-500">Target 90.0%</span>
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Standar wajib PK {selectedNurse.pkLevel}</span>
              <span className="font-mono font-medium tabular-nums text-slate-900">
                {stats.mandiriValidated} / {stats.totalActive}
              </span>
            </div>

            {canSignFinal ? (
              <button
                type="button"
                onClick={() =>
                  onApproveFinal(
                    selectedNurse.id,
                    `Disetujui oleh ${activeRole.userName} (${activeRole.shortLabel}) pada capaian ${stats.overallPct.toFixed(1)}%.`
                  )
                }
                className="w-full rounded-lg bg-[#146637] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#104226]"
              >
                Berikan Persetujuan Akhir Logbook
              </button>
            ) : selectedNurse.finalApproval?.approved ? (
              <p className="text-xs font-medium text-[#146637]">
                Logbook telah disetujui secara resmi oleh {selectedNurse.finalApproval.approvedBy}.
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                {activeRole.canApproveFinal
                  ? 'Tombol persetujuan akhir terbuka setelah capaian Mandiri mencapai minimal 90%.'
                  : 'Persetujuan akhir hanya dapat diberikan oleh PP atau Kaper.'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Split: Action Queue + Nurse List */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Pending Queue */}
        <div className="rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {activeRole.id === 'perawat' ? 'Pengajuan Menunggu Validasi' : 'Antrian Validasi Sesuai Wewenang'}
              </h2>
              <p className="text-xs text-slate-500">
                {activeRole.id === 'perawat'
                  ? 'Daftar tindakan yang menunggu paraf PJ Shift, Kaper, atau PP.'
                  : activeRole.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('queue')}
              className="text-xs font-medium text-[#146637] hover:underline whitespace-nowrap shrink-0"
            >
              Lihat semua
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {(activeRole.id === 'perawat' ? queueItems.slice(0, 5) : actionableQueue).length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-slate-500">
                Tidak ada pengajuan menunggu untuk peran {activeRole.shortLabel} saat ini.
              </div>
            ) : (
              (activeRole.id === 'perawat' ? queueItems.slice(0, 5) : actionableQueue).map((q) => (
                <div
                  key={`${q.nurseId}-${q.item.id}-${q.category}-${q.slotIndex}`}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-slate-50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">{q.item.uraian}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {q.nurseName} · {categoryLabel(q.category)} (Slot {q.slotIndex + 1}) ·{' '}
                      <span className="font-mono tabular-nums">{q.slot.tanggal}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectNurse(q.nurseId);
                      onNavigate('queue');
                    }}
                    className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    Tinjau
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Nurse Directory & Compliance Summary */}
        <div className="rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Monitoring Perawat Unit IGD</h2>
              <p className="text-xs text-slate-500">
                Klik nama perawat untuk memeriksa detail logbook dan mengekspor laporan PDF.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs font-medium text-slate-500">
                <tr>
                  <th className="px-5 py-2.5">Perawat</th>
                  <th className="px-3 py-2.5">Jenjang</th>
                  <th className="px-3 py-2.5 text-right">Capaian</th>
                  <th className="px-5 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allNursesSummary.map(({ nurse, stats: ns }) => {
                  const isActive = nurse.id === selectedNurse.id;
                  return (
                    <tr
                      key={nurse.id}
                      onClick={() => onSelectNurse(nurse.id)}
                      className={`cursor-pointer transition-colors ${
                        isActive ? 'bg-[#f0f9f3]' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-5 py-3">
                        <p className="font-medium text-slate-900">{nurse.nama}</p>
                        <p className="font-mono text-xs tabular-nums text-slate-500">{nurse.nik}</p>
                      </td>
                      <td className="px-3 py-3 text-xs font-medium text-slate-700 whitespace-nowrap">
                        PK {nurse.pkLevel}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs font-semibold tabular-nums text-slate-900">
                        {ns.overallPct.toFixed(1)}%
                      </td>
                      <td className="px-5 py-3 text-right text-xs font-medium whitespace-nowrap">
                        {nurse.finalApproval?.approved ? (
                          <span className="text-[#146637]">Disetujui</span>
                        ) : ns.isEligibleForApproval ? (
                          <span className="text-blue-700">Siap Validasi Akhir</span>
                        ) : (
                          <span className="text-amber-700">Proses ({ns.pendingTotal} antrian)</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
