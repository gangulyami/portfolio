# Designing for Minds
A responsive, static multi-page learning site based on BehSci.pdf.

## Run
Open index.html in a modern browser for a quick preview; for shared progress between separate pages use a local HTTP server (python -m http.server 8000) or GitHub Pages.

## Publish
Extract this ZIP and upload all contents (including assets folder) to a GitHub repository. In Settings > Pages, deploy from the branch and root directory. Open the published URL. No build step, dependency installation, backend or account required.

## Privacy
Progress, quiz answers, bingo marks, lab observations and reflection are saved in localStorage for the current browser/origin. No analytics, tracking, data uploads or cross-device sync. Reset progress clears the saved learning state. The notes download is a plain text export, not a restorable save file.

## Content
The original deck's illustrations and concepts are adapted, including all 25 OTT scenarios. Added examples and simulations are educational, not controlled experiments; the original wording is occasionally qualified for precision. The reading list follows the source deck.

## Sharing
Complete all six learning chapters and open the debrief to unlock the achievement card. Share sheet support depends on the browser/app; PNG and SVG downloads and copyable captions are available as alternatives. The shared URL always points to the start of the published site, without progress, scores or notes. Public HTTPS hosting is required for native sharing and clipboard features.

The included assets/social-preview.png is a generic link preview (not a completion claim). For reliable previews on social platforms, replace `assets/social-preview.png` in each HTML file's `og:image` meta tag with its full published HTTPS URL, e.g. `https://YOUR-USERNAME.github.io/YOUR-REPO/assets/social-preview.png`. Use the actual deployment URL; the example is not a live link. For the standalone edition, host this PNG alongside it in an assets folder or set og:image to its absolute public URL. Preview behavior and caching are controlled by the social platforms.

## Interaction update
Guided lab sequence A → B → comparison; resume unfinished chapters; updated typography and responsive action hierarchy. Existing browser progress uses the same storage key.

### Optional sound effects
Original, synthesised Web Audio cues play only in response to game actions. Correct answers use a gentle rising chime; incorrect answers use a soft descending pair. The Lizard and Owl use stylised gecko chirps and double hoots followed by answer feedback. Reveals, Bingo lines and lab transitions have distinct non-judgmental cues. The speaker toggle next to Reset Bias remembers the visitor's sound preference independently of learning progress. No audio downloads, external dependencies or background music are needed. Audio may be unavailable in some embedded browsers or device sound settings; visual feedback remains intact.

### Audio reliability update
Upload the entire folder, including assets/sounds. Original synthesised WAV files play directly from answer clicks, with Web Audio fallback. Character cards include optional sound previews. Header controls are present in each HTML page, and versioned script/style URLs help avoid stale caches.
