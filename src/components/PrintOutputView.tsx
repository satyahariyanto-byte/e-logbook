import React, { useMemo, useState } from 'react';
import { FileSpreadsheet, Printer } from 'lucide-react';
import {
  CompetencyItem,
  CompetencyUnit,
  NurseProfile,
  PKLevel,
  RoleDefinition,
} from '../types/logbook';
import { ASKEP_INTRO_TEXT, LOGBOOK_FOOTNOTES, PK_LEVELS } from '../data/masterCompetencies';
import { computeNurseStats, getActiveItemsForNurse } from '../utils/logbookStats';
import { downloadLogbookCsv } from '../utils/csvExport';
import { HospitalLogo } from './HospitalLogo';

interface PrintOutputViewProps {
  activeRole: RoleDefinition;
  selectedNurse: NurseProfile;
  units: CompetencyUnit[];
  items: CompetencyItem[];
  onChangeNurseLevel: (nurseId: string, level: PKLevel) => void;
}

export const PrintOutputView: React.FC<PrintOutputViewProps> = ({
  activeRole,
  selectedNurse,
  units,
  items,
  onChangeNurseLevel,
}) => {
  const [includeMatrix, setIncludeMatrix] = useState(true);

  const unitMap = useMemo(() => new Map(units.map((u) => [u.id, u])), [units]);
  const activeItems = useMemo(
    () => getActiveItemsForNurse(items, selectedNurse),
    [items, selectedNurse]
  );

  const stats = useMemo(
    () => computeNurseStats(selectedNurse, items, activeRole),
    [selectedNurse, items, activeRole]
  );

  // Precompute unit row counts for clean PDF-style rowSpan merging
  const rowsWithMeta = useMemo(() => {
    const countsByUnit = new Map<string, number>();
    const activeUnitOrder: string[] = [];

    activeItems.forEach((item) => {
      if (!countsByUnit.has(item.unitId)) {
        activeUnitOrder.push(item.unitId);
      }
      countsByUnit.set(item.unitId, (countsByUnit.get(item.unitId) ?? 0) + 1);
    });

    const unitDisplayNoMap = new Map<string, number>();
    activeUnitOrder.forEach((uid, idx) => unitDisplayNoMap.set(uid, idx + 1));

    const seenUnit = new Set<string>();
    const seenSubHeader = new Set<string>();
    let prevTKey = '';

    return activeItems.map((item, idx) => {
      const unit = unitMap.get(item.unitId);
      const isFirstInUnit = !seenUnit.has(item.unitId);
      seenUnit.add(item.unitId);

      // Show subGroup header line once when entering a new subGroup inside the unit
      const subKey = item.subGroup ? `${item.unitId}|${item.subGroup}` : '';
      const showSubHeader = Boolean(subKey && !seenSubHeader.has(subKey));
      if (subKey) seenSubHeader.add(subKey);

      const showAskepIntro =
        showSubHeader && item.subGroup === 'A. KATEGORI KEGAWATDARURATAN';

      const tKey = `${item.unitId}|${item.subGroup ?? ''}|${item.tindakan}`;
      const showTindakan = tKey !== prevTKey;
      prevTKey = tKey;

      // Compute exact contiguous tindakan span for visual polish
      let tindakanSpan = 1;
      if (showTindakan) {
        for (let j = idx + 1; j < activeItems.length; j++) {
          const next = activeItems[j];
          const nextKey = `${next.unitId}|${next.subGroup ?? ''}|${next.tindakan}`;
          if (nextKey === tKey) tindakanSpan++;
          else break;
        }
      }

      // Compute exact unit span INCLUDING subheader rows and ASKEP intro row inside that unit
      let unitRowSpan = countsByUnit.get(item.unitId) ?? 1;
      if (isFirstInUnit) {
        const subSet = new Set<string>();
        activeItems
          .filter((i) => i.unitId === item.unitId && i.subGroup)
          .forEach((i) => subSet.add(i.subGroup!));
        unitRowSpan += subSet.size;
        if (subSet.has('A. KATEGORI KEGAWATDARURATAN')) {
          unitRowSpan += 1;
        }
      }

      return {
        item,
        unit,
        unitDisplayNo: unitDisplayNoMap.get(item.unitId) ?? unit?.no ?? 1,
        displayNo: idx + 1,
        isFirstInUnit,
        unitRowSpan,
        showSubHeader,
        showAskepIntro,
        showTindakan,
        tindakanSpan,
      };
    });
  }, [activeItems, unitMap]);

  return (
    <div className="space-y-4">
      {/* Screen-only toolbar */}
      <div className="no-print flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            Pratinjau Output & Ekspor Laporan PDF
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Tata letak menyerupai lampiran <strong>LOGBOOK_2023.xlsx</strong>. Gunakan tombol{' '}
            <strong>Cetak / Simpan PDF</strong> lalu pilih tujuan <em>Save as PDF</em> pada dialog browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedNurse.pkLevel}
            onChange={(e) => onChangeNurseLevel(selectedNurse.id, e.target.value as PKLevel)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800"
          >
            {PK_LEVELS.map((lv) => (
              <option key={lv} value={lv}>
                PK {lv} Gadar
              </option>
            ))}
          </select>

          <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={includeMatrix}
              onChange={(e) => setIncludeMatrix(e.target.checked)}
              className="rounded border-slate-300 text-[#146637] focus:ring-[#1b8146]"
            />
            Lampiran Matriks PK
          </label>

          <button
            type="button"
            onClick={() => downloadLogbookCsv(selectedNurse, units, items)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <FileSpreadsheet className="h-4 w-4 text-[#146637]" />
            Ekspor CSV
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#146637] px-4 py-2 text-xs font-medium text-white hover:bg-[#104226] whitespace-nowrap"
          >
            <Printer className="h-4 w-4" />
            Cetak / Simpan PDF
          </button>
        </div>
      </div>

      {/* PRINTABLE DOCUMENT SHEET */}
      <div className="print-only-full pdf-sheet mx-auto max-w-[1040px] overflow-x-auto rounded-lg border border-slate-300 bg-white p-6 shadow-sm">
        {/* Page 1 Header (mirrors PDF page 1) */}
        <div className="flex flex-col items-center text-center mb-3">
          <HospitalLogo size={58} />
          <h2 className="mt-1.5 text-[12px] font-bold tracking-wide text-black uppercase">
            LOGBOOK KEPERAWATAN
          </h2>
          <h3 className="text-[11px] font-bold tracking-wide text-black uppercase">
            PERAWAT KLINIK {selectedNurse.pkLevel.toLowerCase()} GADAR
          </h3>
        </div>

        {/* Identity Metadata Block */}
        <div className="mb-2 flex items-end justify-between text-[10px] font-semibold text-black">
          <table className="border-collapse">
            <tbody>
              <tr>
                <td className="pr-6 py-0.5">NAMA</td>
                <td className="pr-2 py-0.5">:</td>
                <td className="py-0.5 font-bold">{selectedNurse.nama}</td>
              </tr>
              <tr>
                <td className="pr-6 py-0.5">NIK</td>
                <td className="pr-2 py-0.5">:</td>
                <td className="py-0.5 font-mono tabular-nums">{selectedNurse.nik}</td>
              </tr>
            </tbody>
          </table>
          <div className="text-right text-[9px] font-normal text-slate-700">
            <div>Unit: <strong>{selectedNurse.unit}</strong></div>
            <div>
              Capaian Mandiri:{' '}
              <strong className="font-mono tabular-nums">{stats.overallPct.toFixed(1)}%</strong>{' '}
              ({stats.mandiriValidated}/{stats.totalActive} standar)
            </div>
          </div>
        </div>

        {/* Exact PDF Table */}
        <table className="pdf-table">
          <thead>
            <tr>
              <th rowSpan={2} style={{ width: '62px' }}>
                KODE UNIT KOMPETENSI
              </th>
              <th rowSpan={2} style={{ width: '20px' }}>
                NO
              </th>
              <th rowSpan={2} style={{ width: '92px' }}>
                UNIT KOMPETENSI
              </th>
              <th rowSpan={2} style={{ width: '50px' }}>
                TINDAKAN
              </th>
              <th rowSpan={2} style={{ width: '20px' }}>
                NO
              </th>
              <th rowSpan={2}>URAIAN KOMPETENSI</th>
              <th colSpan={6}>Supervisi</th>
              <th colSpan={6}>Peer</th>
              <th colSpan={6}>Mandiri</th>
            </tr>
            <tr>
              {(['sup', 'peer', 'man'] as const).map((k) =>
                [0, 1, 2].map((i) => (
                  <React.Fragment key={`${k}-${i}`}>
                    <th style={{ width: '27px', fontWeight: 600 }}>Tgl</th>
                    <th style={{ width: '18px', fontWeight: 600 }}>Prf</th>
                  </React.Fragment>
                ))
              )}
            </tr>
          </thead>
          <tbody>
            {rowsWithMeta.map(
              ({
                item,
                unit,
                unitDisplayNo,
                displayNo,
                isFirstInUnit,
                unitRowSpan,
                showSubHeader,
                showAskepIntro,
                showTindakan,
                tindakanSpan,
              }) => {
                const rec = selectedNurse.entries[item.id];
                const renderCells = (cat: 'supervisi' | 'peer' | 'mandiri') =>
                  [0, 1, 2].map((idx) => {
                    const slot = rec?.[cat]?.[idx];
                    const isValid = slot?.status === 'validated';
                    return (
                      <React.Fragment key={`${item.id}-${cat}-${idx}`}>
                        <td className="text-center font-mono text-[6.8px] tabular-nums">
                          {isValid ? slot.tanggal : ''}
                        </td>
                        <td className="text-center font-mono text-[6.8px] font-bold">
                          {isValid ? slot.paraf : ''}
                        </td>
                      </React.Fragment>
                    );
                  });

                return (
                  <React.Fragment key={item.id}>
                    {showAskepIntro && (
                      <tr>
                        {isFirstInUnit && (
                          <>
                            <td rowSpan={unitRowSpan} className="text-center text-[7px] bg-white">
                              {unit?.kodeUnit}
                            </td>
                            <td rowSpan={unitRowSpan} className="text-center font-bold bg-white">
                              {unitDisplayNo}
                            </td>
                            <td rowSpan={unitRowSpan} className="text-left font-medium bg-white leading-tight">
                              {unit?.namaUnit}
                            </td>
                          </>
                        )}
                        <td colSpan={21} className="text-left px-1.5 text-[7.5px] font-medium bg-white">
                          {ASKEP_INTRO_TEXT}
                        </td>
                      </tr>
                    )}

                    {showSubHeader && (
                      <tr className="pdf-subheader-row">
                        {isFirstInUnit && !showAskepIntro && (
                          <>
                            <td rowSpan={unitRowSpan} className="text-center text-[7px] bg-white">
                              {unit?.kodeUnit}
                            </td>
                            <td rowSpan={unitRowSpan} className="text-center font-bold bg-white">
                              {unitDisplayNo}
                            </td>
                            <td rowSpan={unitRowSpan} className="text-left font-medium bg-white leading-tight">
                              {unit?.namaUnit}
                            </td>
                          </>
                        )}
                        <td colSpan={21} className="text-left px-1.5 font-bold">
                          {item.subGroup}
                        </td>
                      </tr>
                    )}

                    <tr>
                      {isFirstInUnit && !showSubHeader && !showAskepIntro && (
                        <>
                          <td rowSpan={unitRowSpan} className="text-center text-[7px]">
                            {unit?.kodeUnit}
                          </td>
                          <td rowSpan={unitRowSpan} className="text-center font-bold">
                            {unitDisplayNo}
                          </td>
                          <td rowSpan={unitRowSpan} className="text-left font-medium leading-tight">
                            {unit?.namaUnit}
                          </td>
                        </>
                      )}

                      {showTindakan && (
                        <td
                          rowSpan={tindakanSpan}
                          className="text-center font-bold text-[7px]"
                        >
                          {item.tindakan}
                        </td>
                      )}

                      <td className="text-center font-mono text-[7.5px] tabular-nums">
                        {displayNo}
                      </td>
                      <td className="text-left leading-tight">{item.uraian}</td>
                      {renderCells('supervisi')}
                      {renderCells('peer')}
                      {renderCells('mandiri')}
                    </tr>
                  </React.Fragment>
                );
              }
            )}
          </tbody>
        </table>

        {/* Official Footnote Box (verbatim from PDF pages 3, 6, 9, 12, 15, 18) */}
        <div className="pdf-note-box mt-2 border border-slate-800 px-2.5 py-2 text-[8px] leading-snug text-black">
          <p className="font-bold mb-0.5">Note :</p>
          <ol className="list-decimal pl-4 space-y-0.5">
            {LOGBOOK_FOOTNOTES.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ol>
        </div>

        {/* Approval Signature Block */}
        <div className="mt-5 grid grid-cols-3 gap-4 text-center text-[9px] text-black">
          <div>
            <p>Perawat Pelaksana</p>
            <div className="h-12 flex items-end justify-center font-mono text-[8px] text-slate-600">
              ( {selectedNurse.nama} )
            </div>
            <p className="font-mono text-[8px] border-t border-slate-500 pt-0.5 mx-6">
              NIK: {selectedNurse.nik}
            </p>
          </div>
          <div>
            <p>Perawat Pendidik (PP)</p>
            <div className="h-12 flex items-end justify-center font-mono text-[8px] font-bold text-[#146637]">
              {selectedNurse.finalApproval?.approved && selectedNurse.finalApproval.approvedRole === 'pp'
                ? `DISETUJUI · ${selectedNurse.finalApproval.approvedAt}`
                : ' '}
            </div>
            <p className="font-bold border-t border-slate-500 pt-0.5 mx-6">
              Ns. Siti Rahmawati
            </p>
          </div>
          <div>
            <p>Kepala Perawatan (Kaper)</p>
            <div className="h-12 flex items-end justify-center font-mono text-[8px] font-bold text-[#146637]">
              {selectedNurse.finalApproval?.approved && selectedNurse.finalApproval.approvedRole === 'kaper'
                ? `DISETUJUI · ${selectedNurse.finalApproval.approvedAt}`
                : ' '}
            </div>
            <p className="font-bold border-t border-slate-500 pt-0.5 mx-6">
              Ns. Budi Santoso
            </p>
          </div>
        </div>

        {/* APPENDIX 1: Matriks Standar Kompetensi (mirrors PDF pages 19-23) */}
        {includeMatrix && (
          <div className="print-page-break mt-8 pt-6 border-t border-dashed border-slate-300">
            <div className="flex flex-col items-center text-center mb-3">
              <HospitalLogo size={50} />
              <h2 className="mt-1 text-[11px] font-bold uppercase text-black">
                STANDAR KOMPETENSI PERAWAT KLINIS KUALIFIKASI GAWAT DARURAT
              </h2>
            </div>

            <table className="pdf-table">
              <thead>
                <tr>
                  <th rowSpan={2} style={{ width: '24px' }}>NO</th>
                  <th rowSpan={2} style={{ width: '110px' }}>UNIT KOMPETENSI</th>
                  <th rowSpan={2} style={{ width: '54px' }}>TINDAKAN</th>
                  <th rowSpan={2} style={{ width: '24px' }}>NO</th>
                  <th rowSpan={2}>URAIAN KOMPETENSI</th>
                  <th colSpan={2}>PERAWAT KLINIS I</th>
                  <th colSpan={2}>PERAWAT KLINIS II</th>
                  <th colSpan={2}>PERAWAT KLINIS III</th>
                </tr>
                <tr>
                  {PK_LEVELS.map((lv) => (
                    <th key={lv} style={{ width: '28px' }}>{lv}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const unit = unitMap.get(item.unitId);
                  return (
                    <tr key={`mx-${item.id}`}>
                      <td className="text-center font-mono tabular-nums">{unit?.no}</td>
                      <td className="text-left leading-tight">{unit?.namaUnit}</td>
                      <td className="text-center font-bold">{item.tindakan}</td>
                      <td className="text-center font-mono tabular-nums">{item.no}</td>
                      <td className="text-left leading-tight">{item.uraian}</td>
                      {PK_LEVELS.map((lv) => {
                        const ok = item.pkLevels[lv];
                        return (
                          <td
                            key={lv}
                            className={`text-center font-bold ${ok ? '' : 'pdf-inactive-cell'}`}
                          >
                            {ok ? '√' : ''}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
