import { statusDeadline, STATUS_LEGENDA } from '../utils'
import type { KelasStatus, Tugas } from '../types'

interface LegendaProps {
  tasks: Tugas[]
  hariIni: Date
}

export default function Legenda({ tasks, hariIni }: LegendaProps) {
  // Record: kamus dengan kunci bertipe KelasStatus dan nilai number
  const hitung: Partial<Record<KelasStatus, number>> = {}
  tasks.forEach((t) => {
    const k = statusDeadline(t, hariIni).kelas
    hitung[k] = (hitung[k] ?? 0) + 1
  })
  const selesai: number = hitung.selesai ?? 0
  const persen: number = tasks.length ? Math.round((selesai / tasks.length) * 100) : 0

  return (
    <section className="box legenda">
      <h3>Keterangan warna</h3>
      {STATUS_LEGENDA.map((s) => (
        <div className="leg-item" key={s.kelas}>
          <i className={`kotak status-${s.kelas}`} />
          <span>{s.label}</span>
          <span className="jumlah">{hitung[s.kelas] ?? 0}</span>
        </div>
      ))}
      <div className="progres">
        <span>{selesai} dari {tasks.length} tugas selesai ({persen}%)</span>
        <div className="bar"><div className="bar-fill" style={{ width: `${persen}%` }} /></div>
      </div>
    </section>
  )
}
