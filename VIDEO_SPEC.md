# Video spec — boost-x-daily-20261214.mp4

## Output

- File: `video/boost-x-daily-20261214.mp4`
- 1080×1920 (9:16), H.264 (`libx264`, `yuv420p`, `+faststart`), 30 fps,
  silent (no audio stream), 17.5 seconds total.
- Attached to Post 1 only (see `POST_TEXT.md`).

## Slides (3 s each, dark background, DejaVu Sans Bold)

1. **Title** — "Boost make.fun's newest posts on X" / "Boost X Daily 20261214"
2. **Jacob Pegs — Swipefast** — checkout for coaches and creators /
   "~$3.1K verified revenue in 30 days"
3. **Bring builders to the bounties** — earn USDC for bringing entrants to
   make.fun
4. **Phil Harrison — WalletFeed** — Apple Card to CSV and YNAB /
   "$500 MRR, first vibe coded app"
5. **Token launch radar bounty** — build the best launch dashboard /
   "Earn USDC on make.fun"

Text is large, centred, white on a near-black (`0x0b0b10`) background, kept
clear of the top and bottom edges so X's player chrome does not cover it.
Title slide is set at 78 px, pool-post slides at 64 px, line spacing 18 px.

## End card (2.5 s)

- Official card: https://make.fun/press/referral-card/9x16/makefun-card-9x16-transparent.webm
- Decoded as VP9 with alpha (`-c:v libvpx-vp9` placed before its `-i`,
  converted to `yuva420p`) and overlaid on the same dark background.
- Referral code `7f0qee22` drawn in dark bold text (64 px, `0x111111`) at
  x=235, y=1245, inside the card's white referral field, for the whole
  end-card segment.

## Recipe

One ffmpeg pass: a 15 s `color` source with five timed `drawtext` filters
(`/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf`, slide text supplied
via text files), the end-card WebM overlaid on a 2.5 s dark source with the
referral `drawtext` on top, the two segments concatenated, encoded
`libx264` (CRF 18, preset medium) / `yuv420p` / 30 fps with `+faststart`
and no audio.

## Verification

- `ffprobe` confirms 1080×1920, H.264, `yuv420p`, 30 fps, 17.500 s duration.
- Frames extracted at 1.5 s (title), 10.5 s (WalletFeed slide), and 16.5 s
  (end card) were viewed: slide text is legible and clear of the edges, and
  the referral code `7f0qee22` sits inside the white referral field.
