# Tiny — Design Notes

**Status:** 29 November 2026. The Android and web interfaces were redesigned against the supplied Parently reference (§8.2): sage/lime palette, heavy sans display type, outlined sticker cards, register-first layouts and responsive card grids replacing the previous vertical stacks. Functional scope, i18n and backend behaviour are unchanged. Native-language review and physical-device/TalkBack verification remain operator/device gates.

## 1. References

- **REF-001:** https://www.framer.com/marketplace/templates/atelio-studio/ — visual personality reference only. Rendered page re-inspected 27 November 2026 (`artifacts/screenshots/ref-atelio-render.png`): cream field, oversized near-black display type, one cobalt primary action, asymmetric product specimen with hard offset shadow, yellow sticker and quiet logo rail. Limited licence; no source, illustrations, assets, copy or branding copied.
- **REF-002:** https://pass-web-dun.vercel.app/ — structural/storytelling reference only. Rendered page re-inspected 27 November 2026 (`artifacts/screenshots/ref-pass-render.png`): direct hero promise, bordered product specimen, numbered process rail, feature sections, final CTA and substantial footer. No copy or assets copied.

## 2. Product design principles

- Tiny means low requirements, not reduced capability.
- Phone-first, thumb-friendly and legible on small Android screens.
- Offline state and data safety are visible but not technical or alarming.
- The common classroom action (attendance) is fast and low-friction.
- Teacher workflows use plain, localized language and avoid dashboard overload.
- Parent communication is designed around SMS and shared/basic phones.
- Avoid stigmatizing colors/labels for pupil progress; use neutral, constructive labels.
- Avoid heavy imagery, autoplay video, remote fonts or large media.
- All features work with system font scaling, sufficient contrast and accessible semantics.
- Clearly label preview, mock and planned states. Never fake success.

## 3. Visual system implemented

- **Palette (current, 29 November 2026):** sage paper `#EEF3E3`, ink/outline `#15221B`, forest `#1F7A4F`, tomato `#E0603F`, cobalt `#2B5AA0`, lime `#CDE85A`. The earlier warm-paper palette was retired.
- **Type (current):** heavy system sans display (ExtraBold, negative tracking) and sans body. No remote font dependency.
- **Shape (current):** large rounded cards (14–34 dp / 14–28 px), 1.5 px ink outlines, hard 3 px offset “sticker” shadow with no blur, pill primary buttons.
- **Motifs:** original CSS/Compose doodles, dots, underline squiggles and a text-first Tiny mark. No third-party illustration or logo copied.
- **Android:** Compose Material 3 palette/typography/shapes; 48dp+ targets; labelled placeholders; mock/preview banners.
- **Landing page:** same palette/type; responsive desktop/tablet/phone; semantic sections; skip link; focus states; reduced-motion handling; no analytics/cookies.

### 3a. Browser companion

- Reuses the same sage/ink/forest/lime palette, heavy sans display headings and original Tiny mark.
- Desktop uses a persistent sidebar, topbar connectivity/sync state and two-column work areas.
- Mobile uses a bottom navigation bar plus a topbar Settings shortcut; cards and forms stack to one column.
- Attendance uses large, labelled present/absent/late controls with text and color; status is never color-only.
- The guardian simulator is a phone-shaped, clearly labelled synthetic SMS surface with a persistent DEMO notice.
- Large-text and reduced-motion toggles are implemented and persist with the local workspace.
- Playwright axe scan on Home reports **0 serious or critical** WCAG 2 A/AA violations at desktop and mobile widths.
- Evidence: `artifacts/web/desktop-chromium-home.png`, `desktop-chromium-class.png`, `mobile-chromium-home.png`, `mobile-chromium-class.png`.

## 4. Screen map

1. Welcome/language selection — implemented.
2. Preview welcome — implemented.
3. Teacher home — implemented with synthetic data.
4. Class list/class detail — implemented.
5. Attendance capture/submit — implemented locally.
6. Lesson planner/5E detail — implemented.
7. Progress entry/approval — implemented locally.
8. Parent inbox/conversation/mock reply — implemented.
9. Settings/language/sync/privacy — implemented.
10. Sync center — implemented with honest mock state.
11. Landing page — implemented.
12. Workspace administration/members — planned Phase 3/4.

