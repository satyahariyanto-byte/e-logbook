import {
  CompetencyItem,
  CompetencyRecord,
  CompetencyUnit,
  NurseProfile,
  Role,
  RoleDefinition,
  ValidationCategory,
  ValidationSlot,
} from '../types/logbook';

export interface LogbookStats {
  totalActive: number;
  supervisiValidated: number;
  peerValidated: number;
  mandiriValidated: number;
  fullyCompleted: number; // At least 1 validated in supervisi, peer, AND mandiri
  anyValidated: number; // At least 1 validated in any category
  pendingTotal: number;
  pendingForRole: number;
  rejectedTotal: number;
  mandiriPct: number;
  overallPct: number; // Weighted attainment (or % of mandatory standards with Mandiri validated, per clinical practice)
  isEligibleForApproval: boolean; // >= 90%
}

export interface UnitProgress {
  unitId: string;
  unitNo: number;
  namaUnit: string;
  shortName: string;
  total: number;
  supervisi: number;
  peer: number;
  mandiri: number;
  remaining: number;
  pct: number;
}

export interface QueueItem {
  nurseId: string;
  nurseName: string;
  nurseNik: string;
  pkLevel: string;
  item: CompetencyItem;
  unit: CompetencyUnit;
  category: ValidationCategory;
  slotIndex: 0 | 1 | 2;
  slot: ValidationSlot;
  canValidate: boolean;
}

export function getActiveItemsForNurse(
  items: CompetencyItem[],
  nurse: NurseProfile
): CompetencyItem[] {
  return items.filter((item) => item.pkLevels[nurse.pkLevel]);
}

export function hasValidatedSlot(slots: [ValidationSlot | null, ValidationSlot | null, ValidationSlot | null]): boolean {
  return slots.some((s) => s?.status === 'validated');
}

export function countStatusSlots(
  record: CompetencyRecord | undefined,
  category: ValidationCategory,
  status: 'pending' | 'validated' | 'rejected'
): number {
  if (!record) return 0;
  return record[category].filter((s) => s?.status === status).length;
}

export function computeNurseStats(
  nurse: NurseProfile,
  items: CompetencyItem[],
  roleDef: RoleDefinition
): LogbookStats {
  const activeItems = getActiveItemsForNurse(items, nurse);
  const totalActive = activeItems.length;

  let supervisiValidated = 0;
  let peerValidated = 0;
  let mandiriValidated = 0;
  let fullyCompleted = 0;
  let anyValidated = 0;
  let pendingTotal = 0;
  let pendingForRole = 0;
  let rejectedTotal = 0;

  activeItems.forEach((item) => {
    const rec = nurse.entries[item.id];
    if (!rec) return;

    const supOk = hasValidatedSlot(rec.supervisi);
    const peerOk = hasValidatedSlot(rec.peer);
    const manOk = hasValidatedSlot(rec.mandiri);

    if (supOk) supervisiValidated++;
    if (peerOk) peerValidated++;
    if (manOk) mandiriValidated++;
    if (supOk && peerOk && manOk) fullyCompleted++;
    if (supOk || peerOk || manOk) anyValidated++;

    (['supervisi', 'peer', 'mandiri'] as ValidationCategory[]).forEach((cat) => {
      const pCount = countStatusSlots(rec, cat, 'pending');
      const rCount = countStatusSlots(rec, cat, 'rejected');
      pendingTotal += pCount;
      rejectedTotal += rCount;
      if (roleDef.allowedValidations.includes(cat)) {
        pendingForRole += pCount;
      }
    });
  });

  const mandiriPct = totalActive > 0 ? Math.round((mandiriValidated / totalActive) * 1000) / 10 : 0;
  // Clinical attainment counts Mandiri completion as the primary standard (and falls back cleanly)
  const overallPct = mandiriPct;

  return {
    totalActive,
    supervisiValidated,
    peerValidated,
    mandiriValidated,
    fullyCompleted,
    anyValidated,
    pendingTotal,
    pendingForRole,
    rejectedTotal,
    mandiriPct,
    overallPct,
    isEligibleForApproval: overallPct >= 90,
  };
}

