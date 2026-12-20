# Disegno del nuovo sito Fenix UI

Approvato da Amine il 20/12/2026. È il modello da cui nasce il sito, non fa parte del prodotto.

- Versione online, privata: https://claude.ai/artifact/AY1W3fox1h2oF442xi7o1n
- Anteprima della parete: https://claude.ai/artifact/WAbGjTGcouUs3KVkd3NuL4

Qui ci sono solo i file scritti per il disegno. I pezzi di Fenix si installano dal registro pubblico:

```
npm install
npx shadcn@latest add -y -o @fenix-ui/base @fenix-ui/liquid-glass @fenix-ui/theme-script @fenix-ui/palette @fenix-ui/segmented-control @fenix-ui/select @fenix-ui/switch @fenix-ui/drawer @fenix-ui/dialog @fenix-ui/tabs @fenix-ui/accordion @fenix-ui/alert @fenix-ui/alert-dialog @fenix-ui/empty @fenix-ui/kbd @fenix-ui/input @fenix-ui/toast @fenix-ui/command @fenix-ui/calendar @fenix-ui/otp-input @fenix-ui/stepper @fenix-ui/file-tree @fenix-ui/slider @fenix-ui/rating @fenix-ui/number-input @fenix-ui/card-controls @fenix-ui/product-card @fenix-ui/prompt-input @fenix-ui/podcast-player @fenix-ui/glass-now-playing @fenix-ui/glass-photo-card @fenix-ui/glass-control-center @fenix-ui/glass-widgets @fenix-ui/glass-dock @fenix-ui/parcel-loader @fenix-ui/calendar-loader @fenix-ui/balance-loader @fenix-ui/route-loader
npm run build
```

`sh scripts/artifact.sh` prepara in `site/` le pagine dell'artefatto. `node scripts/drive.mjs scripts/site.mjs 1440 820` le usa con click veri in un Chrome senza finestra; salva le immagini in `shots/`, da creare prima.
