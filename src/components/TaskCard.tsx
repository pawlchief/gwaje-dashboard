import { useState } from 'react'
import Badge from './Badge'
import Button from './Button'
import { formatTanggal, statusDeadline, statusTugas } from '../utils'
import type { Tugas } from '../types'

interface TaskCardProps {
  task: Tugas
  tampilTanggal?: boolean
  onToggle: (id: number) => void
  onHapus: (id: number) => void
  onEdit: (id: number) => void
}

export default function TaskCard({ task, tampilTanggal = false, onToggle, onHapus, onEdit }: TaskCardProps) {
  const [buka, setBuka] = useState<boolean>(false) // state lokal: tampil/sembunyi catatan
  const status = statusDeadline(task) // menentukan warna kartu

  return (
    <article className={`card status-${status.kelas}`}>
      <div className="card-main">
        <input type="checkbox" checked={task.selesai} onChange={() => onToggle(task.id)} aria-label={`Tandai ${task.judul} selesai`} />
        <div className="card-text">
          <h3>{task.judul}</h3>
          <p>{task.matkul}{tampilTanggal && ` · ${formatTanggal(task.deadline)}`}</p>
          <div className="card-badges">
            <Badge tone={task.selesai ? 'selesai' : 'belum'}>{statusTugas(task)}</Badge>
            {!task.selesai && <Badge tone={status.kelas}>{status.label}</Badge>}
          </div>
        </div>
      </div>
      <div className="card-actions">
        {task.catatan && (
          <Button variant="ghost" onClick={() => setBuka(!buka)}>{buka ? 'Tutup' : 'Catatan'}</Button>
        )}
        <Button variant="ghost" onClick={() => onEdit(task.id)}>Edit</Button>
        <Button variant="danger" onClick={() => onHapus(task.id)}>Hapus</Button>
      </div>
      {buka && <p className="note">{task.catatan}</p>}
    </article>
  )
}
