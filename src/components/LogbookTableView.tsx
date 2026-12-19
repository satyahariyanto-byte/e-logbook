import React, { useMemo, useState } from 'react';
import { FileDown, Filter, Search } from 'lucide-react';
import {
  CompetencyItem,
  CompetencyUnit,
  NurseProfile,
  PKLevel,
  RoleDefinition,
  SlotIndex,
  TindakanType,
  ValidationCategory,
  ValidationSlot,
} from '../types/logbook';
import { getActiveItemsForNurse, hasValidatedSlot } from '../utils/logbookStats';
import { ASKEP_INTRO_TEXT, PK_LEVELS, PK_LEVEL_SUMMARY } from '../data/masterCompetencies';
import { ValidationModal } from './ValidationModal';

interface LogbookTableViewProps {
  activeRole: RoleDefinition;
  selectedNurse: NurseProfile;
  units: CompetencyUnit[];
  items: CompetencyItem[];
  onChangeNurseLevel: (nurseId: string, level: PKLevel) => void;
  onSubmitSlot: (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    tanggal: string,
    note: string
  ) => void;
  onValidateSlot: (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    tanggal: string,
    note: string
  ) => void;
  onRejectSlot: (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    reason: string
  ) => void;
  onClearSlot: (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex
  ) => void;
  onOpenPrint: () => void;
}

type StatusFilter = 'all' | 'validated' | 'pending' | 'empty' | 'rejected';

