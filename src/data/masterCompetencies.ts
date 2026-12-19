import { CompetencyItem, CompetencyUnit, DiklatStandard, MasterDataState, PKLevel } from '../types/logbook';

const ALL: Record<PKLevel, boolean> = {
  '1A': true, '1B': true, '2A': true, '2B': true, '3A': true, '3B': true,
};
const FROM_1B: Record<PKLevel, boolean> = {
  '1A': false, '1B': true, '2A': true, '2B': true, '3A': true, '3B': true,
};
const FROM_2A: Record<PKLevel, boolean> = {
  '1A': false, '1B': false, '2A': true, '2B': true, '3A': true, '3B': true,
};
const FROM_2B: Record<PKLevel, boolean> = {
  '1A': false, '1B': false, '2A': false, '2B': true, '3A': true, '3B': true,
};
const FROM_3A: Record<PKLevel, boolean> = {
  '1A': false, '1B': false, '2A': false, '2B': false, '3A': true, '3B': true,
};
const ONLY_3B: Record<PKLevel, boolean> = {
  '1A': false, '1B': false, '2A': false, '2B': false, '3A': false, '3B': true,
};
const NONE: Record<PKLevel, boolean> = {
  '1A': false, '1B': false, '2A': false, '2B': false, '3A': false, '3B': false,
};

export const INITIAL_UNITS: CompetencyUnit[] = [
  { id: 'u1', no: 1, kodeUnit: 'KES.VK01.001.01', namaUnit: 'Prinsip etika keperawatan' },
  { id: 'u2', no: 2, kodeUnit: 'KES.VK01.002.01', namaUnit: 'Asuhan Keperawatan' },
  { id: 'u3', no: 3, kodeUnit: 'KES.VK01.003.01', namaUnit: 'Melakukan Triage' },
  { id: 'u4', no: 4, kodeUnit: 'KES.VK01.004.01', namaUnit: 'Deteksi kegawatdaruratan di ruang perawatan dan lingkungan RS' },
  { id: 'u5', no: 5, kodeUnit: 'KES.VK01.005.01', namaUnit: 'Transfer pasien' },
  { id: 'u6', no: 6, kodeUnit: 'KES.VK01.006.01', namaUnit: 'Melakukan primary survey' },
  { id: 'u7', no: 7, kodeUnit: 'KES.VK01.007.01', namaUnit: 'Melakukan Komunikasi Interpersonal dalam Asuhan Keperawatan' },
  { id: 'u8', no: 8, kodeUnit: 'KES.VK01.008.01', namaUnit: 'Memfasilitasi kebutuhan oksigen dan Respirasi' },
  { id: 'u9', no: 9, kodeUnit: 'KES.VK01.009.01', namaUnit: 'Mewujudkan dan memelihara lingkungan keperawatan yang aman melalui jaminan kualitas dan manajemen resiko (patient safety)' },
  { id: 'u10', no: 10, kodeUnit: 'KES.VK01.010.01', namaUnit: 'Mempertahankan Neurosensori pasien' },
  { id: 'u11', no: 11, kodeUnit: 'KES.VK01.011.01', namaUnit: 'Mempertahankan Sirkulasi, cairan dan elektrolit' },
  { id: 'u12', no: 12, kodeUnit: 'KES.VK01.012.01', namaUnit: 'Memfasilitasi kebutuhan Nutrisi' },
  { id: 'u13', no: 13, kodeUnit: 'KES.VK01.013.01', namaUnit: 'Mengukur Tanda-tanda Vital' },
  { id: 'u14', no: 14, kodeUnit: 'KES.VK01.014.01', namaUnit: 'Menganalisis, menginterpretasikan dan mendokumentasikan data secara akurat' },
  { id: 'u15', no: 15, kodeUnit: 'KES.VK01.015.01', namaUnit: 'Melakukan perawatan luka' },
  { id: 'u16', no: 16, kodeUnit: 'KES.VK01.016.01', namaUnit: 'Memberikan obat dengan aman dan benar' },
  { id: 'u17', no: 17, kodeUnit: 'KES.VK01.017.01', namaUnit: 'Mengelola pemberian darah dengan aman' },
  { id: 'u18', no: 18, kodeUnit: 'KES.VK01.018.01', namaUnit: 'Stabilisasi dan transportasi' },
  { id: 'u19', no: 19, kodeUnit: 'KES.VK01.019.01', namaUnit: 'Melancarkan Eliminasi' },
  { id: 'u20', no: 20, kodeUnit: 'KES.VK01.020.01', namaUnit: 'Perawatan jenazah' },
  { id: 'u21', no: 21, kodeUnit: 'KES.VK01.021.01', namaUnit: 'Menerapkan prinsip pengendalian dan pencegahan infeksi yang diperoleh dari RS' },
  { id: 'u22', no: 22, kodeUnit: 'KES.VK01.022.01', namaUnit: 'Melakukan tindakan-tindakan untuk mencegah cedera' },
  { id: 'u23', no: 23, kodeUnit: 'KES.VK01.023.01', namaUnit: 'Penggunaan Alat Kesehatan' },
];

/**
 * Seluruh 329 uraian kompetensi resmi dari LOGBOOK_2023_5b1f1776.pdf
 * (Halaman 22-27: STANDAR KOMPETENSI PERAWAT KLINIS KUALIFIKASI GAWAT DARURAT RS HERMINA TAHUN 2022)
 * dengan pemetaan aktif tepat untuk PK 1A, 1B, 2A, 2B, 3A, dan 3B.
 */
