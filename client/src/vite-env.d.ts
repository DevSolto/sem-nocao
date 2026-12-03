/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL do WebSocket do servidor, ex.: wss://sem-nocao.onrender.com/ws */
  readonly VITE_WS_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
