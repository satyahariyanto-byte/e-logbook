import { CompetencyItem, CompetencyUnit, NurseProfile } from '../types/logbook';
import { getActiveItemsForNurse } from './logbookStats';

function escapeCsv(value: string | number | undefined): string {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadLogbookCsv(
  nurse: NurseProfile,
  units: CompetencyUnit[],
  items: CompetencyItem[]
): void {
  const unitMap = new Map(units.map((u) => [u.id, u]));
  const activeItems = getActiveItemsForNurse(items, nurse);

  const headerRows = [
    ['LOGBOOK KEPERAWATAN', `PERAWAT KLINIK ${nurse.pkLevel} GADAR`],
    ['NAMA', nurse.nama],
    ['NIK', nurse.nik],
    [],
    [
      'KODE UNIT KOMPETENSI',
      'NO UNIT',
      'UNIT KOMPETENSI',
      'TINDAKAN',
      'SUB KATEGORI',
      'NO',
      'URAIAN KOMPETENSI',
      'Supervisi 1 Tgl', 'Supervisi 1 Prf',
      'Supervisi 2 Tgl', 'Supervisi 2 Prf',
      'Supervisi 3 Tgl', 'Supervisi 3 Prf',
      'Peer 1 Tgl', 'Peer 1 Prf',
      'Peer 2 Tgl', 'Peer 2 Prf',
      'Peer 3 Tgl', 'Peer 3 Prf',
      'Mandiri 1 Tgl', 'Mandiri 1 Prf',
      'Mandiri 2 Tgl', 'Mandiri 2 Prf',
      'Mandiri 3 Tgl', 'Mandiri 3 Prf',
    ],
  ];

  const dataRows = activeItems.map((item, idx) => {
    const unit = unitMap.get(item.unitId);
    const rec = nurse.entries[item.id];
    const slotVals = (cat: 'supervisi' | 'peer' | 'mandiri') => {
      const slots = rec?.[cat] ?? [null, null, null];
      return slots.flatMap((s) =>
        s?.status === 'validated'
          ? [s.tanggal, s.paraf]
          : s?.status === 'pending'
          ? [s.tanggal, '(Menunggu)']
          : ['', '']
      );
    };

    return [
      unit?.kodeUnit ?? '',
      unit?.no ?? '',
      unit?.namaUnit ?? '',
      item.tindakan,
      item.subGroup ?? '',
      idx + 1,
      item.uraian,
      ...slotVals('supervisi'),
      ...slotVals('peer'),
      ...slotVals('mandiri'),
    ];
  });

  const csvContent = [...headerRows, ...dataRows]
    .map((row) => row.map(escapeCsv).join(','))
    .join('\r\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Logbook_PK_${nurse.pkLevel}_${nurse.nama.replace(/\s+/g, '_')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
