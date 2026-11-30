import TaskCard from './TaskCard'
import type { Tugas } from '../types'

interface DayColumnProps {
  tanggal: Date
  adalahHariIni: boolean
  tasks: Tugas[]
  onToggle: (id: number) => void
  onHapus: (id: number) => void
  onEdit: (id: number) => void
}

export default function DayColumn({ tanggal, adalahHariIni, tasks, onToggle, onHapus, onEdit }: DayColumnProps) {
  return (
    <div className="day">
      <div className={`day-head ${adalahHariIni ? 'now' : ''}`}>
        <small>{tanggal.toLocaleDateString('id-ID', { weekday: 'short' })}</small>
        <strong>{tanggal.getDate()}</strong>
      </div>
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} onToggle={onToggle} onHapus={onHapus} onEdit={onEdit} />
      ))}
    </div>
  )
}
