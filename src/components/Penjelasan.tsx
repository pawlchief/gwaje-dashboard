import pkg from '../../package.json'
import { NAMA_APP, VERSI_APP } from '../config'

// Generics: Record<K, V> = objek dengan kunci bertipe K dan nilai bertipe V
type DaftarPaket = Record<string, string>

interface BarisPaket {
  nama: string
  versi: string
  arti: string
}

const jelaskanVersi = (v: string): string => {
  if (v.startsWith('^')) return 'minor dan patch boleh naik, major tetap'
  if (v.startsWith('~')) return 'hanya patch yang boleh naik'
  return 'versi dikunci persis'
}

// Data dibaca langsung dari package.json, jadi tabel selalu sama dengan isi proyek
const keBaris = (paket: DaftarPaket): BarisPaket[] =>
  Object.entries(paket).map(([nama, versi]) => ({ nama, versi, arti: jelaskanVersi(versi) }))

interface ContohTipe {
  fitur: string
  contoh: string
  file: string
}

const CONTOH_TIPE: ContohTipe[] = [
  { fitur: 'Primitive types', contoh: 'judul: string, id: number, selesai: boolean', file: 'types.ts' },
  { fitur: 'Array', contoh: 'tasks: Tugas[]', file: 'App.tsx' },
  { fitur: 'Interface', contoh: 'interface Tugas { ... }', file: 'types.ts' },
  { fitur: 'Type alias dan union', contoh: "type StatusTugas = 'Belum Selesai' | 'Selesai'", file: 'types.ts' },
  { fitur: 'Generics', contoh: 'muatDariStorage<T>(kunci, awal: T): T', file: 'utils.ts' },
]

function TabelPaket({ judul, paket }: { judul: string; paket: BarisPaket[] }) {
  return (
    <div className="tabel-wrap">
      <table>
        <caption>{judul}</caption>
        <thead><tr><th>Paket</th><th>Versi di package.json</th><th>Artinya</th></tr></thead>
        <tbody>
          {paket.map((p) => (
            <tr key={p.nama}><td><code>{p.nama}</code></td><td><code>{p.versi}</code></td><td>{p.arti}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Penjelasan() {
  return (
    <section className="tentang" aria-labelledby="judul-tentang">
      <div className="panel-head"><h2 id="judul-tentang">Tentang proyek ini</h2></div>
      <p className="muted">Penjelasan singkat tentang alat yang dipakai pada Tugas Pertemuan 6.</p>

      <details open>
        <summary>Compiler, transpiler, dan bundler</summary>
        <ul>
          <li><b>Compiler</b> (<code>tsc</code>): memeriksa tipe TypeScript dan melaporkan error sebelum aplikasi jalan. Di proyek ini <code>tsc</code> hanya mengecek (<code>noEmit</code>), tidak menghasilkan file.</li>
          <li><b>Transpiler</b> (esbuild di dalam Vite): mengubah <code>.ts</code> dan <code>.tsx</code> menjadi JavaScript biasa yang dimengerti browser, dengan membuang tipe dan menerjemahkan JSX.</li>
          <li><b>Bundler</b> (Rollup di dalam Vite saat build): menggabungkan banyak file modul beserta dependency-nya menjadi sedikit file di folder <code>dist</code>, lalu memperkecil ukurannya.</li>
        </ul>
        <pre>{`src/*.tsx  ->  tsc (cek tipe)  ->  esbuild (jadi JS)  ->  Rollup (gabung + kecilkan)  ->  dist/`}</pre>
      </details>

      <details>
        <summary>Git dan GitHub</summary>
        <p>Git mencatat riwayat perubahan kode, dan GitHub menyimpan repository itu secara online. Alur yang dipakai pada proyek ini:</p>
        <ul>
          <li><b>Commit</b>: menyimpan satu perubahan dengan pesan yang jelas.</li>
          <li><b>Branch</b>: cabang terpisah untuk mengerjakan fitur tanpa mengganggu <code>main</code>.</li>
          <li><b>Merge</b>: menggabungkan branch ke <code>main</code>. Kalau dua branch mengubah baris yang sama, terjadi <b>merge conflict</b> yang diselesaikan manual.</li>
          <li><b>Push dan pull</b>: mengirim commit ke GitHub, dan mengambil perubahan terbaru dari GitHub.</li>
          <li><b>Pull Request</b>: permintaan menggabungkan branch lewat GitHub agar perubahan bisa ditinjau dulu.</li>
          <li><b>.gitignore</b>: daftar file yang tidak ikut diunggah, yaitu <code>node_modules</code>, <code>dist</code>, dan <code>.env</code>.</li>
        </ul>
      </details>

      <details>
        <summary>npm dan package.json</summary>
        <p>npm mengunduh dan mengatur paket yang dibutuhkan. Daftarnya ada di <code>package.json</code>, dan versi persisnya dikunci di <code>package-lock.json</code>. Script yang tersedia: <code>npm run dev</code>, <code>build</code>, <code>preview</code>, dan <code>typecheck</code>.</p>
        <p><b>dependencies</b> dibutuhkan aplikasi saat berjalan. <b>devDependencies</b> hanya dipakai saat pengembangan dan build.</p>
        <TabelPaket judul="dependencies" paket={keBaris(pkg.dependencies)} />
        <TabelPaket judul="devDependencies" paket={keBaris(pkg.devDependencies)} />
        <p><b>Semantic versioning</b> berbentuk MAJOR.MINOR.PATCH. Major naik jika ada perubahan yang tidak kompatibel, minor jika ada fitur baru yang tetap kompatibel, dan patch untuk perbaikan bug.</p>
      </details>

      <details>
        <summary>TypeScript</summary>
        <p>TypeScript menambahkan tipe pada JavaScript sehingga kesalahan data ketahuan saat menulis kode. Contoh di proyek ini:</p>
        <div className="tabel-wrap">
          <table>
            <thead><tr><th>Fitur</th><th>Contoh</th><th>File</th></tr></thead>
            <tbody>
              {CONTOH_TIPE.map((c) => (
                <tr key={c.fitur}><td>{c.fitur}</td><td><code>{c.contoh}</code></td><td><code>{c.file}</code></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <details>
        <summary>Vite</summary>
        <p>Vite adalah alat build dan server pengembangan. Saat <code>npm run dev</code>, Vite menyajikan file per modul sehingga cepat dan langsung ter-refresh saat disimpan. Saat <code>npm run build</code>, Vite membundel semuanya ke folder <code>dist</code>. Pengaturan <code>base: './'</code> membuat hasil build bisa ditaruh di sub-folder website pribadi.</p>
      </details>

      <details>
        <summary>Environment variables</summary>
        <p>Konfigurasi disimpan di file <code>.env</code> dan tidak diunggah ke GitHub. Contoh isinya ada di <code>.env.example</code>. Vite hanya membaca variabel berawalan <code>VITE_</code>, dan nilainya ikut terlihat di browser, jadi <b>jangan</b> mengisi password atau API key di sana.</p>
        <p>Nilai yang dibaca aplikasi ini sekarang: <code>VITE_APP_NAME</code> = <b>{NAMA_APP}</b> dan <code>VITE_APP_VERSION</code> = <b>{VERSI_APP}</b>.</p>
      </details>
    </section>
  )
}