export function computeUnitProgress(
  nurse: NurseProfile,
  units: CompetencyUnit[],
  items: CompetencyItem[]
): UnitProgress[] {
  const activeItems = getActiveItemsForNurse(items, nurse);
  return units
    .map((unit) => {
      const unitItems = activeItems.filter((i) => i.unitId === unit.id);
      if (unitItems.length === 0) return null;

      let supervisi = 0;
      let peer = 0;
      let mandiri = 0;

      unitItems.forEach((item) => {
        const rec = nurse.entries[item.id];
        if (!rec) return;
        if (hasValidatedSlot(rec.supervisi)) supervisi++;
        if (hasValidatedSlot(rec.peer)) peer++;
        if (hasValidatedSlot(rec.mandiri)) mandiri++;
      });

      const shortName =
        unit.namaUnit.length > 22
          ? `U${unit.no}. ${unit.namaUnit.slice(0, 18)}…`
          : `U${unit.no}. ${unit.namaUnit}`;

      return {
        unitId: unit.id,
        unitNo: unit.no,
        namaUnit: unit.namaUnit,
        shortName,
        total: unitItems.length,
        supervisi,
        peer,
        mandiri,
        remaining: Math.max(0, unitItems.length - mandiri),
        pct: Math.round((mandiri / unitItems.length) * 100),
      };
    })
    .filter((u): u is UnitProgress => u !== null);
}

export function buildValidationQueue(
  nurses: NurseProfile[],
  units: CompetencyUnit[],
  items: CompetencyItem[],
  roleDef: RoleDefinition
): QueueItem[] {
  const unitMap = new Map(units.map((u) => [u.id, u]));
  const result: QueueItem[] = [];

  nurses.forEach((nurse) => {
    const activeItems = getActiveItemsForNurse(items, nurse);
    activeItems.forEach((item) => {
      const rec = nurse.entries[item.id];
      const unit = unitMap.get(item.unitId);
      if (!rec || !unit) return;

      (['supervisi', 'peer', 'mandiri'] as ValidationCategory[]).forEach((category) => {
        rec[category].forEach((slot, idx) => {
          if (slot && slot.status === 'pending') {
            result.push({
              nurseId: nurse.id,
              nurseName: nurse.nama,
              nurseNik: nurse.nik,
              pkLevel: nurse.pkLevel,
              item,
              unit,
              category,
              slotIndex: idx as 0 | 1 | 2,
              slot,
              canValidate: roleDef.allowedValidations.includes(category),
            });
          }
        });
      });
    });
  });

  return result;
}

export function formatShortDate(isoOrShort: string): string {
  if (!isoOrShort) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(isoOrShort)) {
    const [y, m, d] = isoOrShort.split('-');
    return `${d}/${m}/${y.slice(-2)}`;
  }
  return isoOrShort;
}

export function todayDisplayDate(): string {
  const now = new Date();
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const y = String(now.getFullYear()).slice(-2);
  return `${d}/${m}/${y}`;
}

export function categoryLabel(cat: ValidationCategory): string {
  if (cat === 'supervisi') return 'Supervisi';
  if (cat === 'peer') return 'Peer';
  return 'Mandiri';
}

export function categoryValidatorHint(cat: ValidationCategory): string {
  if (cat === 'peer') return 'Divalidasi oleh PJ Shift / teman sejawat yang menyaksikan langsung';
  if (cat === 'supervisi') return 'Divalidasi oleh PP / Kaper saat perawat belajar / observasi';
  return 'Divalidasi oleh PP / Kaper saat tindakan dilakukan mandiri tanpa bantuan';
}

export function roleBadgeLabel(role: Role): string {
  switch (role) {
    case 'perawat':
      return 'Perawat';
    case 'pj_shift':
      return 'PJ Shift';
    case 'kaper':
      return 'Kaper';
    case 'pp':
      return 'PP';
  }
}
