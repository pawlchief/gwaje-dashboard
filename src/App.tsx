import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import TopBar from './components/TopBar'
import MiniCalendar from './components/MiniCalendar'
import ReminderCard from './components/ReminderCard'
import Legenda from './components/Legenda'
import WeekView from './components/WeekView'
import ListView from './components/ListView'
import TaskForm from './components/TaskForm'
import Footer from './components/Footer'
import Penjelasan from './components/Penjelasan'
import Button from './components/Button'
import { NAMA, NIM } from './config'
import { toISO, parseISO, addDays, mulaiMinggu, statusDeadline, muatDariStorage, simpanKeStorage } from './utils'
import type { DataTugas, Profil, Tampilan, Tugas } from './types'

const KUNCI_TUGAS = 'gwaje-ts-tugas-v1'
const KUNCI_PROFIL = 'gwaje-ts-profil-v1'

function contohTugas(): Tugas[] {
  const t = (n: number): string => toISO(addDays(new Date(), n))
  return [
    { id: 1, judul: 'Laporan praktikum React', matkul: 'Pengembangan Aplikasi Web', deadline: t(0), selesai: false, catatan: 'Sertakan screenshot dan link GitHub.' },
    { id: 2, judul: 'Kuis bab 3 dan 4', matkul: 'Basis Data', deadline: t(1), selesai: false, catatan: '' },
    { id: 3, judul: 'Presentasi kelompok', matkul: 'Interaksi Manusia dan Komputer', deadline: t(3), selesai: false, catatan: 'Slide maksimal 10 halaman.' },
    { id: 4, judul: 'Rangkuman jurnal', matkul: 'Metodologi Penelitian', deadline: t(-1), selesai: true, catatan: '' },
    { id: 5, judul: 'Proyek akhir tahap 1', matkul: 'Pengembangan Aplikasi Web', deadline: t(10), selesai: false, catatan: '' },
  ]
}

const awalBulan = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), 1)