export const LogbookTableView: React.FC<LogbookTableViewProps> = ({
  activeRole,
  selectedNurse,
  units,
  items,
  onChangeNurseLevel,
  onSubmitSlot,
  onValidateSlot,
  onRejectSlot,
  onClearSlot,
  onOpenPrint,
}) => {
  const [search, setSearch] = useState('');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [tindakanFilter, setTindakanFilter] = useState<'all' | TindakanType>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const [modalTarget, setModalTarget] = useState<{
    item: CompetencyItem;
    unit: CompetencyUnit;
    category: ValidationCategory;
    slotIndex: SlotIndex;
    slot: ValidationSlot | null;
  } | null>(null);

  const unitMap = useMemo(() => new Map(units.map((u) => [u.id, u])), [units]);

  const activeItems = useMemo(
    () => getActiveItemsForNurse(items, selectedNurse),
    [items, selectedNurse]
  );

  const activeUnits = useMemo(() => {
    const ids = new Set(activeItems.map((i) => i.unitId));
    return units.filter((u) => ids.has(u.id));
  }, [activeItems, units]);

  const activeUnitDisplayNo = useMemo(() => {
    const map = new Map<string, number>();
    activeUnits.forEach((u, idx) => map.set(u.id, idx + 1));
    return map;
  }, [activeUnits]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeItems.filter((item) => {
      if (unitFilter !== 'all' && item.unitId !== unitFilter) return false;
      if (tindakanFilter !== 'all' && item.tindakan !== tindakanFilter) return false;
      if (q) {
        const unit = unitMap.get(item.unitId);
        const hay = `${item.no} ${item.uraian} ${item.subGroup ?? ''} ${unit?.namaUnit ?? ''} ${unit?.kodeUnit ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (statusFilter !== 'all') {
        const rec = selectedNurse.entries[item.id];
        const allSlots = rec
          ? [...rec.supervisi, ...rec.peer, ...rec.mandiri]
          : [];
        if (statusFilter === 'validated') {
          return rec ? hasValidatedSlot(rec.mandiri) : false;
        }
        if (statusFilter === 'pending') {
          return allSlots.some((s) => s?.status === 'pending');
        }
        if (statusFilter === 'rejected') {
          return allSlots.some((s) => s?.status === 'rejected');
        }
        if (statusFilter === 'empty') {
          return allSlots.every((s) => s === null);
        }
      }

      return true;
    });
  }, [activeItems, unitFilter, tindakanFilter, search, statusFilter, selectedNurse, unitMap]);

  const renderSlotPair = (
    item: CompetencyItem,
    unit: CompetencyUnit,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    slot: ValidationSlot | null
  ) => {
    const canAct = activeRole.id === 'perawat' || activeRole.allowedValidations.includes(category);

    let bgClass = 'hover:bg-slate-100';
    let textClass = 'text-slate-400';

    if (slot?.status === 'validated') {
      bgClass = 'bg-[#f0f9f3] hover:bg-[#dcf2e3]';
      textClass = 'text-[#12512e] font-medium';
    } else if (slot?.status === 'pending') {
      bgClass = 'bg-amber-50 hover:bg-amber-100';
      textClass = 'text-amber-800 font-medium';
    } else if (slot?.status === 'rejected') {
      bgClass = 'bg-red-50 hover:bg-red-100';
      textClass = 'text-red-700 font-medium';
    }

    const title = slot
      ? `${category.toUpperCase()} Slot ${slotIndex + 1} — ${slot.status} (${slot.tanggal})`
      : `Klik untuk ${activeRole.id === 'perawat' ? 'ajukan' : 'tinjau'} ${category} slot ${slotIndex + 1}`;

    return (
      <React.Fragment key={`${item.id}-${category}-${slotIndex}`}>
        <td
          onClick={() => setModalTarget({ item, unit, category, slotIndex, slot })}
          title={title}
          className={`cursor-pointer border border-slate-200 px-1 py-1.5 text-center font-mono text-[10px] tabular-nums transition-colors ${bgClass} ${textClass} ${
            !canAct && !slot ? 'opacity-65' : ''
          }`}
        >
          {slot?.tanggal || ''}
        </td>
        <td
          onClick={() => setModalTarget({ item, unit, category, slotIndex, slot })}
          title={title}
          className={`cursor-pointer border border-slate-200 px-1 py-1.5 text-center font-mono text-[10px] font-semibold transition-colors ${bgClass} ${textClass} ${
            !canAct && !slot ? 'opacity-65' : ''
          }`}
        >
          {slot?.status === 'validated'
            ? slot.paraf
            : slot?.status === 'pending'
            ? '?'
            : slot?.status === 'rejected'
            ? '!'
            : ''}
        </td>
      </React.Fragment>
    );
  };

  let lastSubGroupKey = '';

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Pengisian & Validasi E-Logbook — {PK_LEVEL_SUMMARY[selectedNurse.pkLevel].label}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            {PK_LEVEL_SUMMARY[selectedNurse.pkLevel].diklat} ·{' '}
            <span className="font-mono tabular-nums font-medium text-slate-700">
              {activeItems.length} standar
            </span>{' '}
            aktif di {activeUnits.length} unit. Klik sel <strong>Tgl</strong> atau <strong>Prf</strong> untuk mengajukan atau menandatangani tindakan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <span>Jenjang:</span>
            <select
              value={selectedNurse.pkLevel}
              onChange={(e) => onChangeNurseLevel(selectedNurse.id, e.target.value as PKLevel)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-[#1b8146] focus:outline-none"
            >
              {PK_LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  PK {lv} Gadar
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenPrint}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#146637] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#104226] whitespace-nowrap shrink-0"
          >
            <FileDown className="h-3.5 w-3.5" />
            Format Cetak PDF
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari uraian kompetensi, unit, atau nomor..."
            className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1b8146] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-slate-400 hidden sm:block" />
          <select
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-[#1b8146] focus:outline-none max-w-[200px]"
          >
            <option value="all">Semua Unit ({activeUnits.length})</option>
            {activeUnits.map((u, idx) => (
              <option key={u.id} value={u.id}>
                Unit {idx + 1}: {u.namaUnit}
              </option>
            ))}
          </select>

          <select
            value={tindakanFilter}
            onChange={(e) => setTindakanFilter(e.target.value as 'all' | TindakanType)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-[#1b8146] focus:outline-none"
          >
            <option value="all">Semua Tindakan</option>
            <option value="MANDIRI">MANDIRI</option>
            <option value="DELEGASI">DELEGASI</option>
            <option value="MANDAT">MANDAT</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-[#1b8146] focus:outline-none"
          >
            <option value="all">Semua Status</option>
            <option value="validated">Mandiri Tervalidasi</option>
            <option value="pending">Menunggu Validasi (?)</option>
            <option value="rejected">Perlu Revisi (!)</option>
            <option value="empty">Belum Diisi</option>
          </select>
        </div>
      </div>

      {/* Color legend (accessible text + swatch) */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-sm border border-[#bbe5ca] bg-[#f0f9f3]" />
            Tervalidasi (Tanggal & Paraf)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-sm border border-amber-300 bg-amber-50" />
            ? Menunggu Validasi
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-sm border border-red-300 bg-red-50" />
            ! Perlu Revisi
          </span>
        </div>
        <span className="font-mono tabular-nums text-slate-500">
          Menampilkan {filteredItems.length} dari {activeItems.length} standar PK {selectedNurse.pkLevel}
        </span>
      </div>

      {/* Main Spreadsheet Grid */}
      <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white">
        <table className="w-full min-w-[1160px] border-collapse text-xs">
          <thead className="sticky top-0 z-10 bg-slate-100 text-[10px] font-semibold text-slate-700">
            <tr>
              <th rowSpan={2} className="w-10 border border-slate-300 px-1 py-2 text-center">
                NO UNIT
              </th>
              <th rowSpan={2} className="w-36 border border-slate-300 px-2 py-2 text-left">
                UNIT KOMPETENSI
              </th>
              <th rowSpan={2} className="w-20 border border-slate-300 px-1 py-2 text-center">
                TINDAKAN
              </th>
              <th rowSpan={2} className="w-9 border border-slate-300 px-1 py-2 text-center">
                NO
              </th>
              <th rowSpan={2} className="min-w-[260px] border border-slate-300 px-2.5 py-2 text-left">
                URAIAN KOMPETENSI
              </th>
              <th colSpan={6} className="border border-slate-300 bg-slate-200/70 py-1 text-center">
                Supervisi (PP / Kaper)
              </th>
              <th colSpan={6} className="border border-slate-300 bg-amber-50/90 py-1 text-center text-amber-900">
                Peer (Sejawat / PJ Shift)
              </th>
              <th colSpan={6} className="border border-slate-300 bg-[#f0f9f3] py-1 text-center text-[#12512e]">
                Mandiri (PP / Kaper)
              </th>
            </tr>
            <tr>
              {(['supervisi', 'peer', 'mandiri'] as const).map((cat) =>
                [0, 1, 2].map((i) => (
                  <React.Fragment key={`${cat}-hdr-${i}`}>
                    <th className="w-[46px] border border-slate-300 py-1 text-center font-normal">
                      Tgl
                    </th>
                    <th className="w-[30px] border border-slate-300 py-1 text-center font-normal">
                      Prf
                    </th>
                  </React.Fragment>
                ))
              )}
            </tr>
          </thead>
          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={23} className="px-4 py-10 text-center text-sm text-slate-500">
                  Tidak ada kompetensi yang sesuai dengan filter pencarian Anda.
                </td>
              </tr>
            ) : (
              filteredItems.map((item, idx) => {
                const unit = unitMap.get(item.unitId);
                if (!unit) return null;
                const rec = selectedNurse.entries[item.id] ?? {
                  supervisi: [null, null, null],
                  peer: [null, null, null],
                  mandiri: [null, null, null],
                };

                const subKey = item.subGroup ? `${item.unitId}-${item.subGroup}` : '';
                const showSubHeader = Boolean(subKey && subKey !== lastSubGroupKey);
                if (subKey) lastSubGroupKey = subKey;
                const showAskepIntro =
                  showSubHeader && item.subGroup === 'A. KATEGORI KEGAWATDARURATAN';

                return (
                  <React.Fragment key={item.id}>
                    {showAskepIntro && (
                      <tr className="bg-slate-50">
                        <td
                          colSpan={23}
                          className="border border-slate-300 px-3 py-1.5 text-[10.5px] font-medium text-slate-800"
                        >
                          {ASKEP_INTRO_TEXT}
                        </td>
                      </tr>
                    )}
                    {showSubHeader && (
                      <tr className="bg-slate-100/90">
                        <td
                          colSpan={23}
                          className="border border-slate-300 px-3 py-1 text-[10px] font-bold text-slate-800"
                        >
                          {item.subGroup}
                        </td>
                      </tr>
                    )}
                    <tr className="hover:bg-slate-50/70">
                      <td className="border border-slate-200 px-1 py-1.5 text-center font-mono text-[10px] tabular-nums text-slate-600">
                        {activeUnitDisplayNo.get(item.unitId) ?? unit.no}
                      </td>
                      <td className="border border-slate-200 px-2 py-1.5 text-[10px] text-slate-700 leading-tight">
                        {unit.namaUnit}
                      </td>
                      <td className="border border-slate-200 px-1 py-1.5 text-center text-[9.5px] font-semibold text-slate-700">
                        {item.tindakan}
                      </td>
                      <td className="border border-slate-200 px-1 py-1.5 text-center font-mono text-[10px] tabular-nums text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="border border-slate-200 px-2.5 py-1.5 text-[11px] text-slate-900 leading-snug">
                        {item.uraian}
                      </td>
                      {([0, 1, 2] as SlotIndex[]).map((slotIdx) =>
                        renderSlotPair(item, unit, 'supervisi', slotIdx, rec.supervisi[slotIdx])
                      )}
                      {([0, 1, 2] as SlotIndex[]).map((slotIdx) =>
                        renderSlotPair(item, unit, 'peer', slotIdx, rec.peer[slotIdx])
                      )}
                      {([0, 1, 2] as SlotIndex[]).map((slotIdx) =>
                        renderSlotPair(item, unit, 'mandiri', slotIdx, rec.mandiri[slotIdx])
                      )}
                    </tr>
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Interactive Modal */}
      {modalTarget && (
        <ValidationModal
          nurseName={selectedNurse.nama}
          unit={modalTarget.unit}
          item={modalTarget.item}
          category={modalTarget.category}
          slotIndex={modalTarget.slotIndex}
          existingSlot={modalTarget.slot}
          activeRole={activeRole}
          onClose={() => setModalTarget(null)}
          onSubmitEntry={(tanggal, note) => {
            onSubmitSlot(
              selectedNurse.id,
              modalTarget.item.id,
              modalTarget.category,
              modalTarget.slotIndex,
              tanggal,
              note
            );
            setModalTarget(null);
          }}
          onValidateEntry={(tanggal, note) => {
            onValidateSlot(
              selectedNurse.id,
              modalTarget.item.id,
              modalTarget.category,
              modalTarget.slotIndex,
              tanggal,
              note
            );
            setModalTarget(null);
          }}
          onRejectEntry={(reason) => {
            onRejectSlot(
              selectedNurse.id,
              modalTarget.item.id,
              modalTarget.category,
              modalTarget.slotIndex,
              reason
            );
            setModalTarget(null);
          }}
          onClearSlot={() => {
            onClearSlot(
              selectedNurse.id,
              modalTarget.item.id,
              modalTarget.category,
              modalTarget.slotIndex
            );
            setModalTarget(null);
          }}
        />
      )}
    </div>
  );
};
