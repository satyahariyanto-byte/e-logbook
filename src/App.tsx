import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckSquare,
  ClipboardList,
  Database,
  FileDown,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react';
import {
  AppView,
  CompetencyItem,
  CompetencyRecord,
  MasterDataState,
  NurseProfile,
  PKLevel,
  Role,
  SlotIndex,
  ValidationCategory,
} from './types/logbook';
import { INITIAL_MASTER_DATA } from './data/masterCompetencies';
import { INITIAL_NURSES, ROLES } from './data/seedData';
import { buildValidationQueue, todayDisplayDate } from './utils/logbookStats';
import { HospitalLogo } from './components/HospitalLogo';
import { DashboardView } from './components/DashboardView';
import { LogbookTableView } from './components/LogbookTableView';
import { ValidationQueueView } from './components/ValidationQueueView';
import { MasterCompetencyView } from './components/MasterCompetencyView';
import { PrintOutputView } from './components/PrintOutputView';

const STORAGE_MASTER_KEY = 'elogbook_gadar_master_v2';
const STORAGE_NURSES_KEY = 'elogbook_gadar_nurses_v2';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function emptyRecord(): CompetencyRecord {
  return {
    supervisi: [null, null, null],
    peer: [null, null, null],
    mandiri: [null, null, null],
  };
}

