import { CompetencyRecord, NurseProfile, PKLevel, RoleDefinition } from '../types/logbook';
import { INITIAL_ITEMS } from './masterCompetencies';

export const ROLES: RoleDefinition[] = [
  {
    id: 'perawat',
    label: 'Perawat Pelaksana',
    shortLabel: 'Perawat',
    description: 'Mengajukan tindakan Supervisi, Peer, dan Mandiri serta mengekspor laporan PDF.',
    userName: 'Dyna Fatmawati, A.Md.Kep',
    userNik: '009150606',
    initials: 'DF',
    allowedValidations: [],
    canEditMaster: false,
    canApproveFinal: false,
  },
  {
    id: 'pj_shift',
    label: 'Penanggung Jawab Shift',
    shortLabel: 'PJ Shift',
    description: 'Memvalidasi kolom Peer (saksi langsung selama shift berlangsung).',
    userName: 'Ns. Rina Kartika',
    userNik: '008110214',
    initials: 'RK',
    allowedValidations: ['peer'],
    canEditMaster: false,
    canApproveFinal: false,
  },
  {
    id: 'kaper',
    label: 'Kepala Perawatan',
    shortLabel: 'Kaper',
    description: 'Memvalidasi kolom Supervisi & Mandiri serta menyetujui logbook ≥ 90%.',
    userName: 'Ns. Budi Santoso',
    userNik: '004090112',
    initials: 'BS',
    allowedValidations: ['supervisi', 'mandiri'],
    canEditMaster: false,
    canApproveFinal: true,
  },
  {
    id: 'pp',
    label: 'Perawat Pendidik',
    shortLabel: 'PP',
    description: 'Validasi Supervisi & Mandiri, persetujuan ≥ 90%, dan kelola Master Kompetensi.',
    userName: 'Ns. Siti Rahmawati',
    userNik: '003080055',
    initials: 'SR',
    allowedValidations: ['supervisi', 'mandiri'],
    canEditMaster: true,
    canApproveFinal: true,
  },
];

function validated(
  tanggal: string,
  paraf: string,
  validatorName: string,
  validatorRole: 'pj_shift' | 'kaper' | 'pp',
  note?: string
) {
  return {
    status: 'validated' as const,
    tanggal,
    paraf,
    validatorName,
    validatorRole,
    validatedAt: `${tanggal} 14:20`,
    note,
  };
}

function pending(tanggal: string, submittedBy: string, note?: string) {
  return {
    status: 'pending' as const,
    tanggal,
    paraf: '',
    submittedBy,
    submittedAt: `${tanggal} 09:45`,
    note,
  };
}

function makeRecord(partial: Partial<CompetencyRecord>): CompetencyRecord {
  return {
    supervisi: partial.supervisi ?? [null, null, null],
    peer: partial.peer ?? [null, null, null],
    mandiri: partial.mandiri ?? [null, null, null],
  };
}

function getIdsForLevel(level: PKLevel): string[] {
  return INITIAL_ITEMS.filter((item) => item.pkLevels[level]).map((item) => item.id);
}

