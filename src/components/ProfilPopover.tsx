import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import Button from './Button'
import type { Profil } from '../types'

interface ProfilPopoverProps {
  profil: Profil
  onSimpan: (profil: Profil) => void
  onTutup: () => void
}

export default function ProfilPopover({ profil, onSimpan, onTutup }: ProfilPopoverProps) {
  const [edit, setEdit] = useState<boolean>(false) // mode lihat / mode edit
  const [form, setForm] = useState<Profil>(profil)

  const ubah = (e: ChangeEvent<HTMLInputElement>): void =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const simpan = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    // kolom yang dikosongkan tidak menimpa data lama
    onSimpan({ nama: form.nama.trim() || profil.nama, nim: form.nim.trim() || profil.nim })
    setEdit(false)
  }

  return (
    <>
      <div className="pop-latar" onClick={onTutup} />
      <div className="profil-pop" role="dialog" aria-label="Profil">
        {edit ? (
          <form onSubmit={simpan}>
            <input name="nama" aria-label="Nama" placeholder="Nama lengkap" value={form.nama} onChange={ubah} autoFocus />
            <input name="nim" aria-label="NIM" placeholder="NIM" value={form.nim} onChange={ubah} />
            <div className="pr-aksi">
              <Button type="button" variant="ghost" onClick={() => setEdit(false)}>Batal</Button>
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        ) : (
          <>
            <div className="pr">
              <span className="pa">{profil.nama.charAt(0)}</span>
              <div>
                <strong>{profil.nama}</strong>
                <small>{profil.nim}</small>
              </div>
            </div>
            <div className="pr-aksi">
              <Button variant="ghost" onClick={() => { setForm(profil); setEdit(true) }}>Edit</Button>
              <Button variant="ghost" onClick={onTutup}>Tutup</Button>
            </div>
          </>
        )}
      </div>
    </>
  )
}
