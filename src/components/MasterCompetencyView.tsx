import React, { useMemo, useState } from 'react';
import { Check, Lock, Pencil, Plus, RotateCcw, Search, Trash2, X } from 'lucide-react';
import {
  CompetencyItem,
  CompetencyUnit,
  DiklatStandard,
  PKLevel,
  RoleDefinition,
  TindakanType,
} from '../types/logbook';
import { PK_LEVELS } from '../data/masterCompetencies';

interface MasterCompetencyViewProps {
  activeRole: RoleDefinition;
  units: CompetencyUnit[];
  items: CompetencyItem[];
  diklat: DiklatStandard[];
  onSaveItem: (item: CompetencyItem, isNew: boolean) => void;
  onDeleteItem: (itemId: string) => void;
  onToggleItemPk: (itemId: string, level: PKLevel) => void;
  onAddUnit: (kodeUnit: string, namaUnit: string) => void;
  onUpdateDiklat: (id: string, jenisDiklat: string) => void;
  onResetMaster: () => void;
}

type MasterTab = 'items' | 'matrix' | 'diklat';

export const MasterCompetencyView: React.FC<MasterCompetencyViewProps> = ({
  activeRole,
  units,
  items,
  diklat,
  onSaveItem,
  onDeleteItem,
  onToggleItemPk,
  onAddUnit,
  onUpdateDiklat,
  onResetMaster,
}) => {
  const [tab, setTab] = useState<MasterTab>('items');
  const [search, setSearch] = useState('');
  const [unitFilter, setUnitFilter] = useState('all');
  const [editingItem, setEditingItem] = useState<CompetencyItem | null>(null);
  const [isNewItem, setIsNewItem] = useState(false);

  // Add unit inline state
  const [showAddUnit, setShowAddUnit] = useState(false);
  const [newUnitKode, setNewUnitKode] = useState('');
  const [newUnitNama, setNewUnitNama] = useState('');

  // Confirm reset inline state
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Diklat editing
  const [editingDiklatId, setEditingDiklatId] = useState<string | null>(null);
  const [diklatDraft, setDiklatDraft] = useState('');

  const canEdit = activeRole.canEditMaster;
  const unitMap = useMemo(() => new Map(units.map((u) => [u.id, u])), [units]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (unitFilter !== 'all' && item.unitId !== unitFilter) return false;
      if (!q) return true;
      const unit = unitMap.get(item.unitId);
      return `${item.no} ${item.uraian} ${item.subGroup ?? ''} ${unit?.namaUnit ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, unitFilter, search, unitMap]);

  const openNewItemModal = () => {
    const nextNo = items.reduce((max, i) => Math.max(max, i.no), 0) + 1;
    setEditingItem({
      id: `c_custom_${Date.now()}`,
      unitId: units[0]?.id ?? 'u1',
      no: nextNo,
      tindakan: 'MANDIRI',
      subGroup: '',
      uraian: '',
      pkLevels: { '1A': true, '1B': true, '2A': true, '2B': true, '3A': true, '3B': true },
    });
    setIsNewItem(true);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Master Kompetensi & Standar Diklat
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Kelola unit kompetensi, uraian tindakan, pemetaan jenjang PK 1A–3B, dan standar diklat IGD/PONEK.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canEdit && (
            <>
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Default
              </button>
              <button
                type="button"
                onClick={() => setShowAddUnit(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Unit
              </button>
              <button
                type="button"
                onClick={openNewItemModal}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#146637] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#104226] whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Kompetensi
              </button>
            </>
          )}
        </div>
      </div>

      {/* Role restriction notice if not PP */}
      {!canEdit && (
        <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-semibold">Mode Baca Saja ({activeRole.label})</p>
            <p className="mt-0.5 text-amber-800">
              Menu penambahan, pengubahan, dan penghapusan Master Kompetensi hanya aktif untuk peran{' '}
              <strong>PP (Perawat Pendidik)</strong>. Ganti peran aktif ke <strong>PP</strong> di
              sidebar untuk menguji fitur editor ini.
            </p>
          </div>
        </div>
      )}

      {/* Inline reset confirmation */}
      {confirmReset && canEdit && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-900">
          <span>
            Kembalikan seluruh unit kompetensi, uraian, matriks PK, dan standar diklat ke data bawaan PDF?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-md border border-slate-300 bg-white px-3 py-1 font-medium text-slate-700"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => {
                onResetMaster();
                setConfirmReset(false);
              }}
              className="rounded-md bg-red-600 px-3 py-1 font-medium text-white hover:bg-red-700"
            >
              Ya, Reset Master
            </button>
          </div>
        </div>
      )}

      {/* Segmented tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setTab('items')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              tab === 'items'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Uraian Kompetensi ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('matrix')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              tab === 'matrix'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Matriks PK 1A–3B
          </button>
          <button
            type="button"
            onClick={() => setTab('diklat')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              tab === 'diklat'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Standar Diklat ({diklat.length})
          </button>
        </div>

        {tab !== 'diklat' && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari uraian..."
                className="w-52 rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-2.5 text-xs focus:border-[#1b8146] focus:outline-none"
              />
            </div>
            <select
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              className="max-w-[210px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-[#1b8146] focus:outline-none"
            >
              <option value="all">Semua Unit ({units.length})</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  Unit {u.no}: {u.namaUnit}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* TAB 1: Items CRUD Table */}
      {tab === 'items' && (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[820px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600">
              <tr>
                <th className="w-12 px-3 py-2.5 text-center">No</th>
                <th className="w-48 px-3 py-2.5">Unit Kompetensi</th>
                <th className="w-24 px-3 py-2.5 text-center">Tindakan</th>
                <th className="px-3 py-2.5">Uraian Kompetensi</th>
                <th className="w-36 px-3 py-2.5 text-center">Jenjang Aktif</th>
                {canEdit && <th className="w-28 px-3 py-2.5 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((item) => {
                const unit = unitMap.get(item.unitId);
                const activeLevels = PK_LEVELS.filter((lv) => item.pkLevels[lv]).join(', ');
                return (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 text-center font-mono tabular-nums text-slate-500">
                      {item.no}
                    </td>
                    <td className="px-3 py-2.5 text-slate-700">
                      <p className="font-medium text-slate-900">Unit {unit?.no}</p>
                      <p className="truncate max-w-[180px] text-[11px] text-slate-500">
                        {unit?.namaUnit}
                      </p>
                    </td>
                    <td className="px-3 py-2.5 text-center font-semibold text-slate-700">
                      {item.tindakan}
                    </td>
                    <td className="px-3 py-2.5">
                      {item.subGroup && (
                        <p className="text-[10px] font-semibold text-slate-400">
                          {item.subGroup}
                        </p>
                      )}
                      <p className="text-slate-900">{item.uraian}</p>
                    </td>
                    <td className="px-3 py-2.5 text-center font-mono text-[10px] text-slate-600">
                      {activeLevels || 'Nonaktif'}
                    </td>
                    {canEdit && (
                      <td className="px-3 py-2.5 text-right whitespace-nowrap">
                        {confirmDeleteId === item.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteItem(item.id);
                                setConfirmDeleteId(null);
                              }}
                              className="rounded bg-red-600 px-2 py-1 text-[10px] font-medium text-white"
                            >
                              Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded border border-slate-300 px-2 py-1 text-[10px] text-slate-600"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingItem({ ...item, pkLevels: { ...item.pkLevels } });
                                setIsNewItem(false);
                              }}
                              className="rounded p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                              title="Edit kompetensi"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-700"
                              title="Hapus kompetensi"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: PK 1A - 3B Competency Matrix (matches PDF pages 22-27) */}
      {tab === 'matrix' && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {PK_LEVELS.map((lv) => {
              const count = items.filter((i) => i.pkLevels[lv]).length;
              return (
                <div
                  key={lv}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center"
                >
                  <p className="text-[11px] font-semibold text-slate-600">PK {lv}</p>
                  <p className="font-mono text-base font-semibold tabular-nums text-[#146637]">
                    {count}
                  </p>
                  <p className="text-[10px] text-slate-400">standar</p>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-slate-500">
            Sel merah menandakan kompetensi belum wajib/tidak aktif pada jenjang tersebut.{' '}
            {canEdit ? 'Klik sel untuk mengaktifkan/menonaktifkan tanda centang (✓).' : ''}
          </p>
          <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white">
            <table className="w-full min-w-[760px] border-collapse text-xs">
              <thead className="bg-slate-100 text-[10px] font-bold text-slate-800">
                <tr>
                  <th rowSpan={2} className="w-10 border border-slate-300 py-2 text-center">
                    NO
                  </th>
                  <th rowSpan={2} className="w-40 border border-slate-300 px-2 py-2 text-left">
                    UNIT KOMPETENSI
                  </th>
                  <th rowSpan={2} className="w-20 border border-slate-300 py-2 text-center">
                    TINDAKAN
                  </th>
                  <th rowSpan={2} className="border border-slate-300 px-2 py-2 text-left">
                    URAIAN KOMPETENSI
                  </th>
                  <th colSpan={2} className="border border-slate-300 py-1 text-center">
                    PERAWAT KLINIS I
                  </th>
                  <th colSpan={2} className="border border-slate-300 py-1 text-center">
                    PERAWAT KLINIS II
                  </th>
                  <th colSpan={2} className="border border-slate-300 py-1 text-center">
                    PERAWAT KLINIS III
                  </th>
                </tr>
                <tr>
                  {PK_LEVELS.map((lv) => (
                    <th key={lv} className="w-12 border border-slate-300 py-1 text-center">
                      {lv}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => {
                  const unit = unitMap.get(item.unitId);
                  return (
                    <tr key={item.id}>
                      <td className="border border-slate-200 py-1.5 text-center font-mono text-[10px] tabular-nums text-slate-600">
                        {item.no}
                      </td>
                      <td className="border border-slate-200 px-2 py-1.5 text-[10px] text-slate-700">
                        {unit?.namaUnit}
                      </td>
                      <td className="border border-slate-200 py-1.5 text-center text-[10px] font-semibold text-slate-700">
                        {item.tindakan}
                      </td>
                      <td className="border border-slate-200 px-2 py-1.5 text-[11px] text-slate-900">
                        {item.uraian}
                      </td>
                      {PK_LEVELS.map((lv) => {
                        const active = item.pkLevels[lv];
                        return (
                          <td
                            key={lv}
                            onClick={() => canEdit && onToggleItemPk(item.id, lv)}
                            className={`border border-slate-300 py-1.5 text-center text-xs font-bold transition-colors ${
                              canEdit ? 'cursor-pointer' : ''
                            } ${
                              active
                                ? 'bg-white text-[#146637] hover:bg-[#f0f9f3]'
                                : 'bg-red-400/80 text-white hover:bg-red-500/80'
                            }`}
                          >
                            {active ? '✓' : ''}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Standar Diklat (matches PDF page 24) */}
      {tab === 'diklat' && (
        <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-xs">
            <thead className="bg-orange-100/80 text-[11px] font-bold text-slate-900">
              <tr>
                <th className="w-12 border border-slate-300 py-2 text-center">NO</th>
                <th className="w-32 border border-slate-300 px-3 py-2 text-center">UNIT PELAYANAN</th>
                <th className="w-32 border border-slate-300 px-3 py-2 text-center">LEVEL PERAWAT</th>
                <th className="border border-slate-300 px-3 py-2 text-left">JENIS DIKLAT</th>
                {canEdit && <th className="w-24 border border-slate-300 px-3 py-2 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {diklat.map((row, idx) => {
                const isEditing = editingDiklatId === row.id;
                return (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="border border-slate-200 py-2 text-center font-mono tabular-nums text-slate-600">
                      {idx + 1}
                    </td>
                    <td className="border border-slate-200 px-3 py-2 text-center font-semibold text-slate-800">
                      {row.unitPelayanan}
                    </td>
                    <td className="border border-slate-200 px-3 py-2 text-center font-mono text-[11px] font-medium text-slate-800">
                      {row.levelPerawat}
                    </td>
                    <td className="border border-slate-200 px-3 py-2 text-slate-900">
                      {isEditing ? (
                        <input
                          type="text"
                          value={diklatDraft}
                          onChange={(e) => setDiklatDraft(e.target.value)}
                          className="w-full rounded border border-[#1b8146] px-2 py-1 text-xs focus:outline-none"
                        />
                      ) : (
                        row.jenisDiklat
                      )}
                    </td>
                    {canEdit && (
                      <td className="border border-slate-200 px-3 py-2 text-right whitespace-nowrap">
                        {isEditing ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateDiklat(row.id, diklatDraft.trim());
                                setEditingDiklatId(null);
                              }}
                              className="rounded bg-[#146637] p-1 text-white"
                              title="Simpan"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingDiklatId(null)}
                              className="rounded border border-slate-300 p-1 text-slate-600"
                              title="Batal"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingDiklatId(row.id);
                              setDiklatDraft(row.jenisDiklat);
                            }}
                            className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                            title="Edit jenis diklat"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Unit Modal */}
      {showAddUnit && canEdit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setShowAddUnit(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h3 className="text-base font-semibold text-slate-900">Tambah Unit Kompetensi</h3>
              <button
                type="button"
                onClick={() => setShowAddUnit(false)}
                className="rounded p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 px-5 py-4">
              <div>
                <label className="block text-xs font-medium text-slate-700">Kode Unit Kompetensi</label>
                <input
                  type="text"
                  value={newUnitKode}
                  onChange={(e) => setNewUnitKode(e.target.value)}
                  placeholder="Contoh: KES.VK01.024.01"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1b8146] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">Nama Unit Kompetensi</label>
                <input
                  type="text"
                  value={newUnitNama}
                  onChange={(e) => setNewUnitNama(e.target.value)}
                  placeholder="Contoh: Manajemen Code Blue"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1b8146] focus:outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3 rounded-b-xl">
              <button
                type="button"
                onClick={() => setShowAddUnit(false)}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={!newUnitNama.trim()}
                onClick={() => {
                  onAddUnit(newUnitKode.trim() || `KES.VK01.0${units.length + 1}.01`, newUnitNama.trim());
                  setNewUnitKode('');
                  setNewUnitNama('');
                  setShowAddUnit(false);
                }}
                className="rounded-lg bg-[#146637] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#104226] disabled:opacity-50"
              >
                Simpan Unit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Competency Item Modal */}
      {editingItem && canEdit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setEditingItem(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h3 className="text-base font-semibold text-slate-900">
                {isNewItem ? 'Tambah Uraian Kompetensi' : `Edit Kompetensi #${editingItem.no}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 px-5 py-4 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block font-medium text-slate-700">Unit Kompetensi</label>
                  <select
                    value={editingItem.unitId}
                    onChange={(e) => setEditingItem({ ...editingItem, unitId: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs focus:border-[#1b8146] focus:outline-none"
                  >
                    {units.map((u) => (
                      <option key={u.id} value={u.id}>
                        Unit {u.no}: {u.namaUnit}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700">Tindakan</label>
                  <select
                    value={editingItem.tindakan}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, tindakan: e.target.value as TindakanType })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs focus:border-[#1b8146] focus:outline-none"
                  >
                    <option value="MANDIRI">MANDIRI</option>
                    <option value="DELEGASI">DELEGASI</option>
                    <option value="MANDAT">MANDAT</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <div>
                  <label className="block font-medium text-slate-700">No Urut</label>
                  <input
                    type="number"
                    min={1}
                    value={editingItem.no}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, no: Number(e.target.value) || 1 })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs focus:border-[#1b8146] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block font-medium text-slate-700">
                    Sub-Kategori / Header (Opsional)
                  </label>
                  <input
                    type="text"
                    value={editingItem.subGroup ?? ''}
                    onChange={(e) => setEditingItem({ ...editingItem, subGroup: e.target.value })}
                    placeholder="Contoh: Airway :, A. KATEGORI KEGAWATDARURATAN"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#1b8146] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700">Uraian Kompetensi</label>
                <textarea
                  rows={3}
                  value={editingItem.uraian}
                  onChange={(e) => setEditingItem({ ...editingItem, uraian: e.target.value })}
                  placeholder="Tuliskan uraian tindakan/kompetensi sesuai SPO..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#1b8146] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1.5">
                  Berlaku untuk Jenjang Perawat Klinik (Matriks Standar)
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {PK_LEVELS.map((lv) => {
                    const checked = editingItem.pkLevels[lv];
                    return (
                      <button
                        key={lv}
                        type="button"
                        onClick={() =>
                          setEditingItem({
                            ...editingItem,
                            pkLevels: { ...editingItem.pkLevels, [lv]: !checked },
                          })
                        }
                        className={`rounded-lg border py-2 text-center font-mono text-xs font-semibold transition-colors ${
                          checked
                            ? 'border-[#1b8146] bg-[#f0f9f3] text-[#146637]'
                            : 'border-slate-300 bg-slate-50 text-slate-400'
                        }`}
                      >
                        {checked ? `✓ ${lv}` : lv}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3 rounded-b-xl">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={!editingItem.uraian.trim()}
                onClick={() => {
                  onSaveItem(
                    {
                      ...editingItem,
                      uraian: editingItem.uraian.trim(),
                      subGroup: editingItem.subGroup?.trim() || undefined,
                    },
                    isNewItem
                  );
                  setEditingItem(null);
                }}
                className="rounded-lg bg-[#146637] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#104226] disabled:opacity-50"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
