import { toISO, formatTanggal } from '../utils'
import type { Tugas } from '../types'

interface ReminderCardProps {
  tasks: Tugas[]
  hariIni: Date
  onToggle: (id: number) => void
  onHapus: (id: number) => void
}

export default function ReminderCard({ tasks, hariIni, onToggle, onHapus }: ReminderCardProps) {
  const next: Tugas | undefined = tasks
    .filter((t) => !t.selesai)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))[0]

  // Conditional rendering: tidak ada tugas yang belum selesai
  if (!next) {
    return (
      <section className="reminder">
        <small>Pengingat</small>
        <h4>Semua tugas selesai</h4>
      </section>
    )
  }

  const iso = toISO(hariIni)
  const label = next.deadline === iso ? 'Deadline hari ini' : next.deadline < iso ? 'Sudah lewat deadline' : 'Deadline terdekat'

  return (
    <section className="reminder">
      <small>{label}</small>
      <h4>{next.judul}</h4>
      <small>{next.matkul} &middot; {formatTanggal(next.deadline)}</small>
      <div className="reminder-aksi">
        <button className="r-hapus" onClick={() => onHapus(next.id)} aria-label="Hapus tugas">✕</button>
        <button className="r-ok" onClick={() => onToggle(next.id)} aria-label="Tandai selesai">✓</button>
      </div>
    </section>
  )
}