export default function App() {
  // State utama disimpan di sini, lalu dikirim ke child lewat props
  const [tasks, setTasks] = useState<Tugas[]>(() => muatDariStorage<Tugas[]>(KUNCI_TUGAS, contohTugas()))
  const [profil, setProfil] = useState<Profil>(() => muatDariStorage<Profil>(KUNCI_PROFIL, { nama: NAMA, nim: NIM }))
  const [view, setView] = useState<Tampilan>('minggu')
  const [minggu, setMinggu] = useState<Date>(() => mulaiMinggu(new Date()))
  const [bulan, setBulan] = useState<Date>(() => awalBulan(new Date()))
  const [matkul, setMatkul] = useState<string>('semua')
  const [query, setQuery] = useState<string>('')
  const [formBuka, setFormBuka] = useState<boolean>(false)
  const [editId, setEditId] = useState<number | null>(null)
  const hariIni: Date = new Date()

  useEffect(() => simpanKeStorage<Tugas[]>(KUNCI_TUGAS, tasks), [tasks])
  useEffect(() => simpanKeStorage<Profil>(KUNCI_PROFIL, profil), [profil])

  const lompatKe = (d: Date): void => {
    setMinggu(mulaiMinggu(d))
    setBulan(awalBulan(d))
  }

  const bukaBaru = (): void => { setEditId(null); setFormBuka(true) }
  const bukaEdit = (id: number): void => { setEditId(id); setFormBuka(true) }
  const tutupForm = (): void => { setFormBuka(false); setEditId(null) }

  // Satu fungsi untuk tambah (editId kosong) dan edit (editId terisi)
  const simpanTugas = (data: DataTugas): void => {
    if (editId !== null) {
      setTasks((prev) => prev.map((t) => (t.id === editId ? { ...t, ...data } : t)))
    } else {
      setTasks((prev) => [{ ...data, id: Date.now(), selesai: false }, ...prev])
    }
    lompatKe(parseISO(data.deadline)) // langsung tampilkan minggu deadline-nya
  }

  const toggleSelesai = (id: number): void =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t)))
  const hapusTugas = (id: number): void => setTasks((prev) => prev.filter((t) => t.id !== id))
  const geserMinggu = (n: number): void => lompatKe(addDays(minggu, 7 * n))
  const geserBulan = (n: number): void => setBulan(new Date(bulan.getFullYear(), bulan.getMonth() + n, 1))
  const pilihTanggal = (d: Date): void => { lompatKe(d); setView('minggu') }

  const tugasEdit: Tugas | null = tasks.find((t) => t.id === editId) ?? null
  const daftarMatkul: string[] = [...new Set(tasks.map((t) => t.matkul))].sort()
  const matkulAktif: string = daftarMatkul.includes(matkul) ? matkul : 'semua'
  const q: string = query.trim().toLowerCase()
  const tampil: Tugas[] = tasks.filter(
    (t) =>
      (matkulAktif === 'semua' || t.matkul === matkulAktif) &&
      (!q || t.judul.toLowerCase().includes(q) || t.matkul.toLowerCase().includes(q))
  )

  const jumlahTerlambat: number = tasks.filter((t) => statusDeadline(t, hariIni).kelas === 'terlambat').length
  const tampilTerlambat: Tugas[] = tampil.filter((t) => statusDeadline(t, hariIni).kelas === 'terlambat')
  const tampilSelesai: Tugas[] = tampil.filter((t) => t.selesai)

  const hapusSelesai = (): void => {
    if (!window.confirm(`Hapus ${tampilSelesai.length} tugas yang sudah selesai?`)) return
    const ids = new Set<number>(tampilSelesai.map((t) => t.id))
    setTasks((prev) => prev.filter((t) => !ids.has(t.id)))
  }

  return (
    <>
      <Navbar view={view} onView={setView} jumlahTerlambat={jumlahTerlambat} profil={profil} onSimpanProfil={setProfil} />
      <div className="layout">
        <aside className="side">
          <MiniCalendar bulan={bulan} onBulan={geserBulan} tasks={tasks} hariIni={hariIni} minggu={minggu} onPilih={pilihTanggal} />
          <ReminderCard tasks={tasks} hariIni={hariIni} onToggle={toggleSelesai} onHapus={hapusTugas} />
          <Legenda tasks={tasks} hariIni={hariIni} />
        </aside>
        <section className="utama">
          {view !== 'tentang' && <TopBar query={query} onQuery={setQuery} matkul={matkulAktif} onMatkul={setMatkul} daftarMatkul={daftarMatkul} onTambah={bukaBaru} />}
          {view === 'minggu' && (
            <WeekView minggu={minggu} tasks={tampil} hariIni={hariIni} onGeser={geserMinggu} onHariIni={() => lompatKe(new Date())} onToggle={toggleSelesai} onHapus={hapusTugas} onEdit={bukaEdit} />
          )}
          {view === 'daftar' && (
            <ListView judul="Semua tugas" kosong={'Belum ada tugas yang cocok. Klik "+ Buat Tugas" untuk menambah.'} tasks={tampil} onToggle={toggleSelesai} onHapus={hapusTugas} onEdit={bukaEdit} />
          )}
          {view === 'terlambat' && (
            <ListView judul="Terlambat" kosong="Tidak ada tugas yang terlambat. Aman!" tasks={tampilTerlambat} onToggle={toggleSelesai} onHapus={hapusTugas} onEdit={bukaEdit} />
          )}
          {view === 'selesai' && (
            <ListView
              judul="Selesai"
              kosong="Belum ada tugas yang selesai."
              aksi={tampilSelesai.length > 0 && <Button variant="danger" onClick={hapusSelesai}>Hapus semua yang selesai</Button>}
              tasks={tampilSelesai}
              onToggle={toggleSelesai}
              onHapus={hapusTugas}
              onEdit={bukaEdit}
            />
          )}
          {view === 'tentang' && <Penjelasan />}
          <Footer profil={profil} />
        </section>
      </div>
      {formBuka && (
        <TaskForm key={editId ?? 'baru'} awal={tugasEdit} daftarMatkul={daftarMatkul} onSimpan={simpanTugas} onTutup={tutupForm} />
      )}
    </>
  )
}