## 5. Functional states

The shell covers initial/loading-ish seeding, populated, empty, offline/local, pending sync, mock sync, validation error/snackbar, and permission/placeholder labels. Remaining states to audit before release:

- Empty new-user workspace creation.
- Offline with no cached data.
- True sync conflict/needs-attention flows.
- Permission-denied/revoked membership.
- External provider/AI unavailable.
- Success confirmation at every write path.
- Large font, landscape/tablet and TalkBack passes.

## 6. Accessibility and low-resource criteria

- Minimum touch target 48dp in Compose; web controls use generous padding and focus rings.
- Dynamic font scaling via Compose and responsive CSS.
- Status is not communicated by color alone; text labels accompany color.
- No essential workflow depends on animation, image loading or remote fonts.
- Landing page supports reduced motion and keyboard focus.
- Native-language diacritics and long labels still need device/visual testing.
- Curriculum/lesson content is deliberately text-first and small.

## 7. Design decisions log

| Date | Reference | Observation | Tiny implementation choice | Deviation/reason | Evidence |
|---|---|---|---|---|---|
| 26 Nov 2026 | REF-001 | Warm riso/ink/doodle personality | Original paper/ink/forest/tomato/butter system | Avoid copying limited-licence assets | `landing/styles.css`, Compose theme |
| 26 Nov 2026 | REF-002 | Long-form product storytelling | Full landing page with 12 sections | Use structure, not copy | `landing/index.html` |
| 26 Nov 2026 | Both | Product proof cards | Original phone mockups and feature cards | Synthetic data only; label preview | `artifacts/screenshots/` |
| 26 Nov 2026 | — | StageShow install interrupted by harness restart | Direct design-system discipline for the initial pass | Superseded 27 Nov: skill installed, read and applied | Build log/handoff |
| 26 Nov 2026 | — | First-launch seed race showed 0 classes/pending | Splash holds until encrypted seed completes; deterministic Home state | Avoid misleading demo data and stale Room observers | `TinyApplication.kt`, `MainActivity.kt` |
| 26 Nov 2026 | - | Bottom-nav semantics are merged | Stable `testTag` values for `tab_home`, `tab_classes`, `tab_lessons`, `tab_messages` | Reliable instrumentation without weakening accessibility labels | `TinyComponents.kt`, `TinyNavigationTest.kt` |
| 27 Nov 2026 | REF-001/REF-002 | Browser evaluation needs the same warmth without copying the landing page | Original responsive teacher workspace; sidebar on desktop, bottom navigation on mobile; explicit local/sync state | Preserve product identity; make offline/pending honest rather than decorative | `web/src/styles.css`, `artifacts/web/` |

## 8. Final polish pass — 27 November 2026

### StageShow

- Installed successfully with `npx skills add benjitaylor/skills --skill stageshow` (the skill ID appeared after the earlier server restart; the complete skill is present under `.agents/skills/stageshow/`).
- Read `SKILL.md`, `references/craft.md` and `references/review.md`.
- Applied its craft rules to the real product: count real strings, one focal action per screen, no skeleton bars where the eye lands, consistent icon family, no generic AI sparkle, no invented logo, measured insets and a frame reviewed at final viewport size.
- StageShow is a faux-UI/illustration skill; no faux product screen was shipped as the application. The screenshots are real renders.
- The AI cue changed from a sparkle to a lightbulb/idea path on web and an information icon on Android.

### Design references re-checked

- **Atelio Studio:** warm paper field, strong serif display type, human tone, restrained craft details, balanced colour. Tiny keeps its own palette, layouts and components; no Atelio asset, illustration, copy or source was copied.
- **PASS:** direct hero promise, problem → solution → features → how-it-works → CTA → substantial footer. Applied to the sign-in/product story and the existing landing structure, not copied.
- Findings and deviations are recorded in `REFERENCE_ASSETS.md` and `docs/DESIGN_SYSTEM.md`.

