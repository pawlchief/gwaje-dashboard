import { toISO, addDays } from '../utils'
import type { Tugas } from '../types'

interface MiniCalendarProps {
  bulan: Date
  onBulan: (n: number) => void
  tasks: Tugas[]
  hariIni: Date
  minggu: Date
  onPilih: (d: Date) => void
}

export default function MiniCalendar({ bulan, onBulan, tasks, hariIni, minggu, onPilih }: MiniCalendarProps) {
  const tahun: number = bulan.getFullYear()
  const bln: number = bulan.getMonth()
  const offset: number = (new Date(tahun, bln, 1).getDay() + 6) % 7
  const jumlah: number = new Date(tahun, bln + 1, 0).getDate()
  const sel: (Date | null)[] = [
    ...Array<null>(offset).fill(null),
    ...Array.from({ length: jumlah }, (_, i) => new Date(tahun, bln, i + 1)),
  ]
  const adaDeadline = new Set<string>(tasks.filter((t) => !t.selesai).map((t) => t.deadline))
  const awalMinggu = toISO(minggu)
  const akhirMinggu = toISO(addDays(minggu, 6))

  return (
    <section className="box mini">
      <div className="mini-head">
        <strong>{bulan.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</strong>
        <div>
          <button className="panah" onClick={() => onBulan(-1)} aria-label="Bulan sebelumnya">‹</button>
          <button className="panah" onClick={() => onBulan(1)} aria-label="Bulan berikutnya">›</button>
        </div>
      </div>
      <div className="mini-grid">
        {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((h, i) => <b key={i}>{h}</b>)}
        {sel.map((d, i) => {
          if (!d) return <span key={i} />
          const iso = toISO(d)
          const kelas = ['hari',
            iso === toISO(hariIni) ? 'ini' : '',
            iso >= awalMinggu && iso <= akhirMinggu ? 'dlm' : '',
            adaDeadline.has(iso) ? 'dot' : ''].join(' ')
          return <button key={i} className={kelas} onClick={() => onPilih(d)}>{d.getDate()}</button>
        })}
      </div>
    </section>
  )
}
