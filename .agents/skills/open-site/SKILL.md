---
name: open-site
description: Turn the sample studio homepage into the owner's own site. Fits the name, colors, copy, works, process, form answers, contact details, tab titles and share image to the business, connects database and storage, copies the works, drawings, photos and texts into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their business details, asks to fit the site to their business, connect a database or storage, edit the homepage in the admin, receive real consultations, or asks why the admin is closed or an inquiry did not arrive.
---

# Open the site

The tables, migration and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and a consultation
stays in the visitor's own browser. This skill makes that sample the owner's site, then moves
it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 사업체에 맞게 바꿔 줘": fit the site first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` succeeds with 0 new works (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-site/content.ts`. Note what is filled in, what is blank and what still says
   HALFLIGHT or a placeholder. If the site is already live, change it in the admin instead of
   the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank lines,
   details for the footer (대표, 사업자등록번호, 면허와 등록 번호), drawings and photos of
   finished works if they have any, and the admin login email and password (step 9). Do not
   ask again for what was given. If the owner says to decide or leaves something open, keep
   the sample there and list it at the end. Keep working on what is already known.
3. **Fit the site to the business.** Change every place in the table below, then open the
   home, one work, `/process` and `/contact` at 1440px and 390px.
   `grep -rn "HALFLIGHT" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the site
   copied in, and switched to receive real consultations at the end. The setup message or a
   request to connect is the approval for the remaining steps, migration included: go on
   without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the site.** Run `pnpm seed:site`. It uploads every photo the sample uses in two
   sizes and registers the works, company details, first screen, process steps and form
   answers. It never overwrites what the owner saved.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
9. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one work and the form with what you
    checked in step 3 (or the sample). Send one test consultation with a photo, find it in the
    admin, then delete it. Confirm how long inquiries are kept and match `consent` in
    `src/lib/site/copy.ts`. Run `pnpm run validate` and `pnpm test`, commit, push, publish and
    open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, reviews, awards, licence
numbers, prices, construction periods or warranty terms; leave out what is unknown and list
it at the end.

| What | Where |
| --- | --- |
| Name, contact, address, opening hours, area, business and licence numbers | `company` in `src/lib/sample-site/content.ts`. Empty `email`, `hours` and `license` are not shown. |
| The very large name and the sentence under it | `hero.title` (up to 16 letters; from about five letters it fills the width, and an English name suits it best) and `hero.body` in the same file |
| Works | `works` in the same file. Replace the sample works; do not mix them with real ones. `space` must be one of `choices.spaces`. |
| Drawings and photos of one place | `photos` of a work and `hero.stages`: the first three are compared by sliding, in the order drawing, construction, finished, and must be taken from the same spot. Two photos also work. Without a drawing use a photo from before and name it 공사 전. Later photos follow below. |
| Photo files | Put originals in `{place}/{plan,during,after,detail}.png` and run `node scripts/photos.mjs <folder>`; it writes `public/site/`. Set each photo's real width and height. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Process steps, form answers, sizes that split the works list | `steps` and `choices` in the same file |
| Price note, menu, field names, consent | `src/lib/site/copy.ts`. Write a price only when the owner gave one, in `price`. |
| Tab titles and search description | `src/lib/seo/site-config.ts` |
| Colours | The `:root` block under "스튜디오의 색" in `src/app/globals.css`, `themeColor` in `src/app/layout.tsx`, `src/app/manifest.ts`, and `PAPER` and `INK` in `scripts/photos.mjs` (then make the drawings again). Keep text contrast at 4.5:1 or more. |
| Large English type | The `@fontsource-variable` package imported in `src/app/layout.tsx` and `.storybook/preview.tsx`, and `--font-studio` |
| Admin mark, tab icon | `src/lib/components/brand-mark.tsx`, `docs/brand/icon.svg`, then `pnpm brand:icons docs/brand/icon.svg` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:site` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any work is registered. |
| "아직 업체 정보를 넣지 않았어요" after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 7, then switch again. |
| A rerun did not change something | Intended: saved details and existing works are never overwritten, and deleted works stay deleted. Edit them in the admin. |
| An inquiry arrives without photos | The inquiry is saved before its photos on purpose. Check the storage binding; the visitor was told how many photos failed. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- Give the full admin address and say where things are: 문의 for consultations, 작업 for
  drawings and photos, 업체 정보와 화면 for everything else, including the answers visitors
  choose in the form.
- New inquiries do not send a message anywhere. The owner opens 문의 to see them.
- Sample works are made up and their photos are AI-made. Replace or hide them before
  customers visit.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-site` to change a live site. Use the admin.
- Do not delete `src/lib/sample-site` or `public/site`: tests, stories and the seed use them.
