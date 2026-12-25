// Some Windows PCs (Smart App Control / Application Control) block Next.js's native compiler
// (next-swc.win32-x64-msvc.node). Next.js then falls back to its WebAssembly compiler, which it
// looks for in node_modules/next/wasm/. This copies the installed @next/swc-wasm-nodejs there.
// It is harmless on machines where the native compiler works.
import { cpSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const src = join('node_modules', '@next', 'swc-wasm-nodejs')
const dest = join('node_modules', 'next', 'wasm', '@next', 'swc-wasm-nodejs')
if (existsSync(src) && !existsSync(join(dest, 'wasm.js'))) {
  cpSync(src, dest, { recursive: true })
  console.log('Copied the Next.js WebAssembly compiler into place.')
}
