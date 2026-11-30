import DayColumn from './DayColumn'
import Button from './Button'
import { toISO, addDays } from '../utils'
import type { Tugas } from '../types'

interface WeekViewProps {
  minggu: Date
  tasks: Tugas[]
  hariIni: Date
  onGeser: (n: number) => void
  onHariIni: () => void
  onToggle: (id: number) => void
  onHapus: (id: number) => void
  onEdit: (id: number) => void
}

export default function WeekView({ minggu, tasks, hariIni, onGeser, onHariIni, onToggle, onHapus, onEdit }: WeekViewProps) {
  const hari: Date[] = Array.from({ length: 7 }, (_, i) => addDays(minggu, i))
  const judul: string =
    minggu.toLocaleDateString('id-ID', { day: 'numeric', month: 'long' }) + ' – ' +
    hari[6].toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <section className="week">
      <div className="week-head">
        <h2>{judul}</h2>
        <Button variant="ghost" onClick={onHariIni}>Hari ini</Button>
        <button className="panah" onClick={() => onGeser(-1)} aria-label="Minggu sebelumnya">‹</button>
        <button className="panah" onClick={() => onGeser(1)} aria-label="Minggu berikutnya">›</button>
      </div>
      <div className="week-scroll">
        <div className="week-grid">
          {hari.map((d) => (
            <DayColumn
              key={toISO(d)}
              tanggal={d}
              adalahHariIni={toISO(d) === toISO(hariIni)}
              tasks={tasks.filter((t) => t.deadline === toISO(d))}
              onToggle={onToggle}
              onHapus={onHapus}
              onEdit={onEdit}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