### Android

- Navigation: Home, Classes, Lessons, Messages plus detail routes; top bar now exposes Help and Settings.
- All screens use shared string resources: onboarding, auth, dashboard, classes, class detail, pupil registration, attendance, lessons/5E, progress/approvals, guardians/verification, messages/conversation, sync, settings, AI and Help.
- First-use teacher tour (10 steps) and guardian SMS guide (4 steps), skippable, persisted in DataStore, replayable.
- Help centre with searchable/expandable guides and tour replay.
- Language switching applies immediately, persists across restart and is exposed to Android 13+ per-app language settings.
- Light-first palette is the default. The dark palette remains switchable in code but is not the product default, so classroom devices do not flip appearance based on system settings.
- App icon and wordmark use the Lucide sprout symbol; no letter-in-a-square invented mark.
- Removed the old “Demo/Preview/FIREBASE” labels from the main product surfaces; the evaluation disclosure remains where it is necessary.

### Web

- Every screen, dialog, validation message, toast, empty state, status, tour and Help article now uses `I18nProvider`; no page-level English literals remain.
- Language selector in the top bar and Settings; immediate re-render and reload persistence.
- Teacher tour, guardian guide, Help centre, search, language-aware dates and plurals.
- Dashboard rewritten as a task-focused teacher workspace: summary strip, today’s classes, family messages, quick actions, absence-only note.
- Responsive shell verified at 1440, 820 and 393 px; no horizontal overflow in any language.
- System dark-mode palette, focus-visible rings, skip link, dialog focus trap, reduced-motion and large-text controls.
- PWA assets remain small and dependency-light; no remote fonts or stock imagery.
- Hosted companion still reports local-only writes truthfully; no cross-device or live-SMS claim.

## 8.1 Evidence-backed intelligence and light-first pass — 28 November 2026

### Product intent

The teacher should be able to see, in one scan, which pupils need attention, what the evidence actually is, and what to do next. The design therefore separates three things that are often blurred:

1. **Recorded facts** — attendance counts, assessment scores, observation notes.
2. **Deterministic interpretation** — rates, trends, gaps and status, calculated with the same rules on Android and web.
3. **Optional AI interpretation** — clearly labelled with requested mode, actual SDK source, duration and fallback state.

No invented charts or decorative percentages. Every number is traceable to records.

### Web

- Light paper field, forest-green primary actions and warm coral for attention states; status is always paired with a text label, never colour alone.
- New surfaces: pupil directory, pupil evidence profile, class intelligence, follow-ups and intelligence diagnostics.
- Pupil profile hierarchy: status hero → three evidence metrics → attendance and assessment detail → recent observations → strengths/needs/next actions → follow-ups → AI review → parent draft.
- Class intelligence: four summary metrics on desktop, common gaps with pupil counts and support observations, strengths and improving pupils, attention pupils, evidence-derived follow-up suggestions, then AI class review.
- Follow-ups show source (`attendance`, `assessment`, `observation`, `manual`) and due dates; completion is reversible locally.
- The AI card never dominates: it is optional, labelled, and sits below deterministic evidence. The source is a visible pill, and fallback text says it is not a model response.
- Fixed bottom navigation reduced to five teacher destinations (Home, Classes, Pupils, Messages, Intelligence); Follow-ups and Classes overview remain one tap from cards and class pages.
- Mobile card headings wrap rather than squeezing action labels; four metric cards collapse to 2×2 and then one column.

### Android

- `TinyTheme(darkTheme = false)` is the default; the palette stays light-first on low-end devices.
- Fifth **Pupils** tab; pupil profile, class intelligence, follow-ups and intelligence diagnostics mirror the web hierarchy with Material 3 cards.
- Evidence source, fallback flag and duration are shown in the same card as the AI result.
- Follow-up suggestions become explicit buttons; the teacher can mark done without leaving the pupil profile.
- Settings exposes reset-local-sample-data and intelligence shortcuts; the reset reseeds the canonical workspace once.

### Verification