// Dyna Fatmawati — PK 1A Gadar (231 standar aktif, sesuai halaman 1-3 PDF)
function buildDynaEntries(): Record<string, CompetencyRecord> {
  const entries: Record<string, CompetencyRecord> = {};
  const pk1aIds = getIdsForLevel('1A');

  // Seed first ~74% of PK 1A items as validated across all 3 columns
  const validatedCount = 172;
  pk1aIds.slice(0, validatedCount).forEach((id, i) => {
    const day = String(((i * 3) % 24) + 1).padStart(2, '0');
    const supVal =
      i % 2 === 0
        ? validated(`${day}/10/26`, 'SR', 'Ns. Siti Rahmawati', 'pp', 'Observasi langsung baik')
        : validated(`${day}/10/26`, 'BS', 'Ns. Budi Santoso', 'kaper', 'Sesuai SPO IGD');
    const peerVal = validated(
      `${String(((i * 3 + 2) % 25) + 1).padStart(2, '0')}/11/26`,
      'RK',
      'Ns. Rina Kartika',
      'pj_shift',
      'Disaksikan saat shift pagi'
    );
    const manVal =
      i % 3 === 0
        ? validated(`${String(((i * 2) % 17) + 1).padStart(2, '0')}/12/26`, 'SR', 'Ns. Siti Rahmawati', 'pp', 'Mandiri tanpa bantuan')
        : validated(`${String(((i * 2) % 17) + 1).padStart(2, '0')}/12/26`, 'BS', 'Ns. Budi Santoso', 'kaper', 'Tervalidasi mandiri');

    entries[id] = makeRecord({
      supervisi: [supVal, i % 5 === 0 ? validated('12/11/26', 'SR', 'Ns. Siti Rahmawati', 'pp') : null, null],
      peer: [peerVal, null, null],
      mandiri: [manVal, null, null],
    });
  });

  // Add realistic pending entries (visible to PJ Shift, Kaper, PP)
  entries['c246'] = makeRecord({
    supervisi: [validated('05/12/26', 'SR', 'Ns. Siti Rahmawati', 'pp'), null, null],
    peer: [pending('18/12/26', 'Dyna Fatmawati', 'Shift malam pengambilan darah vena'), null, null],
    mandiri: [null, null, null],
  });
  entries['c266'] = makeRecord({
    supervisi: [pending('19/12/26', 'Dyna Fatmawati', 'Pemberian injeksi IV bolus sesuai 5 benar'), null, null],
    peer: [null, null, null],
    mandiri: [null, null, null],
  });
  entries['c279'] = makeRecord({
    supervisi: [validated('08/12/26', 'BS', 'Ns. Budi Santoso', 'kaper'), null, null],
    peer: [validated('14/12/26', 'RK', 'Ns. Rina Kartika', 'pj_shift'), null, null],
    mandiri: [pending('19/12/26', 'Dyna Fatmawati', 'Transfusi PRC bed 4 dengan double check'), null, null],
  });
  entries['c282'] = makeRecord({
    supervisi: [validated('04/12/26', 'SR', 'Ns. Siti Rahmawati', 'pp'), null, null],
    peer: [pending('18/12/26', 'Dyna Fatmawati', 'Pemasangan neck collar pasien KLL'), null, null],
    mandiri: [null, null, null],
  });
  entries['c321'] = makeRecord({
    supervisi: [validated('01/12/26', 'SR', 'Ns. Siti Rahmawati', 'pp'), null, null],
    peer: [validated('12/12/26', 'RK', 'Ns. Rina Kartika', 'pj_shift'), null, null],
    mandiri: [pending('19/12/26', 'Dyna Fatmawati', 'Setting kecepatan infuse pump di observasi'), null, null],
  });

  // One revision example
  entries['c247'] = makeRecord({
    supervisi: [
      {
        status: 'rejected',
        tanggal: '15/12/26',
        paraf: 'SR',
        validatorName: 'Ns. Siti Rahmawati',
        validatorRole: 'pp',
        validatedAt: '15/12/26 16:10',
        note: 'Pengambilan sampel AGD arteri radialis',
        rejectionReason: 'Perlu pengulangan Allen test dan dokumentasi heparinisasi spuit.',
      },
      null,
      null,
    ],
    peer: [null, null, null],
    mandiri: [null, null, null],
  });

  return entries;
}

// Arif Pratama — PK 1B Gadar (266 standar aktif, >= 90% disetujui)
function buildArifEntries(): Record<string, CompetencyRecord> {
  const entries: Record<string, CompetencyRecord> = {};
  const pk1bIds = getIdsForLevel('1B');
  const validatedCount = 248; // ~93.2%

  pk1bIds.slice(0, validatedCount).forEach((id, i) => {
    const day = String(((i * 2) % 24) + 1).padStart(2, '0');
    entries[id] = makeRecord({
      supervisi: [validated(`${day}/09/26`, 'SR', 'Ns. Siti Rahmawati', 'pp'), null, null],
      peer: [validated(`${day}/10/26`, 'RK', 'Ns. Rina Kartika', 'pj_shift'), null, null],
      mandiri: [validated(`${day}/11/26`, 'BS', 'Ns. Budi Santoso', 'kaper'), null, null],
    });
  });

  return entries;
}

