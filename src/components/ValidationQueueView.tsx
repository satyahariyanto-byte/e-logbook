import React, { useMemo, useState } from 'react';
import { Check, Lock, XCircle } from 'lucide-react';
import {
  RoleDefinition,
  SlotIndex,
  ValidationCategory,
} from '../types/logbook';
import { categoryLabel, QueueItem } from '../utils/logbookStats';

interface ValidationQueueViewProps {
  activeRole: RoleDefinition;
  queueItems: QueueItem[];
  onValidate: (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    tanggal: string,
    note: string
  ) => void;
  onReject: (
    nurseId: string,
    itemId: string,
    category: ValidationCategory,
    slotIndex: SlotIndex,
    reason: string
  ) => void;
}

export const ValidationQueueView: React.FC<ValidationQueueViewProps> = ({
  activeRole,
  queueItems,
  onValidate,
  onReject,
}) => {
  const [filterScope, setFilterScope] = useState<'mine' | 'all'>(
    activeRole.allowedValidations.length > 0 ? 'mine' : 'all'
  );
  const [rejectingKey, setRejectingKey] = useState<string | null>(null);
  const [rejectText, setRejectText] = useState('');

  const displayed = useMemo(() => {
    if (filterScope === 'mine' && activeRole.allowedValidations.length > 0) {
      return queueItems.filter((q) => q.canValidate);
    }
    return queueItems;
  }, [queueItems, filterScope, activeRole]);

  const myCount = queueItems.filter((q) => q.canValidate).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Antrian Validasi Individual
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Sesuai catatan standar logbook: persetujuan <strong>tidak dapat dirapel</strong> dan wajib diverifikasi satu per satu oleh saksi langsung.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          {activeRole.allowedValidations.length > 0 && (
            <button
              type="button"
              onClick={() => setFilterScope('mine')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filterScope === 'mine'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Wewenang {activeRole.shortLabel} ({myCount})
            </button>
          )}
          <button
            type="button"
            onClick={() => setFilterScope('all')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              filterScope === 'all' || activeRole.allowedValidations.length === 0
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Semua Antrian ({queueItems.length})
          </button>
        </div>
      </div>

      {/* Policy strip */}
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
        <span>
          Peran aktif: <strong className="text-slate-900">{activeRole.label}</strong> (Paraf:{' '}
          <span className="font-mono font-semibold text-slate-900">{activeRole.initials}</span>) —{' '}
          {activeRole.description}
        </span>
      </div>

      {displayed.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-900">Tidak ada antrian menunggu</p>
          <p className="mt-1 text-xs text-slate-500">
            Seluruh pengajuan tindakan pada kategori ini telah divalidasi.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {displayed.map((q) => {
            const key = `${q.nurseId}-${q.item.id}-${q.category}-${q.slotIndex}`;
            const isRejecting = rejectingKey === key;

            return (
              <div
                key={key}
                className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-900">{q.nurseName}</span>
                      <span>·</span>
                      <span className="font-mono tabular-nums">NIK {q.nurseNik}</span>
                      <span>·</span>
                      <span>PK {q.pkLevel}</span>
                      <span>·</span>
                      <span
                        className={`font-semibold ${
                          q.category === 'peer'
                            ? 'text-amber-700'
                            : q.category === 'mandiri'
                            ? 'text-[#146637]'
                            : 'text-slate-700'
                        }`}
                      >
                        {categoryLabel(q.category)} (Slot {q.slotIndex + 1})
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold text-slate-900">
                      Unit {q.unit.no}: {q.item.uraian}
                    </h3>

                    <p className="text-xs text-slate-500">
                      Tanggal tindakan:{' '}
                      <span className="font-mono font-medium tabular-nums text-slate-800">
                        {q.slot.tanggal}
                      </span>{' '}
                      · Tindakan: {q.item.tindakan}
                      {q.slot.note ? ` · Catatan: "${q.slot.note}"` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {q.canValidate ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setRejectingKey(isRejecting ? null : key);
                            setRejectText('');
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 whitespace-nowrap"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Revisi
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onValidate(
                              q.nurseId,
                              q.item.id,
                              q.category,
                              q.slotIndex,
                              q.slot.tanggal,
                              q.slot.note ?? ''
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#146637] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#104226] whitespace-nowrap"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Sahkan ({activeRole.initials})
                        </button>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 whitespace-nowrap">
                        <Lock className="h-3.5 w-3.5" />
                        Wewenang{' '}
                        {q.category === 'peer' ? 'PJ Shift' : 'PP / Kaper'}
                      </span>
                    )}
                  </div>
                </div>

                {isRejecting && (
                  <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      value={rejectText}
                      onChange={(e) => setRejectText(e.target.value)}
                      placeholder="Tuliskan alasan pengembalian / langkah yang perlu diulang..."
                      className="flex-1 rounded-lg border border-red-300 px-3 py-1.5 text-xs text-slate-900 focus:border-red-500 focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setRejectingKey(null)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        disabled={!rejectText.trim()}
                        onClick={() => {
                          onReject(
                            q.nurseId,
                            q.item.id,
                            q.category,
                            q.slotIndex,
                            rejectText.trim()
                          );
                          setRejectingKey(null);
                          setRejectText('');
                        }}
                        className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
                      >
                        Kirim Revisi
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
