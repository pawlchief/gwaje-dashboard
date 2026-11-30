import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import Button from './Button'
import { toISO } from '../utils'
import type { DataTugas, Tugas } from '../types'

interface TaskFormProps {
  awal: Tugas | null // null = tambah tugas baru, berisi tugas = mode edit
  daftarMatkul: string[]
  onSimpan: (data: DataTugas) => void
  onTutup: () => void
}

export default function TaskForm({ awal, daftarMatkul, onSimpan, onTutup }: TaskFormProps) {
  const [form, setForm] = useState<DataTugas>(
    awal
      ? { judul: awal.judul, matkul: awal.matkul, deadline: awal.deadline, catatan: awal.catatan }
      : { judul: '', matkul: '', deadline: toISO(new Date()), catatan: '' }
  )
  const [error, setError] = useState<string>('')

  const ubah = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const kirim = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    if (!form.judul.trim() || !form.matkul.trim() || !form.deadline) {
      setError('Isi judul, mata kuliah, dan deadline dulu.')
      return
    }
    onSimpan({ ...form, judul: form.judul.trim(), matkul: form.matkul.trim() })
    onTutup()
  }

  return (
    <div className="modal-latar" onClick={onTutup}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={kirim}>
        <h2>{awal ? 'Edit tugas' : 'Buat tugas'}</h2>
        <input name="judul" aria-label="Judul tugas" placeholder="Judul tugas" value={form.judul} onChange={ubah} autoFocus />
        <input name="matkul" aria-label="Mata kuliah" list="daftar-matkul" placeholder="Mata kuliah" value={form.matkul} onChange={ubah} />
        <datalist id="daftar-matkul">
          {daftarMatkul.map((m) => <option key={m} value={m} />)}
        </datalist>
        <input name="deadline" aria-label="Deadline" type="date" value={form.deadline} onChange={ubah} />
        <textarea name="catatan" aria-label="Catatan" placeholder="Catatan (opsional)" rows={2} value={form.catatan} onChange={ubah} />
        {error && <p className="error">{error}</p>}
        <div className="modal-aksi">
          <Button type="button" variant="ghost" onClick={onTutup}>Batal</Button>
          <Button type="submit">{awal ? 'Simpan perubahan' : 'Simpan tugas'}</Button>
        </div>
      </form>
    </div>
  )
}
