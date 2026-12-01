# AZONE DOWNLOAD V1

Based on Prism (MIT); retain LICENSE and third-party notices.

Windows first. Existing Rust engine and Hugging Face integration remain intact. AZONE model shortcuts search Hunyuan3D, TripoSG and TripoSR. Download only resources authorized by their providers; gated models require valid access.

## Build Windows

Install Node 24, stable Rust and Visual Studio C++ build tools. Run:

```powershell
npm ci --prefix app
npm ci --prefix extension
npm run build --prefix extension
npm run test --prefix app
npm run typecheck --prefix app
cd app
npm run tauri:build -- --bundles nsis
```

## Remaining work

- Verify Windows installer and browser integration; internal identifiers and upstream update configuration are not yet isolated.
- Replace branding assets and review all localized labels.
- Implement authorized CivitAI and ModelScope adapters, local model inventory and Gun Zone export workflow.
- Do not publish until build, update isolation and runtime tests pass.
