import type { KelasStatus, StatusDeadline, StatusTugas, Tugas } from './types'

// ---------- Helper tanggal (tipe primitif: string, number) ----------
export const toISO = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const parseISO = (s: string): Date => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const addDays = (d: Date, n: number): Date => {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

// Senin sebagai awal minggu
export const mulaiMinggu = (d: Date): Date => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  return addDays(x, -((x.getDay() + 6) % 7))
}

export const formatTanggal = (iso: string): string =>
  parseISO(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

const selisihHari = (iso: string, hariIni: Date): number => {
  const awal = new Date(hariIni.getFullYear(), hariIni.getMonth(), hariIni.getDate())
  return Math.round((parseISO(iso).getTime() - awal.getTime()) / 86400000)
}

// ---------- Status tugas ----------
export const statusTugas = (t: Tugas): StatusTugas => (t.selesai ? 'Selesai' : 'Belum Selesai')

// Status berdasarkan kedekatan deadline -> menentukan warna kartu
export const statusDeadline = (task: Tugas, hariIni: Date = new Date()): StatusDeadline => {
  if (task.selesai) return { kelas: 'selesai', label: 'Selesai' }
  const s = selisihHari(task.deadline, hariIni)
  if (s < 0) return { kelas: 'terlambat', label: `Terlambat ${-s} hari` }
  if (s === 0) return { kelas: 'mendesak', label: 'Hari ini' }
  if (s === 1) return { kelas: 'mendesak', label: 'Besok' }
  if (s === 2) return { kelas: 'mendesak', label: '2 hari lagi' }
  if (s <= 7) return { kelas: 'segera', label: `${s} hari lagi` }
  return { kelas: 'santai', label: `${s} hari lagi` }
}

// Array dengan tipe elemen yang jelas
export const STATUS_LEGENDA: { kelas: KelasStatus; label: string }[] = [
  { kelas: 'terlambat', label: 'Terlambat' },
  { kelas: 'mendesak', label: '0–2 hari lagi' },
  { kelas: 'segera', label: '3–7 hari lagi' },
  { kelas: 'santai', label: 'Lebih dari 7 hari' },
  { kelas: 'selesai', label: 'Selesai' },
]

// ---------- Generics sederhana ----------
// T bisa berupa tipe apa saja (Tugas[], Profil, dll), hasilnya mengikuti tipe awal
export function muatDariStorage<T>(kunci: string, awal: T): T {
  try {
    const data = localStorage.getItem(kunci)
    return data ? (JSON.parse(data) as T) : awal
  } catch {
    return awal
  }
}

export function simpanKeStorage<T>(kunci: string, nilai: T): void {
  try {
    localStorage.setItem(kunci, JSON.stringify(nilai))
  } catch {
    /* abaikan bila penyimpanan penuh atau dinonaktifkan */
  }
}

// Mengurutkan array bertipe apa pun berdasarkan kunci berupa string
export function urutkanBerdasarkan<T>(daftar: T[], ambil: (item: T) => string): T[] {
  return [...daftar].sort((a, b) => ambil(a).localeCompare(ambil(b)))
}