export default function App() {
  const [activeRoleId, setActiveRoleId] = useState<Role>('perawat');
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [masterData, setMasterData] = useState<MasterDataState>(() =>
    loadFromStorage<MasterDataState>(STORAGE_MASTER_KEY, INITIAL_MASTER_DATA)
  );
  const [nurses, setNurses] = useState<NurseProfile[]>(() =>
    loadFromStorage<NurseProfile[]>(STORAGE_NURSES_KEY, INITIAL_NURSES)
  );
  const [selectedNurseId, setSelectedNurseId] = useState<string>(INITIAL_NURSES[0].id);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MASTER_KEY, JSON.stringify(masterData));
    } catch {
      // ignore storage quota errors
    }
  }, [masterData]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NURSES_KEY, JSON.stringify(nurses));
    } catch {
      // ignore storage quota errors
    }
  }, [nurses]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeRole = useMemo(
    () => ROLES.find((r) => r.id === activeRoleId) ?? ROLES[0],
    [activeRoleId]
  );

  const selectedNurse = useMemo(
    () => nurses.find((n) => n.id === selectedNurseId) ?? nurses[0],
    [nurses, selectedNurseId]
  );

  const queueItems = useMemo(
    () => buildValidationQueue(nurses, masterData.units, masterData.items, activeRole),
    [nurses, masterData.units, masterData.items, activeRole]
  );

  const pendingForRoleCount = useMemo(
    () => queueItems.filter((q) => q.canValidate).length,
    [queueItems]
  );

  const notify = (msg: string) => setToast(msg);

  // Mutations: Logbook slots
  const updateNurseRecord = (
    nurseId: string,
    itemId: string,
    updater: (rec: CompetencyRecord) => CompetencyRecord
  ) => {
    setNurses((prev) =>
      prev.map((nurse) => {
        if (nurse.id !== nurseId) return nurse;
        const current = nurse.entries[itemId] ?? emptyRecord();
        const nextRec = updater({
          supervisi: [...current.supervisi] as CompetencyRecord['supervisi'],
          peer: [...current.peer] as CompetencyRecord['peer'],
          mandiri: [...current.mandiri] as CompetencyRecord['mandiri'],
        });
        return {
          ...nurse,
          entries: {
            ...nurse.entries,
            [itemId]: nextRec,
          },
        };
      })
    );
  };

  const handleSubmitSlot = (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    tanggal: string,
    note: string
  ) => {
    updateNurseRecord(nurseId, itemId, (rec) => {
      rec[category][slotIndex] = {
        status: 'pending',
        tanggal,
        paraf: '',
        submittedBy: activeRole.userName,
        submittedAt: `${tanggal} ${new Date().toTimeString().slice(0, 5)}`,
        note: note || undefined,
      };
      return rec;
    });
    notify(`Tindakan ${category.toUpperCase()} diajukan ke antrian validasi.`);
  };

  const handleValidateSlot = (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    tanggal: string,
    note: string
  ) => {
    if (!activeRole.allowedValidations.includes(category)) {
      notify(`Peran ${activeRole.shortLabel} tidak berwenang memvalidasi kolom ${category}.`);
      return;
    }
    updateNurseRecord(nurseId, itemId, (rec) => {
      rec[category][slotIndex] = {
        status: 'validated',
        tanggal,
        paraf: activeRole.initials,
        validatorName: activeRole.userName,
        validatorRole: activeRole.id,
        validatedAt: `${todayDisplayDate()} ${new Date().toTimeString().slice(0, 5)}`,
        note: note || undefined,
      };
      return rec;
    });
    notify(`Validasi ${category.toUpperCase()} disahkan dengan paraf ${activeRole.initials}.`);
  };

  const handleRejectSlot = (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    reason: string
  ) => {
    updateNurseRecord(nurseId, itemId, (rec) => {
      const existing = rec[category][slotIndex];
      rec[category][slotIndex] = {
        status: 'rejected',
        tanggal: existing?.tanggal || todayDisplayDate(),
        paraf: activeRole.initials,
        validatorName: activeRole.userName,
        validatorRole: activeRole.id,
        validatedAt: `${todayDisplayDate()} ${new Date().toTimeString().slice(0, 5)}`,
        note: existing?.note,
        rejectionReason: reason,
      };
      return rec;
    });
    notify('Catatan revisi telah dikirim ke perawat.');
  };

  const handleClearSlot = (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex
  ) => {
    updateNurseRecord(nurseId, itemId, (rec) => {
      rec[category][slotIndex] = null;
      return rec;
    });
    notify('Isian slot telah dihapus.');
  };

  const handleChangeNurseLevel = (nurseId: string, level: PKLevel) => {
    setNurses((prev) =>
      prev.map((n) => (n.id === nurseId ? { ...n, pkLevel: level } : n))
    );
    notify(`Jenjang logbook diubah ke PK ${level} Gadar.`);
  };

  const handleApproveFinal = (nurseId: string, note: string) => {
    setNurses((prev) =>
      prev.map((n) =>
        n.id === nurseId
          ? {
              ...n,
              finalApproval: {
                approved: true,
                approvedBy: activeRole.userName,
                approvedRole: activeRole.id,
                approvedAt: `${todayDisplayDate()} ${new Date().toTimeString().slice(0, 5)}`,
                note,
              },
            }
          : n
      )
    );
    notify(`Logbook resmi disetujui oleh ${activeRole.userName}.`);
  };

  // Mutations: Master data (PP)
  const handleSaveMasterItem = (item: CompetencyItem, isNew: boolean) => {
    setMasterData((prev) => {
      const nextItems = isNew
        ? [...prev.items, item]
        : prev.items.map((i) => (i.id === item.id ? item : i));
      nextItems.sort((a, b) => a.no - b.no);
      return { ...prev, items: nextItems };
    });
    notify(isNew ? 'Kompetensi baru ditambahkan ke master.' : 'Perubahan kompetensi disimpan.');
  };

  const handleDeleteMasterItem = (itemId: string) => {
    setMasterData((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.id !== itemId),
    }));
    notify('Item kompetensi dihapus dari master.');
  };

  const handleToggleItemPk = (itemId: string, level: PKLevel) => {
    setMasterData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              pkLevels: {
                ...item.pkLevels,
                [level]: !item.pkLevels[level],
              },
            }
          : item
      ),
    }));
  };

  const handleAddUnit = (kodeUnit: string, namaUnit: string) => {
    setMasterData((prev) => {
      const nextNo = prev.units.reduce((max, u) => Math.max(max, u.no), 0) + 1;
      return {
        ...prev,
        units: [
          ...prev.units,
          { id: `u_${Date.now()}`, no: nextNo, kodeUnit, namaUnit },
        ],
      };
    });
    notify(`Unit "${namaUnit}" ditambahkan ke master.`);
  };

  const handleUpdateDiklat = (id: string, jenisDiklat: string) => {
    setMasterData((prev) => ({
      ...prev,
      diklat: prev.diklat.map((d) => (d.id === id ? { ...d, jenisDiklat } : d)),
    }));
    notify('Standar diklat diperbarui.');
  };

  const handleResetMaster = () => {
    setMasterData(INITIAL_MASTER_DATA);
    notify('Master kompetensi dikembalikan ke data standar PDF.');
  };

  const navItems: { id: AppView; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'logbook', label: 'Tabel E-Logbook', icon: <ClipboardList className="h-4 w-4" /> },
    {
      id: 'queue',
      label: 'Antrian Validasi',
      icon: <CheckSquare className="h-4 w-4" />,
      badge: activeRole.allowedValidations.length > 0 ? pendingForRoleCount : queueItems.length,
    },
    { id: 'master', label: 'Master Kompetensi', icon: <Database className="h-4 w-4" /> },
    { id: 'output', label: 'Output & Ekspor PDF', icon: <FileDown className="h-4 w-4" /> },
  ];

  const viewTitleMap: Record<AppView, string> = {
    dashboard: 'Dashboard Interaktif',
    logbook: 'Tabel E-Logbook',
    queue: 'Antrian Validasi',
    master: 'Master Kompetensi (PP)',
    output: 'Output Laporan PDF',
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white border-r border-slate-200">
      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
        <HospitalLogo size={34} />
        <div className="min-w-0">
          <div className="truncate text-sm font-bold tracking-tight text-slate-900">
            E-Logbook PK Gadar
          </div>
          <div className="truncate text-[11px] text-slate-500">
            RS Hermina Tangkubanprahu · IGD
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveView(item.id);
                setMobileMenuOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#f0f9f3] text-[#146637]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-2.5">
                {item.icon}
                <span>{item.label}</span>
              </span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="font-mono text-xs font-semibold tabular-nums text-amber-700">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Role Switcher */}
      <div className="border-t border-slate-200 bg-slate-50/80 p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-slate-600">Simulasi Peran Aktif</span>
          <span className="font-mono text-[10px] font-semibold text-[#146637]">
            Prf: {activeRole.initials}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {ROLES.map((role) => {
            const selected = role.id === activeRoleId;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => {
                  setActiveRoleId(role.id);
                  notify(`Beralih ke peran ${role.label}.`);
                }}
                className={`rounded-md border px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  selected
                    ? 'border-[#146637] bg-[#146637] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {role.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="pt-1 text-[11px] leading-snug text-slate-500">
          <p className="font-medium text-slate-800 truncate">{activeRole.userName}</p>
          <p className="mt-0.5 line-clamp-2">{activeRole.description}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[80vw]">
            {sidebarContent}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-3 top-4 rounded-md p-1 text-slate-500 hover:bg-slate-100"
              aria-label="Tutup menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="lg:pl-64 print-only-full">
        {/* Top Bar (excluded when printing PDF) */}
        <header className="no-print sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Buka menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="text-slate-400 hidden sm:inline">E-Logbook</span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="font-semibold text-slate-900 truncate">
                {viewTitleMap[activeView]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <select
              value={selectedNurse.id}
              onChange={(e) => setSelectedNurseId(e.target.value)}
              aria-label="Pilih perawat"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-[#1b8146] focus:outline-none max-w-[180px]"
            >
              {nurses.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.nama} (PK {n.pkLevel})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setActiveView('output')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#146637] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#104226] whitespace-nowrap"
            >
              <FileDown className="h-3.5 w-3.5" />
              Ekspor PDF
            </button>
          </div>
        </header>

        {/* Active View */}
        <main className="mx-auto max-w-[1280px] p-4 sm:p-6 print-only-full">
          {activeView === 'dashboard' && (
            <DashboardView
              activeRole={activeRole}
              selectedNurse={selectedNurse}
              nurses={nurses}
              units={masterData.units}
              items={masterData.items}
              queueItems={queueItems}
              onSelectNurse={setSelectedNurseId}
              onNavigate={setActiveView}
              onApproveFinal={handleApproveFinal}
            />
          )}

          {activeView === 'logbook' && (
            <LogbookTableView
              activeRole={activeRole}
              selectedNurse={selectedNurse}
              units={masterData.units}
              items={masterData.items}
              onChangeNurseLevel={handleChangeNurseLevel}
              onSubmitSlot={handleSubmitSlot}
              onValidateSlot={handleValidateSlot}
              onRejectSlot={handleRejectSlot}
              onClearSlot={handleClearSlot}
              onOpenPrint={() => setActiveView('output')}
            />
          )}

          {activeView === 'queue' && (
            <ValidationQueueView
              activeRole={activeRole}
              queueItems={queueItems}
              onValidate={handleValidateSlot}
              onReject={handleRejectSlot}
            />
          )}

          {activeView === 'master' && (
            <MasterCompetencyView
              activeRole={activeRole}
              units={masterData.units}
              items={masterData.items}
              diklat={masterData.diklat}
              onSaveItem={handleSaveMasterItem}
              onDeleteItem={handleDeleteMasterItem}
              onToggleItemPk={handleToggleItemPk}
              onAddUnit={handleAddUnit}
              onUpdateDiklat={handleUpdateDiklat}
              onResetMaster={handleResetMaster}
            />
          )}

          {activeView === 'output' && (
            <PrintOutputView
              activeRole={activeRole}
              selectedNurse={selectedNurse}
              units={masterData.units}
              items={masterData.items}
              onChangeNurseLevel={handleChangeNurseLevel}
            />
          )}
        </main>
      </div>

      {/* Subtle Toast Notification */}
      {toast && (
        <div className="no-print fixed bottom-4 right-4 z-50 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