- Web: 41 Playwright journeys across desktop/tablet/mobile, 7 skipped live/duplicate/demo scans, new per-viewport screenshots in `artifacts/web/`.
- Web axe: 0 serious/critical violations on Home plus all five new surfaces at desktop width.
- Android: Compose compile, lint, 41 JVM tests and instrumentation in CI. Emulator screenshots are regenerated by the manual smoke job; see `docs/SCREENSHOTS.md`.
- Data consistency: both engines return the same round-number rates/statuses for the canonical workspace.

## 8.2 Parently-inspired redesign — 29 November 2026

### Brief and reference

The brief was to stop the interfaces reading as long stacks of full-width cards, and to give them a clear hierarchy, grouping and responsive structure. The operator supplied the Parently Dribbble shot as the visual direction. The page was inspected in the browser and captured at six scroll positions; the images are stored in `artifacts/reference/parently-dribbble-01.png` … `-06.png` and recorded in `REFERENCE_ASSETS.md` §8.

What the reference actually shows: a lime accent on a sage field, near-black ink, heavy geometric sans display type, large rounded cards with dark outlines and hard offset shadows, pill buttons and chips, dense list rows with a right-aligned value, and a persistent bottom tab bar. Repeated items are rows or grids, never one full-width card per item.

### Visual direction adopted

- **Palette:** sage paper `#EEF3E3`, lime `#CDE85A` for active/selected states, ink `#15221B` for text and outlines, forest `#1F7A4F` for primary actions, coral for attention and butter for drafts.
- **Type:** heavy system sans display with negative tracking replaces the serif. No remote font is loaded, so the low-requirements rule is unchanged.
- **Shape:** 22 px cards (14 px small), 1.5 px ink outlines, a 3 px hard offset shadow (`--sticker: 3px 3px 0`), and fully rounded pill buttons.
- **Density:** grouped bands and card grids replace vertical stacks; numbers are large and paired with a short label; secondary actions are text links or ghost buttons.
- **Chrome:** lime active navigation, sage sidebar, and a clear “saved on this device” banner retained.

### Web screens

| Screen | Structural change |
|---|---|
| Home `/` | Register-first: greeting + primary **Start attendance**, a four-stat strip, classes as two-up cards with inline register actions, an attention card, then a three-column band (next actions, family messages, class intelligence) and tool chips. |
| Classes `/classes` | Outlined class cards on a three-column desktop grid, plus a real **Add class** tile so the third column is a control rather than empty space. |
| Class detail `/classes/:id` | Sage hero with class identity, three stat tiles (pupils, attendance rate, lessons) and stacked primary actions; roster and registers in a two-column body; lessons as a horizontal rail. |
| Pupils `/pupils` | Status filter chips with counts, search/class toolbar, and a three-column pupil card grid with attendance and assessment meters. |
| Pupil profile `/pupils/:id` | Identity hero with four metrics and status/confidence pills, then segmented tabs **Strengths / Recent evidence / AI diagnostics**, each a two-column panel. |
| Attendance `/attendance/:id` | Sticky register bar with date, four tallies and save/submit; two-column roster tiles with three large status buttons per pupil; history and the local-truth note in a side column. |
| Intelligence `/intelligence` | Three metric cards, then a two-column layout: AI diagnostics + recent evidence on the left, class intelligence + needs-attention on the right. |
| Lessons, Messages, Progress, Follow-ups, Settings, Help | Inherit the new tokens and components; verified for regressions rather than restructured. |

### Android screens

- `Color.kt`: new sage/ink/forest/lime tokens plus `TinyOutline`.
- `Type.kt`: heavy sans display (`ExtraBold`, negative letter spacing) replaces the serif.
- `Theme.kt`: larger corner radii (14–34 dp).
- `TinyComponents.kt`: `PaperCard` draws a matched 3 dp offset outline behind the surface instead of a blurred shadow, which keeps the sticker look cheap on low-end devices; the primary button is a pill with an ink outline.
- `HomeScreen.kt`: classes become a horizontal `LazyRow` of 260 dp register cards, each with **Start attendance** and class intelligence, so the home screen is shorter and the main action is on the card.
- Classes, Attendance, Pupils, Pupil profile, Class intelligence, Follow-ups, Lessons, Messages, Settings, Help, onboarding and AI screens inherit the palette, type, cards and buttons.

