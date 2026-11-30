/// <reference types="vite/client" />

// Interface: mendefinisikan tipe variabel .env (hanya yang berawalan VITE_)
interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string
  readonly VITE_APP_VERSION?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
