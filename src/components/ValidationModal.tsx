import React, { useState } from 'react';
import { Check, Lock, Trash2, X } from 'lucide-react';
import {
  CompetencyItem,
  CompetencyUnit,
  RoleDefinition,
  SlotIndex,
  ValidationCategory,
  ValidationSlot,
} from '../types/logbook';
import {
  categoryLabel,
  categoryValidatorHint,
  formatShortDate,
  todayDisplayDate,
} from '../utils/logbookStats';

interface ValidationModalProps {
  nurseName: string;
  unit: CompetencyUnit;
  item: CompetencyItem;
  category: ValidationCategory;
  slotIndex: SlotIndex;
  existingSlot: ValidationSlot | null;
  activeRole: RoleDefinition;
  onClose: () => void;
  onSubmitEntry: (tanggal: string, note: string) => void;
  onValidateEntry: (tanggal: string, note: string) => void;
  onRejectEntry: (reason: string) => void;
  onClearSlot: () => void;
}

export const ValidationModal: React.FC<ValidationModalProps> = ({
  nurseName,
  unit,
  item,
  category,
  slotIndex,
  existingSlot,
  activeRole,
  onClose,
  onSubmitEntry,
  onValidateEntry,
  onRejectEntry,
  onClearSlot,
}) => {
  const defaultIso = new Date().toISOString().split('T')[0];
  const [dateInput, setDateInput] = useState(defaultIso);
  const [noteInput, setNoteInput] = useState(existingSlot?.note ?? '');
  const [rejectReason, setRejectReason] = useState(existingSlot?.rejectionReason ?? '');
  const [showRejectBox, setShowRejectBox] = useState(false);

  const canValidateThis = activeRole.allowedValidations.includes(category);
  const isPerawat = activeRole.id === 'perawat';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Unit {unit.no} · {categoryLabel(category)} — Slot {slotIndex + 1}
            </p>
            <h3 className="mt-0.5 text-base font-semibold text-slate-900">
              #{item.no} {item.uraian}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Perawat: <span className="font-medium text-slate-700">{nurseName}</span> · Tindakan:{' '}
              <span className="font-medium text-slate-700">{item.tindakan}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Tutup dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Rule notice */}
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-2.5 text-xs text-slate-600">
          {categoryValidatorHint(category)}.
        </div>

        <div className="space-y-4 px-5 py-4">
          {/* Existing slot status summary */}
          {existingSlot && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-700">
                  Status:{' '}
                  {existingSlot.status === 'validated' ? (
                    <span className="text-[#146637]">Tervalidasi</span>
                  ) : existingSlot.status === 'pending' ? (
                    <span className="text-amber-700">Menunggu Validasi</span>
                  ) : (
                    <span className="text-red-700">Perlu Revisi / Ulang</span>
                  )}
                </span>
                <span className="font-mono tabular-nums text-slate-600">
                  {existingSlot.tanggal}
                </span>
              </div>
              {existingSlot.paraf && (
                <p className="text-slate-600">
                  Paraf: <span className="font-mono font-semibold text-slate-900">{existingSlot.paraf}</span>{' '}
                  {existingSlot.validatorName ? `(${existingSlot.validatorName})` : ''}
                </p>
              )}
              {existingSlot.note && <p className="text-slate-600">Catatan: {existingSlot.note}</p>}
              {existingSlot.rejectionReason && (
                <p className="text-red-700 font-medium">
                  Alasan revisi: {existingSlot.rejectionReason}
                </p>
              )}
            </div>
          )}

          {/* Input fields */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-700">Tanggal Tindakan</label>
              <input
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1b8146] focus:outline-none focus:ring-1 focus:ring-[#1b8146]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Tanggal di Kolom PDF
              </label>
              <div className="mt-1 flex h-[38px] items-center rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm tabular-nums text-slate-700">
                {formatShortDate(dateInput) || todayDisplayDate()}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">
              Catatan Klinis / Konteks Shift (Opsional)
            </label>
            <textarea
              rows={2}
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Contoh: Shift pagi bed 3, disaksikan langsung tanpa bantuan..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1b8146] focus:outline-none focus:ring-1 focus:ring-[#1b8146]"
            />
          </div>

          {/* Rejection input if toggled */}
          {showRejectBox && canValidateThis && (
            <div>
              <label className="block text-xs font-medium text-red-700">
                Alasan Pengembalian / Perlu Pengulangan
              </label>
              <textarea
                rows={2}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Jelaskan langkah yang perlu diulang atau diperbaiki..."
                className="mt-1 w-full rounded-lg border border-red-300 bg-red-50/40 px-3 py-2 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>
          )}

          {/* Permission lock notice for non-authorized validators */}
          {!isPerawat && !canValidateThis && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                Peran <strong>{activeRole.label}</strong> tidak memiliki wewenang menandatangani kolom{' '}
                <strong>{categoryLabel(category)}</strong>. Ganti peran di panel kiri untuk menguji
                validasi kolom ini.
              </span>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3 rounded-b-xl">
          <div>
            {existingSlot && (isPerawat || canValidateThis) && (
              <button
                type="button"
                onClick={onClearSlot}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-200 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Hapus Slot
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Tutup
            </button>

            {isPerawat && (
              <button
                type="button"
                onClick={() => onSubmitEntry(formatShortDate(dateInput), noteInput.trim())}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#146637] px-4 py-2 text-xs font-medium text-white hover:bg-[#104226]"
              >
                Ajukan untuk Validasi
              </button>
            )}

            {canValidateThis && !showRejectBox && (
              <>
                {existingSlot?.status === 'pending' && (
                  <button
                    type="button"
                    onClick={() => setShowRejectBox(true)}
                    className="rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50"
                  >
                    Minta Revisi
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onValidateEntry(formatShortDate(dateInput), noteInput.trim())}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#146637] px-4 py-2 text-xs font-medium text-white hover:bg-[#104226]"
                >
                  <Check className="h-3.5 w-3.5" />
                  Validasi ({activeRole.initials})
                </button>
              </>
            )}

            {canValidateThis && showRejectBox && (
              <button
                type="button"
                onClick={() => {
                  if (rejectReason.trim()) {
                    onRejectEntry(rejectReason.trim());
                  }
                }}
                disabled={!rejectReason.trim()}
                className="rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                Kirim Catatan Revisi
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
