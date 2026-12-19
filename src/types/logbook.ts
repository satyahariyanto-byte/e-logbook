export type Role = 'perawat' | 'pj_shift' | 'kaper' | 'pp';

export type PKLevel = '1A' | '1B' | '2A' | '2B' | '3A' | '3B';

export type TindakanType = 'MANDIRI' | 'DELEGASI' | 'MANDAT';

export type ValidationCategory = 'supervisi' | 'peer' | 'mandiri';

export type SlotIndex = 0 | 1 | 2;

export type ValidationStatus = 'pending' | 'validated' | 'rejected';

export interface RoleDefinition {
  id: Role;
  label: string;
  shortLabel: string;
  description: string;
  userName: string;
  userNik: string;
  initials: string;
  allowedValidations: ValidationCategory[];
  canEditMaster: boolean;
  canApproveFinal: boolean;
}

export interface CompetencyUnit {
  id: string;
  no: number;
  kodeUnit: string;
  namaUnit: string;
}

export interface CompetencyItem {
  id: string;
  unitId: string;
  no: number;
  tindakan: TindakanType;
  subGroup?: string; // e.g., "A. KATEGORI KEGAWATDARURATAN", "Airway :"
  uraian: string;
  pkLevels: Record<PKLevel, boolean>;
}

export interface ValidationSlot {
  status: ValidationStatus;
  tanggal: string; // Display DD/MM/YY or ISO YYYY-MM-DD
  paraf: string; // Validator initials
  validatorName?: string;
  validatorRole?: Role;
  submittedBy?: string;
  submittedAt?: string;
  validatedAt?: string;
  note?: string;
  rejectionReason?: string;
}

export type CompetencyRecord = {
  supervisi: [ValidationSlot | null, ValidationSlot | null, ValidationSlot | null];
  peer: [ValidationSlot | null, ValidationSlot | null, ValidationSlot | null];
  mandiri: [ValidationSlot | null, ValidationSlot | null, ValidationSlot | null];
};

export interface FinalApproval {
  approved: boolean;
  approvedBy?: string;
  approvedRole?: Role;
  approvedAt?: string;
  percentageAtApproval?: number;
  note?: string;
}

export interface NurseProfile {
  id: string;
  nama: string;
  nik: string;
  unit: string;
  pkLevel: PKLevel;
  shiftGroup: string;
  entries: Record<string, CompetencyRecord>; // keyed by competencyItem.id
  finalApproval?: FinalApproval;
}

export interface DiklatStandard {
  id: string;
  unitPelayanan: 'IGD' | 'PONEK';
  levelPerawat: string;
  jenisDiklat: string;
}

export interface MasterDataState {
  units: CompetencyUnit[];
  items: CompetencyItem[];
  diklat: DiklatStandard[];
}

export type AppView = 'dashboard' | 'logbook' | 'queue' | 'master' | 'output';
