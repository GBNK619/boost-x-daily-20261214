# Strategy — Boost X Daily 20261214

## Selection rationale

- The bounty pool floor for this instance is post id `2130763312912814529`;
  only @makefunai posts at or above that floor are eligible.
- The four chosen posts are the newest eligible pool posts, taken in
  newest-first package order:
  1. `2131609664681083027` — Swipefast checkout builder spotlight.
  2. `2131610038150340724` — thread reply under Post 1 (bring-entrants
     bounty invitation).
  3. `2131489503575740727` — WalletFeed builder spotlight.
  4. `2131489818538557641` — thread reply under Post 3 (token launch radar
     bounty invitation).
- Newest posts have the longest remaining runway before results on
  30 Dec 2026 06:00 WIB, so engagement has the most time to accumulate.
- The mix pairs two concrete builder stories (real products with revenue
  figures) with two open bounty invitations, which gives each quote post a
  distinct, specific angle instead of four near-identical boosts.
- Commentary for every quote post is freshly written for this instance;
  wording from earlier Boost X packages is not reused (the platform refuses
  reused text within 30 days).

## Checklist

- [x] Re-verify bounty requirements (fee, status, floor post) at build time.
- [x] Fetch this instance's play code; never reuse an earlier instance's code.
- [x] Pick 4 eligible pool posts at/above the floor, newest first.
- [x] Write fresh quote-post commentary for each pool post (`POST_TEXT.md`).
- [x] Build the 9:16 video with the official end card and referral code.
- [ ] Gideon quote-posts all 4 pool posts from @FateValentineID, video on
      Post 1 only, and likes each original pool post.
- [ ] Gideon sends the 4 quote-post URLs before 16 Dec 2026 03:00 WIB.
- [ ] Verify each quote-post URL (author, quoted pool post, play code,
      bounty link) before entering it into `POSTS.json`.
- [ ] Fill `POSTS.json`, re-run checks, push, and submit before entries
      close at 16 Dec 2026 03:00 WIB.
- [ ] Keep quote posts and likes public until 30 Dec 2026 06:00 WIB.

## Scoring

Each boosted pool post scores **2× reposts + 2× quotes + likes** from the
engagement it receives. This entry guarantees one quote and one like per
pool post; the upside comes from other accounts reposting, quoting, or
liking the pool posts after seeing the boosts. Specific, genuine commentary
and the attached video on Post 1 are there to make that follow-on engagement
more likely than a bare repost would.

## Risks

- **Missed posting window:** if the 4 quote-post URLs do not arrive before
  16 Dec 2026 03:00 WIB, the entry cannot be submitted — earlier daily
  instances lapsed exactly this way. Mitigation: package is ready at open,
  with exact copy-paste texts.
- **Edited or truncated text:** changing the quote text risks dropping the
  play code or bounty link that ties the post to this entry. Mitigation:
  paste unedited from `POST_TEXT.md`.
- **Like on the wrong post:** liking the quote post instead of the original
  @makefunai pool post would not count. Mitigation: instructions call this
  out explicitly.
- **Early deletion:** deleting a quote post or removing a like before
  results (30 Dec 2026 06:00 WIB) forfeits that post's contribution.
- **Reused wording:** repeating commentary from a previous day's package is
  refused. Mitigation: all four texts were written fresh for these posts.
- **Placeholder submission:** `POSTS.json` ships with a placeholder URL and
  must only be replaced with verified live quote-post URLs; never submit
  the placeholder.
