import type { ReactNode } from 'react'
import TaskCard from './TaskCard'
import { urutkanBerdasarkan } from '../utils'
import type { Tugas } from '../types'

interface ListViewProps {
  judul: string
  kosong: string
  aksi?: ReactNode
  tasks: Tugas[]
  onToggle: (id: number) => void
  onHapus: (id: number) => void
  onEdit: (id: number) => void
}

// Dipakai untuk tampilan Daftar, Terlambat, dan Selesai
export default function ListView({ judul, kosong, aksi, tasks, onToggle, onHapus, onEdit }: ListViewProps) {
  // List rendering: urut dari deadline terdekat (memakai fungsi generik)
  const urut: Tugas[] = urutkanBerdasarkan(tasks, (t) => t.deadline)

  return (
    <section className="panel-daftar">
      <div className="panel-head">
        <h2>{judul} ({tasks.length})</h2>
        {aksi}
      </div>
      {/* Conditional rendering: pesan saat kosong */}
      {urut.length === 0 ? (
        <p className="empty">{kosong}</p>
      ) : (
        <div className="list">
          {urut.map((t) => (
            <TaskCard key={t.id} task={t} tampilTanggal onToggle={onToggle} onHapus={onHapus} onEdit={onEdit} />
          ))}
        </div>
      )}
    </section>
  )
}