export const INITIAL_ITEMS: CompetencyItem[] = [
  // UNIT 1: Prinsip etika keperawatan (1-5)
  { id: 'c1', unitId: 'u1', no: 1, tindakan: 'MANDIRI', uraian: 'Greeting', pkLevels: ALL },
  { id: 'c2', unitId: 'u1', no: 2, tindakan: 'MANDIRI', uraian: 'Komunikasi terapeutik', pkLevels: ALL },
  { id: 'c3', unitId: 'u1', no: 3, tindakan: 'MANDIRI', uraian: 'Menjaga privacy pasien', pkLevels: ALL },
  { id: 'c4', unitId: 'u1', no: 4, tindakan: 'MANDIRI', uraian: 'Mengaplikasikan kode etik Keperawatan', pkLevels: ALL },
  { id: 'c5', unitId: 'u1', no: 5, tindakan: 'MANDIRI', uraian: 'Handling komplain yang berhubungan dengan etika Keperawatan dilakukan oleh perawat', pkLevels: FROM_2B },

  // UNIT 2: Asuhan Keperawatan (6-96)
  // A. KATEGORI KEGAWATDARURATAN
  { id: 'c6', unitId: 'u2', no: 6, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Gagal Nafas', pkLevels: ALL },
  { id: 'c7', unitId: 'u2', no: 7, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Cedera Kepala Berat (CKB)', pkLevels: ALL },
  { id: 'c8', unitId: 'u2', no: 8, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Kejang', pkLevels: ALL },
  { id: 'c9', unitId: 'u2', no: 9, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Syok', pkLevels: ALL },
  { id: 'c10', unitId: 'u2', no: 10, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Fraktur', pkLevels: ALL },
  { id: 'c11', unitId: 'u2', no: 11, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Luka Bakar', pkLevels: ALL },
  { id: 'c12', unitId: 'u2', no: 12, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Keracunan', pkLevels: ALL },
  { id: 'c13', unitId: 'u2', no: 13, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Tenggelam', pkLevels: ALL },
  { id: 'c14', unitId: 'u2', no: 14, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Tetanus', pkLevels: ALL },
  { id: 'c15', unitId: 'u2', no: 15, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada pasien dengan GEA/vomitus (dengan dehidrasi)', pkLevels: ALL },
  { id: 'c16', unitId: 'u2', no: 16, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Hipoglikemia', pkLevels: FROM_1B },
  { id: 'c17', unitId: 'u2', no: 17, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Hipokalemia', pkLevels: FROM_1B },
  { id: 'c18', unitId: 'u2', no: 18, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Stroke', pkLevels: FROM_1B },
  { id: 'c19', unitId: 'u2', no: 19, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Anemia', pkLevels: FROM_1B },
  { id: 'c20', unitId: 'u2', no: 20, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Asfiksia', pkLevels: FROM_1B },
  { id: 'c21', unitId: 'u2', no: 21, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada KAD/HONK', pkLevels: FROM_2A },
  { id: 'c22', unitId: 'u2', no: 22, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada ACS', pkLevels: FROM_2A },
  { id: 'c23', unitId: 'u2', no: 23, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Acut Abdomen', pkLevels: FROM_2A },
  { id: 'c24', unitId: 'u2', no: 24, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Tension pneumotorax', pkLevels: FROM_2A },
  { id: 'c25', unitId: 'u2', no: 25, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada open pneumotorax', pkLevels: FROM_2A },
  { id: 'c26', unitId: 'u2', no: 26, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada hematotorax', pkLevels: FROM_2A },
  { id: 'c27', unitId: 'u2', no: 27, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada flail chest', pkLevels: FROM_2A },
  { id: 'c28', unitId: 'u2', no: 28, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada tamponade jantung', pkLevels: FROM_2A },
  { id: 'c29', unitId: 'u2', no: 29, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Status asmatikus', pkLevels: FROM_2A },
  { id: 'c30', unitId: 'u2', no: 30, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Eklamsia', pkLevels: FROM_2A },
  { id: 'c31', unitId: 'u2', no: 31, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Perdarahan', pkLevels: FROM_2A },
  { id: 'c32', unitId: 'u2', no: 32, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada pasien Krisis Hypertensi', pkLevels: FROM_2B },
  { id: 'c33', unitId: 'u2', no: 33, tindakan: 'MANDIRI', subGroup: 'A. KATEGORI KEGAWATDARURATAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Covid', pkLevels: FROM_2A },

  // B. CARDIOVASKULER
  { id: 'c34', unitId: 'u2', no: 34, tindakan: 'MANDIRI', subGroup: 'B. CARDIOVASKULER', uraian: 'Asuhan Keperawatan kegawatdaruratan pada CHF', pkLevels: ALL },
  { id: 'c35', unitId: 'u2', no: 35, tindakan: 'MANDIRI', subGroup: 'B. CARDIOVASKULER', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Aritmia', pkLevels: ALL },
  { id: 'c36', unitId: 'u2', no: 36, tindakan: 'MANDIRI', subGroup: 'B. CARDIOVASKULER', uraian: 'Asuhan Keperawatan kegawatdaruratan pada UAP', pkLevels: FROM_1B },
  { id: 'c37', unitId: 'u2', no: 37, tindakan: 'MANDIRI', subGroup: 'B. CARDIOVASKULER', uraian: 'Asuhan Keperawatan kegawatdaruratan pada MCI', pkLevels: FROM_1B },
  { id: 'c38', unitId: 'u2', no: 38, tindakan: 'MANDIRI', subGroup: 'B. CARDIOVASKULER', uraian: 'Asuhan Keperawatan kegawatdaruratan pada STEMI/NSTEMI', pkLevels: FROM_2B },

  // C. PERNAFASAN
  { id: 'c39', unitId: 'u2', no: 39, tindakan: 'MANDIRI', subGroup: 'C. PERNAFASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Bronchopneumonia', pkLevels: ALL },
  { id: 'c40', unitId: 'u2', no: 40, tindakan: 'MANDIRI', subGroup: 'C. PERNAFASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Pleura efusion', pkLevels: ALL },
  { id: 'c41', unitId: 'u2', no: 41, tindakan: 'MANDIRI', subGroup: 'C. PERNAFASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Bronchitis', pkLevels: ALL },
  { id: 'c42', unitId: 'u2', no: 42, tindakan: 'MANDIRI', subGroup: 'C. PERNAFASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Tb Paru', pkLevels: FROM_1B },
  { id: 'c43', unitId: 'u2', no: 43, tindakan: 'MANDIRI', subGroup: 'C. PERNAFASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada PPOK', pkLevels: FROM_1B },
  { id: 'c44', unitId: 'u2', no: 44, tindakan: 'MANDIRI', subGroup: 'C. PERNAFASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Atsma', pkLevels: FROM_1B },
  { id: 'c45', unitId: 'u2', no: 45, tindakan: 'MANDIRI', subGroup: 'C. PERNAFASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Pneumonia', pkLevels: FROM_1B },
  { id: 'c46', unitId: 'u2', no: 46, tindakan: 'MANDIRI', subGroup: 'C. PERNAFASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada ARDS/ALI', pkLevels: FROM_2B },

  // D. NEURO
  { id: 'c47', unitId: 'u2', no: 47, tindakan: 'MANDIRI', subGroup: 'D. NEURO', uraian: 'Asuhan keperawatan kegawatdaruratan pada Vertigo', pkLevels: ALL },
  { id: 'c48', unitId: 'u2', no: 48, tindakan: 'MANDIRI', subGroup: 'D. NEURO', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Cedera Kepala Ringan (CKR)', pkLevels: ALL },
  { id: 'c49', unitId: 'u2', no: 49, tindakan: 'MANDIRI', subGroup: 'D. NEURO', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Cedera Kepala Sedang (CKS)', pkLevels: ALL },
  { id: 'c50', unitId: 'u2', no: 50, tindakan: 'MANDIRI', subGroup: 'D. NEURO', uraian: 'Asuhan keperawatan kegawatdaruratan pada LBP', pkLevels: ALL },
  { id: 'c51', unitId: 'u2', no: 51, tindakan: 'MANDIRI', subGroup: 'D. NEURO', uraian: 'Asuhan keperawatan kegawatdaruratan pada Hidrocephalus', pkLevels: FROM_1B },
  { id: 'c52', unitId: 'u2', no: 52, tindakan: 'MANDIRI', subGroup: 'D. NEURO', uraian: 'Asuhan keperawatan kegawatdaruratan pada SOL', pkLevels: FROM_1B },
  { id: 'c53', unitId: 'u2', no: 53, tindakan: 'MANDIRI', subGroup: 'D. NEURO', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Trauma medula spinalis', pkLevels: FROM_2A },
  { id: 'c54', unitId: 'u2', no: 54, tindakan: 'MANDIRI', subGroup: 'D. NEURO', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Meningitis', pkLevels: FROM_2B },

  // E. URINARY
  { id: 'c55', unitId: 'u2', no: 55, tindakan: 'MANDIRI', subGroup: 'E. URINARY', uraian: 'Asuhan keperawatan kegawatdaruratan pada Retensi Urin', pkLevels: ALL },
  { id: 'c56', unitId: 'u2', no: 56, tindakan: 'MANDIRI', subGroup: 'E. URINARY', uraian: 'Asuhan keperawatan kegawatdaruratan pada CKD', pkLevels: ALL },
  { id: 'c57', unitId: 'u2', no: 57, tindakan: 'MANDIRI', subGroup: 'E. URINARY', uraian: 'Asuhan keperawatan kegawatdaruratan pada Hematuri', pkLevels: FROM_1B },
  { id: 'c58', unitId: 'u2', no: 58, tindakan: 'MANDIRI', subGroup: 'E. URINARY', uraian: 'Asuhan Keperawatan kegawatdaruratan pada AKI (Acut Kidney Injury)', pkLevels: FROM_2A },

  // F. KEGANASAN
  { id: 'c59', unitId: 'u2', no: 59, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawat daruratan pada CA mamae', pkLevels: ALL },
  { id: 'c60', unitId: 'u2', no: 60, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ca Colon', pkLevels: ALL },
  { id: 'c61', unitId: 'u2', no: 61, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ca Buli', pkLevels: ALL },
  { id: 'c62', unitId: 'u2', no: 62, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ca Paru', pkLevels: ALL },
  { id: 'c63', unitId: 'u2', no: 63, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ca Nasoparing', pkLevels: FROM_1B },
  { id: 'c64', unitId: 'u2', no: 64, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ca hepar', pkLevels: FROM_1B },
  { id: 'c65', unitId: 'u2', no: 65, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ca Gaster', pkLevels: FROM_2A },
  { id: 'c66', unitId: 'u2', no: 66, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ca Otak', pkLevels: FROM_2A },
  { id: 'c67', unitId: 'u2', no: 67, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Leukemia', pkLevels: FROM_2B },
  { id: 'c68', unitId: 'u2', no: 68, tindakan: 'MANDIRI', subGroup: 'F. KEGANASAN', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Thalasemia', pkLevels: FROM_2B },

  // G. BEDAH
  { id: 'c69', unitId: 'u2', no: 69, tindakan: 'MANDIRI', subGroup: 'G. BEDAH', uraian: 'Asuhan Keperawatan pada kegawatdaruratan Invaginasi', pkLevels: ALL },
  { id: 'c70', unitId: 'u2', no: 70, tindakan: 'MANDIRI', subGroup: 'G. BEDAH', uraian: 'Asuhan Keperawatan kegawatdaruratan pada apendicitis/apendik perforasi', pkLevels: ALL },
  { id: 'c71', unitId: 'u2', no: 71, tindakan: 'MANDIRI', subGroup: 'G. BEDAH', uraian: 'Asuhan Keperawatan kegawatdaruratan pada BPH', pkLevels: ALL },
  { id: 'c72', unitId: 'u2', no: 72, tindakan: 'MANDIRI', subGroup: 'G. BEDAH', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Urolithiasis', pkLevels: FROM_1B },
  { id: 'c73', unitId: 'u2', no: 73, tindakan: 'MANDIRI', subGroup: 'G. BEDAH', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Selulitis', pkLevels: FROM_1B },
  { id: 'c74', unitId: 'u2', no: 74, tindakan: 'MANDIRI', subGroup: 'G. BEDAH', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ulkus dan Ganggren DM', pkLevels: FROM_2A },
  { id: 'c75', unitId: 'u2', no: 75, tindakan: 'MANDIRI', subGroup: 'G. BEDAH', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Ileus paralitik/obstruktif', pkLevels: FROM_2B },
  { id: 'c76', unitId: 'u2', no: 76, tindakan: 'MANDIRI', subGroup: 'G. BEDAH', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Athresia Eosofagus', pkLevels: FROM_2B },

  // H. GASTROINTESTINAL
  { id: 'c77', unitId: 'u2', no: 77, tindakan: 'MANDIRI', subGroup: 'H. GASTROINTESTINAL', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Hepatoma', pkLevels: ALL },
  { id: 'c78', unitId: 'u2', no: 78, tindakan: 'MANDIRI', subGroup: 'H. GASTROINTESTINAL', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Cirosis Hepatitis', pkLevels: ALL },
  { id: 'c79', unitId: 'u2', no: 79, tindakan: 'MANDIRI', subGroup: 'H. GASTROINTESTINAL', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Gastritis', pkLevels: ALL },
  { id: 'c80', unitId: 'u2', no: 80, tindakan: 'MANDIRI', subGroup: 'H. GASTROINTESTINAL', uraian: 'Asuhan Keperawatan pada Cholesistitis/Cholelitiasis', pkLevels: ALL },
  { id: 'c81', unitId: 'u2', no: 81, tindakan: 'MANDIRI', subGroup: 'H. GASTROINTESTINAL', uraian: 'Asuhan Keperawatan kegawatdaruratan pada NEC', pkLevels: FROM_1B },
  { id: 'c82', unitId: 'u2', no: 82, tindakan: 'MANDIRI', subGroup: 'H. GASTROINTESTINAL', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Acut Abdomen', pkLevels: FROM_2A },
  { id: 'c83', unitId: 'u2', no: 83, tindakan: 'MANDIRI', subGroup: 'H. GASTROINTESTINAL', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Hematemesis melena', pkLevels: FROM_2A },

  // I. INFEKSI TROPIS
  { id: 'c84', unitId: 'u2', no: 84, tindakan: 'MANDIRI', subGroup: 'I. INFEKSI TROPIS', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Typhoid', pkLevels: ALL },
  { id: 'c85', unitId: 'u2', no: 85, tindakan: 'MANDIRI', subGroup: 'I. INFEKSI TROPIS', uraian: 'Asuhan Keperawatan kegawatdaruratan pada DHF', pkLevels: ALL },
  { id: 'c86', unitId: 'u2', no: 86, tindakan: 'MANDIRI', subGroup: 'I. INFEKSI TROPIS', uraian: 'Asuhan Keperawatan kegawatdaruratan pada infeksi Virus', pkLevels: ALL },
  { id: 'c87', unitId: 'u2', no: 87, tindakan: 'MANDIRI', subGroup: 'I. INFEKSI TROPIS', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Leptospirosis', pkLevels: FROM_1B },
  { id: 'c88', unitId: 'u2', no: 88, tindakan: 'MANDIRI', subGroup: 'I. INFEKSI TROPIS', uraian: 'Asuhan Keperawatan kegawatdaruratan pada Sepsis', pkLevels: FROM_2A },

  // PENELITIAN KLINIS KEPERAWATAN (PK 3A & 3B)
  { id: 'c89', unitId: 'u2', no: 89, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus kegawatan umum', pkLevels: FROM_3A },
  { id: 'c90', unitId: 'u2', no: 90, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus Gastrointestinal', pkLevels: FROM_3A },
  { id: 'c91', unitId: 'u2', no: 91, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus Bedah', pkLevels: FROM_3A },
  { id: 'c92', unitId: 'u2', no: 92, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus kegawatan neuro', pkLevels: ONLY_3B },
  { id: 'c93', unitId: 'u2', no: 93, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus kegawatan Urinary', pkLevels: ONLY_3B },
  { id: 'c94', unitId: 'u2', no: 94, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus kegawatan Infeksi Tropis', pkLevels: ONLY_3B },
  { id: 'c95', unitId: 'u2', no: 95, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus kegawatan Pernafasan', pkLevels: NONE },
  { id: 'c96', unitId: 'u2', no: 96, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus kegawatan Cardiovaskuler', pkLevels: NONE },
  { id: 'c97', unitId: 'u2', no: 97, tindakan: 'MANDIRI', subGroup: 'PENELITIAN KLINIS KEPERAWATAN', uraian: 'Askep kegawatdaruratan kasus kegawatan Keganasan', pkLevels: NONE },

  // UNIT 3: Melakukan Triage (98-101) — mulai PK 2B
  { id: 'c98', unitId: 'u3', no: 98, tindakan: 'MANDIRI', uraian: 'Penilaian kondisi pasien secara umum', pkLevels: FROM_2B },
  { id: 'c99', unitId: 'u3', no: 99, tindakan: 'MANDIRI', uraian: 'Penilaian kegawatan (Airway, Breathing, Circulation, disability)', pkLevels: FROM_2B },
  { id: 'c100', unitId: 'u3', no: 100, tindakan: 'MANDIRI', uraian: 'Penentuan prioritas berdasarkan tingkat Kritis', pkLevels: FROM_2B },
  { id: 'c101', unitId: 'u3', no: 101, tindakan: 'MANDIRI', uraian: 'Koordinasi dengan Tim Emergency', pkLevels: FROM_2B },

  // UNIT 4: Deteksi kegawatdaruratan di ruang perawatan dan lingkungan RS (102-113)
  { id: 'c102', unitId: 'u4', no: 102, tindakan: 'MANDIRI', uraian: 'Penyisiran kegawatan di ruang perawatan', pkLevels: FROM_1B },
  { id: 'c103', unitId: 'u4', no: 103, tindakan: 'MANDIRI', uraian: 'Tindakan pembebasan jalan nafas', pkLevels: FROM_1B },
  { id: 'c104', unitId: 'u4', no: 104, tindakan: 'MANDIRI', uraian: 'Pemberian oksigenasi', pkLevels: FROM_1B },
  { id: 'c105', unitId: 'u4', no: 105, tindakan: 'MANDIRI', uraian: 'Monitoring pemberian oksigen', pkLevels: FROM_1B },
  { id: 'c106', unitId: 'u4', no: 106, tindakan: 'MANDIRI', uraian: 'Pemasangan infus', pkLevels: FROM_1B },
  { id: 'c107', unitId: 'u4', no: 107, tindakan: 'MANDIRI', uraian: 'Pelaporan kegawatan', pkLevels: FROM_1B },
  { id: 'c108', unitId: 'u4', no: 108, tindakan: 'MANDIRI', uraian: 'Kolaborasi dengan dokter dalam kondisi kegawatdaruratan', pkLevels: FROM_1B },
  { id: 'c109', unitId: 'u4', no: 109, tindakan: 'MANDIRI', uraian: 'Pendampingan pasien transfer', pkLevels: FROM_1B },
  { id: 'c110', unitId: 'u4', no: 110, tindakan: 'MANDIRI', uraian: 'Persiapan alat emergency kit', pkLevels: FROM_1B },
  { id: 'c111', unitId: 'u4', no: 111, tindakan: 'MANDAT', uraian: 'Asisten tindakan dan menyiapkan alat resusitasi neonatus', pkLevels: FROM_1B },
  { id: 'c112', unitId: 'u4', no: 112, tindakan: 'MANDAT', uraian: 'Penanganan kegawat daruratan pada semua pasien', pkLevels: FROM_1B },
  { id: 'c113', unitId: 'u4', no: 113, tindakan: 'DELEGASI', uraian: 'RJP', pkLevels: ALL },

  // UNIT 5: Transfer pasien (114-119)
  { id: 'c114', unitId: 'u5', no: 114, tindakan: 'MANDIRI', uraian: 'Identifikasi pasien yang akan dilakukan transfer', pkLevels: ALL },
  { id: 'c115', unitId: 'u5', no: 115, tindakan: 'MANDIRI', uraian: 'Penilaian derajat transfer', pkLevels: ALL },
  { id: 'c116', unitId: 'u5', no: 116, tindakan: 'MANDIRI', uraian: 'Persiapan transfer (alat/pasien/dokumen)', pkLevels: ALL },
  { id: 'c117', unitId: 'u5', no: 117, tindakan: 'MANDIRI', uraian: 'Stabilisasi pasien perencanaan transfer', pkLevels: ALL },
  { id: 'c118', unitId: 'u5', no: 118, tindakan: 'MANDIRI', uraian: 'Transfer pasien internal dan eksternal', pkLevels: ALL },
  { id: 'c119', unitId: 'u5', no: 119, tindakan: 'MANDIRI', uraian: 'Monitoring kondisi pasien pada saat transfer', pkLevels: ALL },

  // UNIT 6: Melakukan primary survey (120-140)
  // Airway :
  { id: 'c120', unitId: 'u6', no: 120, tindakan: 'MANDIRI', subGroup: 'Airway :', uraian: 'Buka Jalan Nafas dengan cara head tilt chin lift, jaw thrust', pkLevels: ALL },
  { id: 'c121', unitId: 'u6', no: 121, tindakan: 'MANDIRI', subGroup: 'Airway :', uraian: 'Pemasangan OPA, NPA', pkLevels: ALL },
  { id: 'c122', unitId: 'u6', no: 122, tindakan: 'MANDIRI', subGroup: 'Airway :', uraian: 'Persiapan, Pantau dan periksa kesiapan Alat-alat resusitasi', pkLevels: ALL },
  { id: 'c123', unitId: 'u6', no: 123, tindakan: 'MANDAT', subGroup: 'Airway :', uraian: 'Asisten tindakan Intubasi', pkLevels: FROM_2A },
  { id: 'c124', unitId: 'u6', no: 124, tindakan: 'MANDAT', subGroup: 'Airway :', uraian: 'Sumbatan benda padat dijalan nafas dengan Magill forcep', pkLevels: FROM_2B },
  { id: 'c125', unitId: 'u6', no: 125, tindakan: 'MANDAT', subGroup: 'Airway :', uraian: 'Persiapan alat pemasangan needle kricotiroidektomi', pkLevels: FROM_2A },
  // Breathing :
  { id: 'c126', unitId: 'u6', no: 126, tindakan: 'MANDIRI', subGroup: 'Breathing :', uraian: 'Posisi Semi Fowler', pkLevels: ALL },
  { id: 'c127', unitId: 'u6', no: 127, tindakan: 'MANDIRI', subGroup: 'Breathing :', uraian: 'Posisi Fowler', pkLevels: ALL },
  { id: 'c128', unitId: 'u6', no: 128, tindakan: 'MANDIRI', subGroup: 'Breathing :', uraian: 'Posisi semi Ekstensi', pkLevels: ALL },
  { id: 'c129', unitId: 'u6', no: 129, tindakan: 'MANDIRI', subGroup: 'Breathing :', uraian: 'Monitor saturasi Oksigen', pkLevels: ALL },
  { id: 'c130', unitId: 'u6', no: 130, tindakan: 'DELEGASI', subGroup: 'Breathing :', uraian: 'Pemberian Oksigen dengan masker rebrithing dan no rebrithing', pkLevels: ALL },
  { id: 'c131', unitId: 'u6', no: 131, tindakan: 'DELEGASI', subGroup: 'Breathing :', uraian: 'Pemberian oksigen dengan nasal kanul', pkLevels: ALL },
  { id: 'c132', unitId: 'u6', no: 132, tindakan: 'MANDAT', subGroup: 'Breathing :', uraian: 'VTP dengan bag mask valve', pkLevels: ALL },
  { id: 'c133', unitId: 'u6', no: 133, tindakan: 'MANDAT', subGroup: 'Breathing :', uraian: 'Persiapan alat pemasangan needle torakhosintesis', pkLevels: FROM_2A },
  { id: 'c134', unitId: 'u6', no: 134, tindakan: 'MANDAT', subGroup: 'Breathing :', uraian: 'Pemasangan kassa 3 posisi', pkLevels: FROM_2A },
  // Circulation :
  { id: 'c135', unitId: 'u6', no: 135, tindakan: 'MANDAT', subGroup: 'Circulation :', uraian: 'Kompresi', pkLevels: FROM_2A },
  { id: 'c136', unitId: 'u6', no: 136, tindakan: 'MANDAT', subGroup: 'Circulation :', uraian: 'Persiapan dan asisten tindakan intra oeseus', pkLevels: FROM_2A },
  { id: 'c137', unitId: 'u6', no: 137, tindakan: 'MANDAT', subGroup: 'Circulation :', uraian: 'Resusitasi cairan', pkLevels: ALL },
  { id: 'c138', unitId: 'u6', no: 138, tindakan: 'DELEGASI', subGroup: 'Circulation :', uraian: 'Pasang Infus/akses intravena', pkLevels: ALL },
  { id: 'c139', unitId: 'u6', no: 139, tindakan: 'MANDIRI', subGroup: 'Circulation :', uraian: 'Balut tekan (kontrol perdarahan)', pkLevels: ALL },
  { id: 'c140', unitId: 'u6', no: 140, tindakan: 'MANDIRI', subGroup: 'Circulation :', uraian: 'Monitor Hemodinamik non invasif', pkLevels: ALL },

  // UNIT 7: Melakukan Komunikasi Interpersonal dalam Asuhan Keperawatan (141-143)
  { id: 'c141', unitId: 'u7', no: 141, tindakan: 'MANDIRI', uraian: 'Pemberian pendidikan kesehatan', pkLevels: ALL },
  { id: 'c142', unitId: 'u7', no: 142, tindakan: 'MANDIRI', uraian: 'Pendokumentasian edukasi', pkLevels: ALL },
  { id: 'c143', unitId: 'u7', no: 143, tindakan: 'MANDIRI', uraian: 'Pemberian pendkes resiko jatuh pasien', pkLevels: ALL },

  // UNIT 8: Memfasilitasi kebutuhan oksigen dan Respirasi (144-161)
  { id: 'c144', unitId: 'u8', no: 144, tindakan: 'MANDIRI', uraian: 'Latihan pernafasan', pkLevels: ALL },
  { id: 'c145', unitId: 'u8', no: 145, tindakan: 'MANDIRI', uraian: 'Batuk Efektif', pkLevels: ALL },
  { id: 'c146', unitId: 'u8', no: 146, tindakan: 'MANDIRI', uraian: 'Teknik relaksasi nafas dalam', pkLevels: ALL },
  { id: 'c147', unitId: 'u8', no: 147, tindakan: 'MANDIRI', uraian: 'Perawatan selang dada', pkLevels: ALL },
  { id: 'c148', unitId: 'u8', no: 148, tindakan: 'MANDIRI', uraian: 'Penghisapan lendir/suction dijalan nafas', pkLevels: ALL },
  { id: 'c149', unitId: 'u8', no: 149, tindakan: 'MANDIRI', uraian: 'Monitoring kegawatan nafas pada neonatus (downscore)', pkLevels: ALL },
  { id: 'c150', unitId: 'u8', no: 150, tindakan: 'MANDIRI', uraian: 'Monitoring tanda-tanda gagal jantung', pkLevels: ALL },
  { id: 'c151', unitId: 'u8', no: 151, tindakan: 'MANDIRI', uraian: 'Monitoring kegawatan nafas pada syok anafilaktik', pkLevels: ALL },
  { id: 'c152', unitId: 'u8', no: 152, tindakan: 'MANDIRI', uraian: 'Perawatan ETT', pkLevels: FROM_2A },
  { id: 'c153', unitId: 'u8', no: 153, tindakan: 'MANDIRI', uraian: 'Perawatan Tracheostomi', pkLevels: FROM_2A },
  { id: 'c154', unitId: 'u8', no: 154, tindakan: 'MANDIRI', uraian: 'Monitoring tanda-tanda tension pneumotorak', pkLevels: FROM_2A },
  { id: 'c155', unitId: 'u8', no: 155, tindakan: 'MANDIRI', uraian: 'Monitoring tanda-tanda open pneumotorak', pkLevels: FROM_2A },
  { id: 'c156', unitId: 'u8', no: 156, tindakan: 'MANDIRI', uraian: 'Monitoring tanda-tanda hematotorak', pkLevels: FROM_2A },
  { id: 'c157', unitId: 'u8', no: 157, tindakan: 'MANDIRI', uraian: 'Monitoring tanda-tanda flail chest', pkLevels: FROM_2A },
  { id: 'c158', unitId: 'u8', no: 158, tindakan: 'MANDIRI', uraian: 'Monitoring kegawatan nafas pada status asmatikus', pkLevels: FROM_2A },
  { id: 'c159', unitId: 'u8', no: 159, tindakan: 'MANDIRI', uraian: 'Monitoring tanda-tanda emboli paru', pkLevels: FROM_2A },
  { id: 'c160', unitId: 'u8', no: 160, tindakan: 'DELEGASI', uraian: 'Persiapan alat pemasangan WSD', pkLevels: FROM_2A },
  { id: 'c161', unitId: 'u8', no: 161, tindakan: 'DELEGASI', uraian: 'Inhalasi', pkLevels: ALL },

  // UNIT 9: Mewujudkan dan memelihara lingkungan keperawatan yang aman (patient safety) (162-172)
  { id: 'c162', unitId: 'u9', no: 162, tindakan: 'MANDIRI', uraian: 'Manajemen Resiko jatuh', pkLevels: ALL },
  { id: 'c163', unitId: 'u9', no: 163, tindakan: 'MANDIRI', uraian: 'Observasi tingkat nyeri', pkLevels: ALL },
  { id: 'c164', unitId: 'u9', no: 164, tindakan: 'MANDIRI', uraian: 'Tehnik relaksasi', pkLevels: ALL },
  { id: 'c165', unitId: 'u9', no: 165, tindakan: 'MANDIRI', uraian: 'Surface cooling', pkLevels: ALL },
  { id: 'c166', unitId: 'u9', no: 166, tindakan: 'MANDIRI', uraian: 'Pemeriksaan fisik head to toe', pkLevels: ALL },
  { id: 'c167', unitId: 'u9', no: 167, tindakan: 'MANDIRI', uraian: 'Penilaian respon pasien pada setiap tindakan yang dilakukan', pkLevels: ALL },
  { id: 'c168', unitId: 'u9', no: 168, tindakan: 'MANDIRI', uraian: 'Observasi tingkat kesadaran', pkLevels: ALL },
  { id: 'c169', unitId: 'u9', no: 169, tindakan: 'MANDIRI', uraian: 'Penilaian GCS', pkLevels: ALL },
  { id: 'c170', unitId: 'u9', no: 170, tindakan: 'MANDIRI', uraian: 'Observasi tanda-tanda kejang', pkLevels: ALL },
  { id: 'c171', unitId: 'u9', no: 171, tindakan: 'MANDIRI', uraian: 'Pemasangan restrain', pkLevels: ALL },
  { id: 'c172', unitId: 'u9', no: 172, tindakan: 'MANDIRI', uraian: 'Prosedur menghangatkan bayi', pkLevels: ALL },

  // UNIT 10: Mempertahankan Neurosensori pasien (173-188)
  { id: 'c173', unitId: 'u10', no: 173, tindakan: 'MANDIRI', uraian: 'Kaji status Neuro pasien', pkLevels: ALL },
  { id: 'c174', unitId: 'u10', no: 174, tindakan: 'MANDIRI', uraian: 'Tingkat kesadaran', pkLevels: ALL },
  { id: 'c175', unitId: 'u10', no: 175, tindakan: 'MANDIRI', uraian: 'Monitor tanda-tanda peningkatan TIK', pkLevels: ALL },
  { id: 'c176', unitId: 'u10', no: 176, tindakan: 'MANDIRI', uraian: 'Posisi Elevasi 30°', pkLevels: ALL },
  { id: 'c177', unitId: 'u10', no: 177, tindakan: 'MANDIRI', uraian: 'Pengkajian Riwayat Kejang', pkLevels: ALL },
  { id: 'c178', unitId: 'u10', no: 178, tindakan: 'DELEGASI', uraian: 'Penghitungan dosis obat anti konvulsan', pkLevels: ALL },
  { id: 'c179', unitId: 'u10', no: 179, tindakan: 'DELEGASI', uraian: 'Pemberian obat anti konvulsan', pkLevels: ALL },
  { id: 'c180', unitId: 'u10', no: 180, tindakan: 'MANDIRI', uraian: 'Observasi tanda gejala Disrefleksia otonom', pkLevels: ALL },
  { id: 'c181', unitId: 'u10', no: 181, tindakan: 'MANDIRI', uraian: 'Test pemeriksaan fungsi 12 syaraf', pkLevels: ALL },
  { id: 'c182', unitId: 'u10', no: 182, tindakan: 'MANDAT', uraian: 'Tata laksana Kejang sesuai protokol', pkLevels: ALL },
  { id: 'c183', unitId: 'u10', no: 183, tindakan: 'MANDIRI', uraian: 'Monitor kejang berulang', pkLevels: ALL },
  { id: 'c184', unitId: 'u10', no: 184, tindakan: 'MANDIRI', uraian: 'Stimulasi/rangsangan taktil', pkLevels: ALL },
  { id: 'c185', unitId: 'u10', no: 185, tindakan: 'MANDIRI', uraian: 'Monitor gejala Stroke', pkLevels: ALL },
  { id: 'c186', unitId: 'u10', no: 186, tindakan: 'MANDAT', uraian: 'Kolaborasi jika ada gejala disfungsi Syaraf', pkLevels: ALL },
  { id: 'c187', unitId: 'u10', no: 187, tindakan: 'MANDAT', uraian: 'Kolaborasi jika ada gejala Stroke', pkLevels: ALL },
  { id: 'c188', unitId: 'u10', no: 188, tindakan: 'MANDAT', uraian: 'Kolaborasi pemeriksaan Radiologi: Rontgen, Scan, MRI, EEG', pkLevels: ALL },

  // UNIT 11: Mempertahankan Sirkulasi, cairan dan elektrolit (189-215)
  { id: 'c189', unitId: 'u11', no: 189, tindakan: 'MANDIRI', uraian: 'Observasi keadaan umum pasien', pkLevels: ALL },
  { id: 'c190', unitId: 'u11', no: 190, tindakan: 'MANDIRI', uraian: 'Observasi tanda-tanda dehidrasi', pkLevels: ALL },
  { id: 'c191', unitId: 'u11', no: 191, tindakan: 'MANDIRI', uraian: 'Posisi semi Supine', pkLevels: ALL },
  { id: 'c192', unitId: 'u11', no: 192, tindakan: 'MANDIRI', uraian: 'Posisi semi Trendelenberg', pkLevels: ALL },
  { id: 'c193', unitId: 'u11', no: 193, tindakan: 'MANDIRI', uraian: 'Monitoring tanda-tanda plebitis dan tetesan infus', pkLevels: ALL },
  { id: 'c194', unitId: 'u11', no: 194, tindakan: 'MANDIRI', uraian: 'Monitoring Perdarahan', pkLevels: ALL },
  { id: 'c195', unitId: 'u11', no: 195, tindakan: 'MANDIRI', uraian: 'Monitoring CRT', pkLevels: ALL },
  { id: 'c196', unitId: 'u11', no: 196, tindakan: 'MANDIRI', uraian: 'Monitoring Hemodinamik Invasif', pkLevels: FROM_2A },
  { id: 'c197', unitId: 'u11', no: 197, tindakan: 'MANDIRI', uraian: 'Monitoring MAP', pkLevels: ALL },
  { id: 'c198', unitId: 'u11', no: 198, tindakan: 'MANDIRI', uraian: 'Monitor perubahan pulsasi ekstremitas', pkLevels: ALL },
  { id: 'c199', unitId: 'u11', no: 199, tindakan: 'MANDIRI', uraian: 'Monitor tanda-tanda Hypokalemi', pkLevels: ALL },
  { id: 'c200', unitId: 'u11', no: 200, tindakan: 'MANDIRI', uraian: 'Monitor tanda-tanda gangguan asam basa', pkLevels: ALL },
  { id: 'c201', unitId: 'u11', no: 201, tindakan: 'MANDIRI', uraian: 'Perekaman EKG', pkLevels: ALL },
  { id: 'c202', unitId: 'u11', no: 202, tindakan: 'DELEGASI', uraian: 'Interpretasi EKG', pkLevels: ALL },
  { id: 'c203', unitId: 'u11', no: 203, tindakan: 'DELEGASI', uraian: 'Asisten tindakan pemasangan CVP', pkLevels: FROM_2A },
  { id: 'c204', unitId: 'u11', no: 204, tindakan: 'DELEGASI', uraian: 'Monitoring pemasangan CVP', pkLevels: FROM_2A },
  { id: 'c205', unitId: 'u11', no: 205, tindakan: 'DELEGASI', uraian: 'Persiapan dan Pemberian koreksi kalium', pkLevels: FROM_2A },
  { id: 'c206', unitId: 'u11', no: 206, tindakan: 'DELEGASI', uraian: 'Hitung Koreksi Elektrolit', pkLevels: FROM_2A },
  { id: 'c207', unitId: 'u11', no: 207, tindakan: 'DELEGASI', uraian: 'Kolaborasi Pemeriksaan Laboratorium (AGD, Elektrolit, darah lengkap)', pkLevels: ALL },
  { id: 'c208', unitId: 'u11', no: 208, tindakan: 'MANDAT', uraian: 'Asisten Tindakan vena sectie', pkLevels: FROM_1B },
  { id: 'c209', unitId: 'u11', no: 209, tindakan: 'MANDAT', uraian: 'Asisten Tindakan Longline', pkLevels: FROM_1B },
  { id: 'c210', unitId: 'u11', no: 210, tindakan: 'MANDAT', uraian: 'Persiapan pemeriksaan penunjang Radiologi: Echo, USG, CT Scan, Rontgen', pkLevels: ALL },
  { id: 'c211', unitId: 'u11', no: 211, tindakan: 'MANDAT', uraian: 'Pemberian obat Inotropik, kortikosteroid, digitalis, MGSO4', pkLevels: ALL },
  { id: 'c212', unitId: 'u11', no: 212, tindakan: 'MANDAT', uraian: 'Pemberian obat Vasopressor, atropine, Trombolitik, streptokinase, epineprine', pkLevels: ALL },
  { id: 'c213', unitId: 'u11', no: 213, tindakan: 'MANDAT', uraian: 'Defibrilasi', pkLevels: FROM_2A },
  { id: 'c214', unitId: 'u11', no: 214, tindakan: 'MANDAT', uraian: 'Kolaborasi pemberian Transfusi sesuai Indikasi', pkLevels: ALL },
  { id: 'c215', unitId: 'u11', no: 215, tindakan: 'MANDAT', uraian: 'Tranfusi darah', pkLevels: ALL },

  // UNIT 12: Memfasilitasi kebutuhan Nutrisi (216-237)
  { id: 'c216', unitId: 'u12', no: 216, tindakan: 'MANDIRI', uraian: 'Kaji status Gizi', pkLevels: ALL },
  { id: 'c217', unitId: 'u12', no: 217, tindakan: 'MANDIRI', uraian: 'Timbang BB', pkLevels: ALL },
  { id: 'c218', unitId: 'u12', no: 218, tindakan: 'MANDIRI', uraian: 'Antropometri (pasien anak dan neonatus)', pkLevels: ALL },
  { id: 'c219', unitId: 'u12', no: 219, tindakan: 'MANDIRI', uraian: 'Pasang OGT/NGT', pkLevels: ALL },
  { id: 'c220', unitId: 'u12', no: 220, tindakan: 'MANDIRI', uraian: 'Pemberian makan/minum lewat OGT/NGT', pkLevels: ALL },
  { id: 'c221', unitId: 'u12', no: 221, tindakan: 'MANDIRI', uraian: 'Pantau dan ukur Residu', pkLevels: ALL },
  { id: 'c222', unitId: 'u12', no: 222, tindakan: 'MANDIRI', uraian: 'Pemberian obat melalui oral OGT/NGT', pkLevels: ALL },
  { id: 'c223', unitId: 'u12', no: 223, tindakan: 'MANDIRI', uraian: 'Lepas OGT/NGT', pkLevels: ALL },
  { id: 'c224', unitId: 'u12', no: 224, tindakan: 'MANDIRI', uraian: 'Ukur Intake output', pkLevels: ALL },
  { id: 'c225', unitId: 'u12', no: 225, tindakan: 'MANDIRI', uraian: 'Hitung balance cairan', pkLevels: ALL },
  { id: 'c226', unitId: 'u12', no: 226, tindakan: 'MANDIRI', uraian: 'Kaji dan identifikasi kebutuhan pemberian nutrisi parenteral', pkLevels: ALL },
  { id: 'c227', unitId: 'u12', no: 227, tindakan: 'MANDIRI', uraian: 'Edukasi pemberian nutrisi parenteral', pkLevels: ALL },
  { id: 'c228', unitId: 'u12', no: 228, tindakan: 'MANDIRI', uraian: 'Kolaborasi pemberian nutrisi parenteral', pkLevels: ALL },
  { id: 'c229', unitId: 'u12', no: 229, tindakan: 'MANDIRI', uraian: 'Lakukan tindakan bilas lambung', pkLevels: ALL },
  { id: 'c230', unitId: 'u12', no: 230, tindakan: 'MANDIRI', uraian: 'Monitor tanda-tanda Hypoglikemi', pkLevels: ALL },
  { id: 'c231', unitId: 'u12', no: 231, tindakan: 'MANDIRI', uraian: 'Monitor tanda-tanda Hyperglikemi', pkLevels: ALL },
  { id: 'c232', unitId: 'u12', no: 232, tindakan: 'DELEGASI', uraian: 'Monitor kadar Gula darah', pkLevels: ALL },
  { id: 'c233', unitId: 'u12', no: 233, tindakan: 'DELEGASI', uraian: 'Siapkan dan berikan koreksi glukosa', pkLevels: ALL },
  { id: 'c234', unitId: 'u12', no: 234, tindakan: 'DELEGASI', uraian: 'Monitor kadar Elektrolit', pkLevels: ALL },
  { id: 'c235', unitId: 'u12', no: 235, tindakan: 'DELEGASI', uraian: 'Berikan nutrisi parenteral', pkLevels: ALL },
  { id: 'c236', unitId: 'u12', no: 236, tindakan: 'DELEGASI', uraian: 'Pemberian Insulin pada pasien Hyperglikemia', pkLevels: ALL },
  { id: 'c237', unitId: 'u12', no: 237, tindakan: 'DELEGASI', uraian: 'Pemberian Glukosa pada pasien Hypoglikemia', pkLevels: ALL },

  // UNIT 13: Mengukur Tanda-tanda Vital (238-243)
  { id: 'c238', unitId: 'u13', no: 238, tindakan: 'MANDIRI', uraian: 'Observasi Keadaan Umum', pkLevels: ALL },
  { id: 'c239', unitId: 'u13', no: 239, tindakan: 'MANDIRI', uraian: 'Ukur Suhu', pkLevels: ALL },
  { id: 'c240', unitId: 'u13', no: 240, tindakan: 'MANDIRI', uraian: 'Ukur Pernafasan', pkLevels: ALL },
  { id: 'c241', unitId: 'u13', no: 241, tindakan: 'MANDIRI', uraian: 'Ukur Nadi', pkLevels: ALL },
  { id: 'c242', unitId: 'u13', no: 242, tindakan: 'MANDIRI', uraian: 'Ukur Tekanan darah', pkLevels: ALL },
  { id: 'c243', unitId: 'u13', no: 243, tindakan: 'MANDIRI', uraian: 'Ukur saturasi oksigen', pkLevels: ALL },

  // UNIT 14: Menganalisis, menginterpretasikan dan mendokumentasikan data secara akurat (244-249)
  { id: 'c244', unitId: 'u14', no: 244, tindakan: 'MANDIRI', uraian: 'Lakukan Pengisian Assesment Gadar', pkLevels: ALL },
  { id: 'c245', unitId: 'u14', no: 245, tindakan: 'DELEGASI', uraian: 'Lakukan interprestasi hasil AGD', pkLevels: ALL },
  { id: 'c246', unitId: 'u14', no: 246, tindakan: 'MANDAT', uraian: 'Fasilitasi pasien untuk pemeriksaan laboratorium darah', pkLevels: ALL },
  { id: 'c247', unitId: 'u14', no: 247, tindakan: 'MANDAT', uraian: 'Lakukan pengambilan sampel Analisa Gas Darah', pkLevels: ALL },
  { id: 'c248', unitId: 'u14', no: 248, tindakan: 'MANDAT', uraian: 'Fasilitasi pasien untuk pemeriksaan radiologi', pkLevels: ALL },
  { id: 'c249', unitId: 'u14', no: 249, tindakan: 'MANDAT', uraian: 'Lakukan perekaman EKG', pkLevels: ALL },

  // UNIT 15: Melakukan perawatan luka (250-263)
  { id: 'c250', unitId: 'u15', no: 250, tindakan: 'MANDIRI', uraian: 'Identifikasi kebutuhan perawatan luka', pkLevels: ALL },
  { id: 'c251', unitId: 'u15', no: 251, tindakan: 'MANDIRI', uraian: 'Siapkan peralatan perawatan luka', pkLevels: ALL },
  { id: 'c252', unitId: 'u15', no: 252, tindakan: 'MANDIRI', uraian: 'Lakukan evaluasi dan dokumentasi perawatan luka', pkLevels: ALL },
  { id: 'c253', unitId: 'u15', no: 253, tindakan: 'MANDIRI', uraian: 'Pemberian kompres hangat/dingin', pkLevels: ALL },
  { id: 'c254', unitId: 'u15', no: 254, tindakan: 'DELEGASI', uraian: 'Lakukan tindakan perawatan luka', pkLevels: ALL },
  { id: 'c255', unitId: 'u15', no: 255, tindakan: 'DELEGASI', uraian: 'Lakukan Perawatan luka operasi', pkLevels: ALL },
  { id: 'c256', unitId: 'u15', no: 256, tindakan: 'DELEGASI', uraian: 'Lakukan tata laksana luka dengan tehnik aerob', pkLevels: ALL },
  { id: 'c257', unitId: 'u15', no: 257, tindakan: 'MANDIRI', uraian: 'Libatkan orang tua pasien dalam merawat luka colostomy', pkLevels: ALL },
  { id: 'c258', unitId: 'u15', no: 258, tindakan: 'DELEGASI', uraian: 'Lakukan perawatan Esofagostomi (stoma) dan Gastrotomi', pkLevels: ALL },
  { id: 'c259', unitId: 'u15', no: 259, tindakan: 'MANDIRI', uraian: 'Siapkan tindakan heacting', pkLevels: ALL },
  { id: 'c260', unitId: 'u15', no: 260, tindakan: 'MANDIRI', uraian: 'Asisten heacting', pkLevels: ALL },
  { id: 'c261', unitId: 'u15', no: 261, tindakan: 'MANDIRI', uraian: 'Persiapan tindakan aff heacting', pkLevels: ALL },
  { id: 'c262', unitId: 'u15', no: 262, tindakan: 'MANDIRI', uraian: 'Persiapan alat tindakan bedah minor', pkLevels: ALL },
  { id: 'c263', unitId: 'u15', no: 263, tindakan: 'MANDIRI', uraian: 'Asisten bedah minor', pkLevels: ALL },

  // UNIT 16: Memberikan obat dengan aman dan benar (264-274)
  { id: 'c264', unitId: 'u16', no: 264, tindakan: 'MANDIRI', uraian: 'Pemberian terapi dengan prinsip 5 Benar', pkLevels: ALL },
  { id: 'c265', unitId: 'u16', no: 265, tindakan: 'DELEGASI', uraian: 'Obat oral', pkLevels: ALL },
  { id: 'c266', unitId: 'u16', no: 266, tindakan: 'DELEGASI', uraian: 'Obat Intra vena (IV)', pkLevels: ALL },
  { id: 'c267', unitId: 'u16', no: 267, tindakan: 'DELEGASI', uraian: 'Obat Suppositoria', pkLevels: ALL },
  { id: 'c268', unitId: 'u16', no: 268, tindakan: 'DELEGASI', uraian: 'Obat Intra muscular (IM)', pkLevels: ALL },
  { id: 'c269', unitId: 'u16', no: 269, tindakan: 'DELEGASI', uraian: 'Obat Intra Cutan (IC)', pkLevels: ALL },
  { id: 'c270', unitId: 'u16', no: 270, tindakan: 'DELEGASI', uraian: 'Obat Sub Lingual (SL)', pkLevels: ALL },
  { id: 'c271', unitId: 'u16', no: 271, tindakan: 'DELEGASI', uraian: 'Obat Sub Cutan (SC)', pkLevels: ALL },
  { id: 'c272', unitId: 'u16', no: 272, tindakan: 'DELEGASI', uraian: 'Obat Parenteral', pkLevels: ALL },
  { id: 'c273', unitId: 'u16', no: 273, tindakan: 'DELEGASI', uraian: 'Obat tetes', pkLevels: ALL },
  { id: 'c274', unitId: 'u16', no: 274, tindakan: 'DELEGASI', uraian: 'Obat emergensi', pkLevels: ALL },

  // UNIT 17: Mengelola pemberian darah dengan aman (275-281)
  { id: 'c275', unitId: 'u17', no: 275, tindakan: 'MANDIRI', uraian: 'Dokumentasi pemberian transfusi darah', pkLevels: ALL },
  { id: 'c276', unitId: 'u17', no: 276, tindakan: 'DELEGASI', uraian: 'Fasilitasi pasien untuk permintaan tranfusi darah', pkLevels: ALL },
  { id: 'c277', unitId: 'u17', no: 277, tindakan: 'DELEGASI', uraian: 'Permintaan darah', pkLevels: ALL },
  { id: 'c278', unitId: 'u17', no: 278, tindakan: 'DELEGASI', uraian: 'Ambil sample darah persiapan transfusi', pkLevels: ALL },
  { id: 'c279', unitId: 'u17', no: 279, tindakan: 'DELEGASI', uraian: 'Transfusi darah', pkLevels: ALL },
  { id: 'c280', unitId: 'u17', no: 280, tindakan: 'DELEGASI', uraian: 'Penggantian labu darah', pkLevels: ALL },
  { id: 'c281', unitId: 'u17', no: 281, tindakan: 'DELEGASI', uraian: 'Penangan reaksi transfusi darah', pkLevels: ALL },

  // UNIT 18: Stabilisasi dan transportasi (282-295)
  { id: 'c282', unitId: 'u18', no: 282, tindakan: 'MANDIRI', uraian: 'Pemasangan neck collar', pkLevels: ALL },
  { id: 'c283', unitId: 'u18', no: 283, tindakan: 'MANDIRI', uraian: 'Pemasangan armsling', pkLevels: ALL },
  { id: 'c284', unitId: 'u18', no: 284, tindakan: 'MANDIRI', uraian: 'Pasang bidai dan pembalutan', pkLevels: ALL },
  { id: 'c285', unitId: 'u18', no: 285, tindakan: 'MANDIRI', uraian: 'Pasang gurita pada pasien fraktur pelvis', pkLevels: ALL },
  { id: 'c286', unitId: 'u18', no: 286, tindakan: 'MANDIRI', uraian: 'Tindakan logroll', pkLevels: ALL },
  { id: 'c287', unitId: 'u18', no: 287, tindakan: 'MANDIRI', uraian: 'Prosedur transfer pasien', pkLevels: ALL },
  { id: 'c288', unitId: 'u18', no: 288, tindakan: 'MANDIRI', uraian: 'Pengunaan scoop Strecther', pkLevels: ALL },
  { id: 'c289', unitId: 'u18', no: 289, tindakan: 'MANDIRI', uraian: 'Penggunaan LSB', pkLevels: ALL },
  { id: 'c290', unitId: 'u18', no: 290, tindakan: 'MANDIRI', uraian: 'Penggunaan ambulance', pkLevels: ALL },
  { id: 'c291', unitId: 'u18', no: 291, tindakan: 'MANDIRI', uraian: 'Pemasangan korset (imobilisasi vertebra)', pkLevels: ALL },
  { id: 'c292', unitId: 'u18', no: 292, tindakan: 'MANDIRI', uraian: 'Pasien pindah menggunakan kursi roda', pkLevels: ALL },
  { id: 'c293', unitId: 'u18', no: 293, tindakan: 'MANDIRI', uraian: 'Pasien pindah menggunakan brankar', pkLevels: ALL },
  { id: 'c294', unitId: 'u18', no: 294, tindakan: 'DELEGASI', uraian: 'Splinting', pkLevels: ALL },
  { id: 'c295', unitId: 'u18', no: 295, tindakan: 'DELEGASI', uraian: 'Prosedur merujuk pasien', pkLevels: ALL },

  // UNIT 19: Melancarkan Eliminasi (296-307)
  { id: 'c296', unitId: 'u19', no: 296, tindakan: 'MANDIRI', uraian: 'Bantu pasien BAB/BAK', pkLevels: ALL },
  { id: 'c297', unitId: 'u19', no: 297, tindakan: 'MANDIRI', uraian: 'Pasang Kateter urin', pkLevels: ALL },
  { id: 'c298', unitId: 'u19', no: 298, tindakan: 'MANDIRI', uraian: 'Hitung balance cairan', pkLevels: ALL },
  { id: 'c299', unitId: 'u19', no: 299, tindakan: 'MANDIRI', uraian: 'Kaji adanya gejala ISK', pkLevels: ALL },
  { id: 'c300', unitId: 'u19', no: 300, tindakan: 'MANDIRI', uraian: 'Kaji adanya gejala Retensio urine', pkLevels: ALL },
  { id: 'c301', unitId: 'u19', no: 301, tindakan: 'MANDIRI', uraian: 'Kaji adanya gejala Konstipasi', pkLevels: ALL },
  { id: 'c302', unitId: 'u19', no: 302, tindakan: 'MANDIRI', uraian: 'Stimulasi berkemih', pkLevels: ALL },
  { id: 'c303', unitId: 'u19', no: 303, tindakan: 'MANDAT', uraian: 'Irigasi Kandung kemih', pkLevels: ALL },
  { id: 'c304', unitId: 'u19', no: 304, tindakan: 'MANDAT', uraian: 'Irigasi Colostomi', pkLevels: ALL },
  { id: 'c305', unitId: 'u19', no: 305, tindakan: 'MANDAT', uraian: 'Irigasi urostomi', pkLevels: ALL },
  { id: 'c306', unitId: 'u19', no: 306, tindakan: 'MANDAT', uraian: 'Perawatan Stoma', pkLevels: ALL },
  { id: 'c307', unitId: 'u19', no: 307, tindakan: 'MANDAT', uraian: 'Perawatan Urostomi', pkLevels: ALL },

  // UNIT 20: Perawatan jenazah (308-309)
  { id: 'c308', unitId: 'u20', no: 308, tindakan: 'MANDIRI', uraian: 'Dokumentasi pasien meninggal', pkLevels: ALL },
  { id: 'c309', unitId: 'u20', no: 309, tindakan: 'MANDIRI', uraian: 'Perawatan jenazah', pkLevels: ALL },

  // UNIT 21: Menerapkan prinsip pengendalian dan pencegahan infeksi yang diperoleh dari RS (310-315)
  { id: 'c310', unitId: 'u21', no: 310, tindakan: 'MANDIRI', uraian: 'Cuci tangan', pkLevels: ALL },
  { id: 'c311', unitId: 'u21', no: 311, tindakan: 'MANDIRI', uraian: 'APD setiap tindakan', pkLevels: ALL },
  { id: 'c312', unitId: 'u21', no: 312, tindakan: 'MANDIRI', uraian: 'Pembersihan dan pelihara alkes', pkLevels: ALL },
  { id: 'c313', unitId: 'u21', no: 313, tindakan: 'MANDIRI', uraian: 'Dekontaminasi', pkLevels: ALL },
  { id: 'c314', unitId: 'u21', no: 314, tindakan: 'MANDIRI', uraian: 'Monitoring tanda tanda infeksi', pkLevels: ALL },
  { id: 'c315', unitId: 'u21', no: 315, tindakan: 'MANDIRI', uraian: 'Monitoring perdarahan luka operasi', pkLevels: ALL },

  // UNIT 22: Melakukan tindakan-tindakan untuk mencegah cedera (316-320)
  { id: 'c316', unitId: 'u22', no: 316, tindakan: 'MANDIRI', uraian: 'Pemasangan gelang kuning pada pasien berisiko jatuh', pkLevels: ALL },
  { id: 'c317', unitId: 'u22', no: 317, tindakan: 'MANDAT', uraian: 'Irigasi mata', pkLevels: ALL },
  { id: 'c318', unitId: 'u22', no: 318, tindakan: 'MANDAT', uraian: 'Kolaborasi pemberian restrain farmakologi', pkLevels: ALL },
  { id: 'c319', unitId: 'u22', no: 319, tindakan: 'MANDIRI', uraian: 'Posisi elevasi 30° (menurunkan TIK)', pkLevels: ALL },
  { id: 'c320', unitId: 'u22', no: 320, tindakan: 'MANDIRI', uraian: 'Restrain fisik', pkLevels: ALL },

  // UNIT 23: Penggunaan Alat Kesehatan (321-330)
  { id: 'c321', unitId: 'u23', no: 321, tindakan: 'MANDIRI', uraian: 'Operasional alat Infuse pump', pkLevels: ALL },
  { id: 'c322', unitId: 'u23', no: 322, tindakan: 'MANDIRI', uraian: 'Operasional alat Syringe pump', pkLevels: ALL },
  { id: 'c323', unitId: 'u23', no: 323, tindakan: 'MANDIRI', uraian: 'Operasional alat Monitor', pkLevels: ALL },
  { id: 'c324', unitId: 'u23', no: 324, tindakan: 'MANDIRI', uraian: 'Operasional alat Infant warmer', pkLevels: ALL },
  { id: 'c325', unitId: 'u23', no: 325, tindakan: 'MANDAT', uraian: 'Operasional alat Nebulizer', pkLevels: ALL },
  { id: 'c326', unitId: 'u23', no: 326, tindakan: 'MANDAT', uraian: 'Operasional alat Suction', pkLevels: ALL },
  { id: 'c327', unitId: 'u23', no: 327, tindakan: 'MANDAT', uraian: 'Operasional alat EKG', pkLevels: ALL },
  { id: 'c328', unitId: 'u23', no: 328, tindakan: 'MANDAT', uraian: 'Operasional alat Neopuff', pkLevels: ALL },
  { id: 'c329', unitId: 'u23', no: 329, tindakan: 'MANDAT', uraian: 'Operasional alat Defibrilator', pkLevels: FROM_1B },
  { id: 'c330', unitId: 'u23', no: 330, tindakan: 'MANDAT', uraian: 'Operasional alat Jaksoon Rees', pkLevels: FROM_1B },
];

export const INITIAL_DIKLAT: DiklatStandard[] = [
  { id: 'd1', unitPelayanan: 'IGD', levelPerawat: 'ORIENTASI', jenisDiklat: 'ORIENTASI KHUSUS GADAR' },
  { id: 'd2', unitPelayanan: 'IGD', levelPerawat: 'PK IA', jenisDiklat: 'DIKLAT GADAR DASAR' },
  { id: 'd3', unitPelayanan: 'IGD', levelPerawat: 'PK IB', jenisDiklat: 'DIKLAT GADAR INTERMEDIATE DAN KOMPEREHENSIF (ENIL)' },
  { id: 'd4', unitPelayanan: 'IGD', levelPerawat: 'PK IIA', jenisDiklat: 'DIKLAT GADAR ADVANCE (ENAL)' },
  { id: 'd5', unitPelayanan: 'IGD', levelPerawat: 'PK IIB', jenisDiklat: 'ANALISA DAN APLIKASI KASUS KEGAWATDARURATAN I (AAKGD I)' },
  { id: 'd6', unitPelayanan: 'IGD', levelPerawat: 'PK IIIA', jenisDiklat: 'ANALISA DAN APLIKASI KASUS KEGAWATDARURATAN II (AAKGD II)' },
  { id: 'd7', unitPelayanan: 'IGD', levelPerawat: 'PK IIIB', jenisDiklat: 'ANALISA DAN APLIKASI KASUS KEGAWATDARURATAN III (AAKGD III)' },
  { id: 'd8', unitPelayanan: 'IGD', levelPerawat: 'PK IVA', jenisDiklat: 'PENELITIAN KLINIS ASUHAN KEPERAWATAN KEGAWATDARURATAN I (PKKGD I)' },
  { id: 'd9', unitPelayanan: 'IGD', levelPerawat: 'PK IVB', jenisDiklat: 'PENELITIAN KLINIS ASUHAN KEPERAWATAN KEGAWATDARURATAN II (PKKGD II)' },
  { id: 'd10', unitPelayanan: 'IGD', levelPerawat: 'PK VA', jenisDiklat: 'PENELITIAN KLINIS ASUHAN KEPERAWATAN KEGAWATDARURATAN III (PKKGD III)' },
  { id: 'd11', unitPelayanan: 'PONEK', levelPerawat: 'ORIENTASI', jenisDiklat: 'ORIENTASI KHUSUS GADAR DAN PONEK' },
  { id: 'd12', unitPelayanan: 'PONEK', levelPerawat: 'PK IA', jenisDiklat: 'DIKLAT PONEK DASAR' },
  { id: 'd13', unitPelayanan: 'PONEK', levelPerawat: 'PK IB', jenisDiklat: 'DIKLAT PONEK INTERMEDIATE DAN KOMPEREHENSIF' },
  { id: 'd14', unitPelayanan: 'PONEK', levelPerawat: 'PK IIA', jenisDiklat: 'DIKLAT PONEK ADVANCE' },
  { id: 'd15', unitPelayanan: 'PONEK', levelPerawat: 'PK IIB', jenisDiklat: 'ANALISA DAN APLIKASI KASUS PONEK I' },
  { id: 'd16', unitPelayanan: 'PONEK', levelPerawat: 'PK IIIA', jenisDiklat: 'ANALISA DAN APLIKASI KASUS PONEK II' },
  { id: 'd17', unitPelayanan: 'PONEK', levelPerawat: 'PK IIIB', jenisDiklat: 'ANALISA DAN APLIKASI KASUS PONEK III' },
  { id: 'd18', unitPelayanan: 'PONEK', levelPerawat: 'PK IVA', jenisDiklat: 'PENELITIAN KLINIS KASUS PONEK I' },
  { id: 'd19', unitPelayanan: 'PONEK', levelPerawat: 'PK IVB', jenisDiklat: 'PENELITIAN KLINIS KASUS PONEK II' },
  { id: 'd20', unitPelayanan: 'PONEK', levelPerawat: 'PK VA', jenisDiklat: 'PENELITIAN KLINIS KASUS PONEK III' },
];

export const INITIAL_MASTER_DATA: MasterDataState = {
  units: INITIAL_UNITS,
  items: INITIAL_ITEMS,
  diklat: INITIAL_DIKLAT,
};

export const PK_LEVELS: PKLevel[] = ['1A', '1B', '2A', '2B', '3A', '3B'];

export const PK_LEVEL_SUMMARY: Record<PKLevel, { label: string; diklat: string }> = {
  '1A': { label: 'PK 1a Gadar', diklat: 'Diklat Gadar Dasar' },
  '1B': { label: 'PK 1b Gadar', diklat: 'Diklat Gadar Intermediate (ENIL)' },
  '2A': { label: 'PK 2a Gadar', diklat: 'Diklat Gadar Advance (ENAL)' },
  '2B': { label: 'PK 2b Gadar', diklat: 'AAKGD I (Termasuk Triage)' },
  '3A': { label: 'PK 3a Gadar', diklat: 'AAKGD II (Penelitian Klinis Umum/GI/Bedah)' },
  '3B': { label: 'PK 3b Gadar', diklat: 'AAKGD III (Penelitian Klinis Neuro/Urinary/Tropis)' },
};

export const ASKEP_INTRO_TEXT =
  'Mampu Melakukan/Menerapkan Asuhan Keperawatan pada kasus kegawatdaruratan dengan tingkat ringan-sedang-berat';

export const LOGBOOK_FOOTNOTES = [
  'Logbook tidak dapat dirapel persetujuannya oleh PP atau Kaper dan persetujuan diberikan jika prosesnya disaksikan oleh PP/Kaper & capaian harus memenuhi minimal 90% dari seluruh standar yang ada.',
  'Tanda tangan di kolom supervisi adalah PP / Kaper yang melakukan tindakan keperawatan dan ybs melihat / belajar melakukan tindakan keperawatan pada saat itu.',
  'Tanda tangan di kolom peer adalah teman sejawat / penanggung jawab shift yang melihat langsung ybs melakukan tindakan keperawatan pada saat itu.',
  'Tanda tangan di kolom mandiri adalah PP / Kaper yang melihat ybs melakukan tindakan secara mandiri tanpa bantuan pada saat itu atau bisa dengan cara memvalidasi.',
];
