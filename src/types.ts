// Interface: bentuk data satu tugas (memakai tipe primitif string, number, boolean)
export interface Tugas {
  id: number
  judul: string
  matkul: string
  deadline: string // format 'YYYY-MM-DD'
  selesai: boolean
  catatan: string
}

export interface Profil {
  nama: string
  nim: string
}

// Type alias + union type: nilai yang boleh dipakai dibatasi
export type Tampilan = 'minggu' | 'daftar' | 'terlambat' | 'selesai' | 'tentang'
export type KelasStatus = 'terlambat' | 'mendesak' | 'segera' | 'santai' | 'selesai'
export type StatusTugas = 'Belum Selesai' | 'Selesai'

// Type alias: data dari formulir (tugas tanpa id dan status)
export type DataTugas = Omit<Tugas, 'id' | 'selesai'>

export interface StatusDeadline {
  kelas: KelasStatus
  label: string
}