// Nadia Kusuma — PK 2B Gadar (321 standar aktif, termasuk Unit Melakukan Triage)
function buildNadiaEntries(): Record<string, CompetencyRecord> {
  const entries: Record<string, CompetencyRecord> = {};
  const pk2bIds = getIdsForLevel('2B');

  pk2bIds.slice(0, 145).forEach((id, i) => {
    entries[id] = makeRecord({
      supervisi: [validated(`${String((i % 20) + 1).padStart(2, '0')}/11/26`, 'SR', 'Ns. Siti Rahmawati', 'pp'), null, null],
      peer: i % 2 === 0 ? [validated('12/12/26', 'RK', 'Ns. Rina Kartika', 'pj_shift'), null, null] : [null, null, null],
      mandiri: i % 3 === 0 ? [validated('17/12/26', 'BS', 'Ns. Budi Santoso', 'kaper'), null, null] : [null, null, null],
    });
  });

  // Pending Triage validation for PK 2B
  entries['c98'] = makeRecord({
    supervisi: [validated('14/12/26', 'SR', 'Ns. Siti Rahmawati', 'pp'), null, null],
    peer: [pending('19/12/26', 'Nadia Kusuma', 'Triage primer pasien sesak napas akut'), null, null],
    mandiri: [null, null, null],
  });
  entries['c99'] = makeRecord({
    supervisi: [pending('19/12/26', 'Nadia Kusuma', 'Penilaian ABCD pasien nyeri dada tipikal'), null, null],
    peer: [null, null, null],
    mandiri: [null, null, null],
  });

  return entries;
}

// Rendra Wijaya — PK 3B Gadar (327 standar aktif, termasuk Penelitian Klinis Keperawatan lengkap)
function buildRendraEntries(): Record<string, CompetencyRecord> {
  const entries: Record<string, CompetencyRecord> = {};
  const pk3bIds = getIdsForLevel('3B');

  pk3bIds.slice(0, 298).forEach((id, i) => {
    const day = String((i % 22) + 1).padStart(2, '0');
    entries[id] = makeRecord({
      supervisi: [validated(`${day}/10/26`, 'SR', 'Ns. Siti Rahmawati', 'pp'), null, null],
      peer: [validated(`${day}/11/26`, 'RK', 'Ns. Rina Kartika', 'pj_shift'), null, null],
      mandiri: [validated(`${day}/12/26`, 'BS', 'Ns. Budi Santoso', 'kaper'), null, null],
    });
  });

  return entries;
}

export const INITIAL_NURSES: NurseProfile[] = [
  {
    id: 'n1',
    nama: 'Dyna Fatmawati',
    nik: '009150606',
    unit: 'IGD (Gawat Darurat)',
    pkLevel: '1A',
    shiftGroup: 'Shift Pagi / Tim A',
    entries: buildDynaEntries(),
    finalApproval: {
      approved: false,
    },
  },
  {
    id: 'n2',
    nama: 'Arif Pratama',
    nik: '008140312',
    unit: 'IGD (Gawat Darurat)',
    pkLevel: '1B',
    shiftGroup: 'Shift Sore / Tim B',
    entries: buildArifEntries(),
    finalApproval: {
      approved: true,
      approvedBy: 'Ns. Siti Rahmawati',
      approvedRole: 'pp',
      approvedAt: '16/12/26 15:10',
      percentageAtApproval: 93.2,
      note: 'Seluruh kompetensi wajib PK 1B (266 standar) telah disaksikan dan memenuhi target minimal 90%.',
    },
  },
  {
    id: 'n3',
    nama: 'Nadia Kusuma',
    nik: '010160884',
    unit: 'IGD (Gawat Darurat)',
    pkLevel: '2B',
    shiftGroup: 'Shift Malam / Tim C',
    entries: buildNadiaEntries(),
    finalApproval: {
      approved: false,
    },
  },
  {
    id: 'n4',
    nama: 'Rendra Wijaya',
    nik: '006120418',
    unit: 'IGD (Gawat Darurat)',
    pkLevel: '3B',
    shiftGroup: 'Shift Pagi / Tim A',
    entries: buildRendraEntries(),
    finalApproval: {
      approved: false,
    },
  },
];
