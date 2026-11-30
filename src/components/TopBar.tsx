import Button from './Button'
import { NAMA_APP } from '../config'

interface TopBarProps {
  query: string
  onQuery: (nilai: string) => void
  matkul: string
  onMatkul: (nilai: string) => void
  daftarMatkul: string[]
  onTambah: () => void
}

export default function TopBar({ query, onQuery, matkul, onMatkul, daftarMatkul, onTambah }: TopBarProps) {
  return (
    <header className="topbar" id="top">
      <div className="brand">{NAMA_APP} <span>과제</span></div>
      <input type="search" aria-label="Cari tugas" placeholder="Cari tugas atau mata kuliah" value={query} onChange={(e) => onQuery(e.target.value)} />
      <select aria-label="Filter mata kuliah" value={matkul} onChange={(e) => onMatkul(e.target.value)}>
        <option value="semua">Semua mata kuliah</option>
        {daftarMatkul.map((m) => <option key={m} value={m}>{m}</option>)}
      </select>
      <Button onClick={onTambah}>+ Buat Tugas</Button>
    </header>
  )
}
