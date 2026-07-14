# Plan: Fix Team Photo Face Centering

## Context
The org chart team section uses 7 individual pre-cropped PNG files sourced from a composite image (`Profil_Lembaga_Inkubator_Solo_Technopark_2026-1.png`). The crops were generated with approximate face-center coordinates, but several are off:

| Photo | Problem |
|---|---|
| `team_yuziz.png` | Face shifted too far LEFT — large empty space on right |
| `team_abednego.png` | Face shifted too far RIGHT — large empty space on left |
| `team_prasetyo.png` | Face in top-LEFT corner — empty space right + bottom |
| `team_veronika.png` | Face shifted too far LEFT — large empty space on right |
| `team_susilo.png` | ✅ Reference — correct |
| `team_ridho.png` | ✅ Good |
| `team_budiharto.png` | ✅ Acceptable |

## Root Cause
The original crop `cx` (horizontal center) values were estimated from visual inspection of the 1920×1080 composite image. The actual face centers measured from the output crops are:

- **Yuziz**: face at x≈95 in 360px frame → source face x≈1473 (crop was centered at x=1558, off by ~85px right)
- **Abednego**: face at x≈230 in 360px frame → source face x≈405 (crop was centered at x=355, off by ~50px left)
- **Prasetyo**: face at x≈60, y≈70 in 300px frame → source face x≈700, y≈645 (crop centered at x=790 cy=725, off by ~90px right and ~80px low)
- **Veronika**: face at x≈90, y≈80 in 300px frame → source face x≈1155, y≈650 (crop centered at x=1215, off by ~60px right)

## Implementation

### Step 1 — Re-run the Node.js PNG crop script
Use the same built-in Node.js approach (no external deps) to re-crop **only the 4 affected files** from `src/imports/Profil_Lembaga_Inkubator_Solo_Technopark_2026-1.png`.

Corrected crop centers (cx, cy, size):

```
team_yuziz.png     → cx=1473, cy=210, size=360   (x corrected: 1558→1473)
team_abednego.png  → cx=405,  cy=210, size=360   (x corrected: 355→405)
team_prasetyo.png  → cx=700,  cy=690, size=300   (x: 790→700, cy: 725→690)
team_veronika.png  → cx=1155, cy=695, size=300   (x: 1215→1155, cy: 720→695)
```

Keep unchanged:
```
team_susilo.png    → cx=960,  cy=210, size=380   (reference — no change)
team_ridho.png     → cx=261,  cy=720, size=300   (no change)
team_budiharto.png → cx=1689, cy=745, size=300   (no change)
```

### Step 2 — Verify visually
Read each regenerated PNG through the Read tool to confirm wajah berada di tengah frame sebelum selesai.

### Step 3 — No App.tsx changes needed
The imports already point to `team_*.png` files. The CSS uses `object-cover object-top` which works correctly once the crops are centered. No code changes required.

## Files Modified
- `src/imports/team_yuziz.png` — re-cropped
- `src/imports/team_abednego.png` — re-cropped
- `src/imports/team_prasetyo.png` — re-cropped
- `src/imports/team_veronika.png` — re-cropped

## Verification
After re-cropping, read each PNG via the Read tool and confirm:
- Face is horizontally centered in the frame
- Head is visible at the top (~10–20% padding above head)
- Shoulders/chest visible at bottom
- Consistent with `team_susilo.png` as the reference
