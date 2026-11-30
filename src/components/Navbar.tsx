import { useState } from 'react'
import ProfilPopover from './ProfilPopover'
import type { Profil, Tampilan } from '../types'

interface IkonProps {
  d: string
}

const Ikon = ({ d }: IkonProps) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

interface MenuItem {
  id: Tampilan
  label: string
  d: string
}

const MENU: MenuItem[] = [
  { id: 'minggu', label: 'Kalender mingguan', d: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z' },
  { id: 'daftar', label: 'Daftar tugas', d: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01' },
  { id: 'terlambat', label: 'Terlambat', d: 'M12 7v5l3 3M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z' },
  { id: 'selesai', label: 'Selesai', d: 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3' },
    { id: 'tentang', label: 'Tentang proyek', d: 'M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z' },
]

interface NavbarProps {
  view: Tampilan
  onView: (v: Tampilan) => void
  jumlahTerlambat: number
  profil: Profil
  onSimpanProfil: (p: Profil) => void
}

export default function Navbar({ view, onView, jumlahTerlambat, profil, onSimpanProfil }: NavbarProps) {
  const [profilBuka, setProfilBuka] = useState<boolean>(false)

  return (
    <>
      <aside className="rail">
        <a href="#top" className="rail-logo" aria-label="Gwaje">과</a>
        {MENU.map((m) => (
          <button key={m.id} className={view === m.id ? 'on' : ''} title={m.label} aria-label={m.label} onClick={() => onView(m.id)}>
            <Ikon d={m.d} />
            {m.id === 'terlambat' && jumlahTerlambat > 0 && <span className="lencana">{jumlahTerlambat}</span>}
          </button>
        ))}
        <button className="profil" title="Profil" aria-label="Profil" onClick={() => setProfilBuka(!profilBuka)}>
          {profil.nama.charAt(0)}
        </button>
      </aside>
      {profilBuka && (
        <ProfilPopover profil={profil} onSimpan={onSimpanProfil} onTutup={() => setProfilBuka(false)} />
      )}
    </>
  )
}
