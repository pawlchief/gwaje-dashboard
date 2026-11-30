import { NAMA_APP, VERSI_APP } from '../config'
import type { Profil } from '../types'

interface FooterProps {
  profil: Profil
}

export default function Footer({ profil }: FooterProps) {
  return (
    <footer className="footer">
      {profil.nama} ({profil.nim}) &middot; {NAMA_APP} v{VERSI_APP} &middot; Tugas Pertemuan 6 (Git, npm, TypeScript, dan Vite)
    </footer>
  )
}