### Responsive behaviour

- **Desktop (1440):** three-column pupil/class grids, two-column class detail, two-column profile tabs, sidebar navigation.
- **Tablet (820):** two-column grids, class detail collapses to one column, sidebar becomes bottom navigation below 820 px.
- **Mobile (390):** one column, classes become a horizontal snap rail, roster tiles stack, bottom tab bar.
- **Android:** phone-first single column with the horizontal class rail and 48 dp targets.

### StageShow contribution

StageShow is an illustration skill, so no faux product screen was shipped. Its `references/craft.md` and `references/review.md` were re-read and used as the final visual audit:

- **One focal number per section:** the home stat strip, class stat tiles and profile metrics each have one dominant value with a quiet label.
- **No dead corners:** the class-detail roster was stretching to leave a half-empty card; the registers list was shortened and the stretch removed. The intelligence page's recent-evidence card was moved into the left stack so both columns end together. The classes page's third column became a real **Add class** tile.
- **Label/value match:** the class hero previously showed a session count under “attendance rate”; it now shows the computed rate. Profile metric notes were moved inside their `<dd>` values, which also fixed the only axe violation.
- **One icon family, no redundant borders:** Lucide-style outline icons only; sticker outlines are reserved for cards and primary actions, while inner rows use spacing and hairlines.
- **Capture honesty:** the fixed mobile tab bar painted over mid-page content in full-page screenshots; captures now pin it to the document end without changing the running app.

### Preserved behaviour

- No new i18n keys: existing keys were reused (`add_class`, `pupil_directory`, etc.), so the 880-key × 4-language catalogue and Android resources are unchanged.
- No backend, data-model, sync, offline, AI-source or consent logic changed. The “saved on this device”, queued-command and mock-SMS copy is untouched.
- No dead controls: every new control is wired (filter chips, tabs, class tile, attendance buttons).

### Verification

- `tsc --noEmit` clean; Vitest **29/29**; Playwright **41 passed, 7 skipped** across desktop/tablet/mobile; axe **0 serious/critical**; string and canonical-dataset guards pass.
- Web CI [46306472887](https://github.com/onyebuchidaniel60/tiny/actions/runs/46306472887) success; Android CI [46306472904](https://github.com/onyebuchidaniel60/tiny/actions/runs/46306472904) success (build, JVM tests, Functions, rules emulator, Compose instrumentation), both on final code commit `58dc577`.
- Screenshots: `artifacts/redesign/before-*.png` (12) and `artifacts/redesign/after-*.png` (24), plus the regenerated `artifacts/web/*` suite.

### Deviations and limitations

- Parently is a parent-facing child-tracking concept; Tiny is a teacher workspace. The palette, type weight, card language and density were adopted, not the parent-tracking content or navigation model.
- Android runtime screenshots were not captured in this environment (no local JDK/Android SDK). CI compiles, lints, unit-tests and runs Compose instrumentation; the manual emulator screenshot job remains the way to refresh Android captures.

## 9. Known design/UX gaps

- Native-language review of Hausa, Yoruba and Igbo is still required; the translations are complete drafts, not verified by a native speaker.
- Real-device validation on the Note 10+ (Android 12), TalkBack and physical low-cost browser testing remain operator/device gates.
- Sync conflict/needs-attention UI is implemented and tested locally, but a hosted backend acknowledgement cannot be exercised under Spark/NGN 0.
- The static `landing/` page was not newly published; the hosted teacher app is the public web surface. No GitHub Pages URL is claimed.
- Browser companion AI is cloud-only in the tested environments; on-device Gemini Nano is not proven on the Note 10+ or emulator.
- Browser storage is synthetic-only and unencrypted; the Android app uses Room + SQLCipher.
- PWA stale-cache update prompting remains a future production concern.
- Android screenshots in `artifacts/emulator/` are regenerated by the manual emulator job; physical-device screenshots are not claimed.
