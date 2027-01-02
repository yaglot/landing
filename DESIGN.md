# Yaglot design rules

This is the single design rulebook for yaglot.com. It is also the home of Yaglot's brand rules: colours, fonts, logo, illustration and accessibility.
The rules come first in Part A and the decision history follows in Part B.
When a rule and the site disagree, the rule wins and the gap is listed in section 10.

## Contents

- Part A. Rules
  1. Principles and how to use this rulebook
  2. Layout, breakpoints and spacing
  3. Typography
  4. Logo
  5. Colour
  6. Illustration, icons and motion
  7. Components
  8. Page patterns and content
  9. Accessibility
  10. Gaps to fix
- Standards
- Part B. Decision history

## Part A. Rules

Each token is named and given its value once, in sections 2, 3, 5 and 6. Other sections use the name and point back.

## 1. Principles and how to use this rulebook

Every Yaglot page should feel friendly, obvious and consistent.

### Principles

1. **Phone first.** Yaglot is a mobile-first company. Design every page for the phone first, then let it grow for tablet and computer. Keep words short and every screen easy to use with one thumb. This follows who visits today. If computer or tablet visitors become clearly more common, the founder may switch the focus, and this rule changes then.
2. **One clear next step.** Each screen asks for one main action. 'Join the waitlist' is the only terracotta button and every other button is olive.
3. **Plain words.** Write the way a friendly teacher talks, with no jargon. Call what learners use a 'course', not a 'product' (the footer's 'Products' menu is the only exception).
4. **Same thing, same look.** A button, link or box looks and behaves the same on every page (Nielsen's 'consistency and standards', approximate).
5. **Always show what is happening.** Pressing a button gives an instant response, then a clear result (Nielsen's 'visibility of system status', approximate).
6. **Forgive mistakes.** Check forms only when people press the button, say exactly what to fix and never clear what they typed.
7. **Easy to tap.** On phones every control is at least 48px tall and on tablets 52px. On both every link has at least 44px to tap, except links inside sentences (Material 48dp and Apple 44pt, both approximate).
8. **Drawings decorate, controls act.** Doodles never look clickable. Only controls move or change when hovered or pressed (section 6). Hover effects apply only with a mouse or trackpad, so nothing stays 'hovered' after a tap; a tap shows the pressed look. The browser's own tap box is off on every page (`-webkit-tap-highlight-color: transparent`), so every control has its own pressed look that shows the moment a finger lands: buttons darken and move down; article cards press down; FAQ question cards fill with card-hover; text links show the 2px olive underline; footer links and icons turn #e8a387; profile icons press down and fade slightly; the logo presses down and shows its doodle. Every new control needs a designed pressed look (founder request, 5 December 2026).

### Screen sizes

There are four layouts (founder decision, 26 November 2026). 'Phone' means 768px and down. 'Tablet upright' means 769 to 1023px, such as an iPad held upright (820px); its pages stack like a phone but keep computer spacing and control sizes, and headings use the tablet sizes in section 3. 'Tablet sideways' means a touch screen 1024px and wider (hover: none and pointer: coarse), such as an iPad held sideways; it uses the computer layout with tablet tap sizes (44px footer links) and the feature cards in two columns. 'Computer' means 1024px and up with a mouse or trackpad. An iPad mini held upright (744px) gets the phone layout. Tablet boards are not drawn on the canvas; both tablet layouts are checked on the site.

Check every change on phone first (390, 360 and 320px), then tablet upright (820 and 768px), then tablet sideways (1180 and 1024px, touch), then computer (1024 and 1440px). Also check it at 200% browser zoom.

### Changing the design

How the team works on a change, step by step, is set out once in `CLAUDE.md`. Each role's own instructions are in `.claude/agents/`.

### Adding a page

1. Copy the closest inner page (careers.html for a short page, privacy.html for a long one).
2. Keep the banner, header, footer and '← Back to the home page' link unchanged.
3. Give it one heading, the squiggle and a one-line intro.
4. Add its footer link on every page and its short address to the forwarding list in 404.html.
5. Record it in this file and check it at the seven widths above.

## 2. Layout, breakpoints and spacing

Every page uses four layouts (phone, tablet upright, tablet sideways and computer), one spacing scale and a small set of corners and shadows. Values were measured on 18 November 2026 from 1440px to 320px, and tablet values at 1023, 820 and 769px.

| Token | Phone | Tablet upright | Tablet sideways | Computer | Rule |
|---|---|---|---|---|---|
| bp-phone | 768px and down | | | | Smaller text, one column |
| bp-tablet-upright | | 769 to 1023px | | | Stacks like a phone with computer spacing, control sizes and side margins. Tablet heading sizes (section 3) |
| bp-tablet-sideways | | | Touch screen, 1024px and up | | The computer layout with tablet tap sizes and two-column feature cards. Matched by hover: none and pointer: coarse, so laptops keep the computer layout |
| bp-computer | | | | 1024px and up, mouse or trackpad | Computer rules start at 1024px. Phone and tablet upright rules stop at 1023px |
| columns-features | 1 | 2 | 2 | 3 | Feature cards on the home page |
| Smallest width | 320px | | | | No sideways scrolling |
| width-page | Full width | Full width | 1200px | 1200px | Centred, includes side margins |
| width-reading | Full width | Full width | 720px | 720px | Inner page column. One centred column: text, headings and cards share both edges (founder decision after a team check, 28 November 2026; a 960px column was tried the same day and looked shifted left) |
| width-paragraph | Full width | Full width, fills the column | Fills the column (720px) | Fills the column (720px) | Paragraphs and lists always fill the column, so text, headings and cards share both edges on every screen: about 78 characters a line on computers and about 80 on tablets, within the WCAG 80-character limit (founder decisions, 28 November and 26 December 2026). The home page consent line keeps 34em |
| margin-side | 16px | 24px | 24px | 24px | Every page, every section |

An iPad held upright (820px) is tablet upright. A touch screen 1024px and wider, such as an iPad held sideways, is tablet sideways: the computer layout with tablet tap sizes and two-column feature cards. An iPad mini held upright (744px) gets the phone layout.

Small tweaks stay at 760px (the banner stops sticking), 520px (smaller banner text) and 374px (smaller logo). Below 360px the header button moves under the logo and the header scrolls away (section 7). Add no breakpoint without a measured reason. Material 3 switches at 600 and 840px and GOV.UK at 641 and 769px (approximate).

### Spacing scale

All spacing uses a 4px grid, like Material's 4dp grid (approximate).

| Token | Value | Typical use |
|---|---|---|
| space-1 to space-3 | 4, 8, 12px | Icon to text, label to box |
| space-4 to space-8 | 16, 24, 32, 40, 48px | Margins, padding inside boxes and buttons, card padding and gaps |
| space-9 to space-12 | 64, 80, 96, 112px | Section top and bottom |

| Token | Phone | Tablet upright | Tablet sideways | Computer | Rule |
|---|---|---|---|---|---|
| section-hero | 56px / 0 | 80px / 0 | 80px / 0 | 80px / 0 | Top / bottom |
| section-map | 48px / 72px | 72px / 96px | 72px / 96px | 72px / 96px | Top / bottom |
| section-features | 24px / 80px | 24px / 64px | 24px / 64px | 24px / 64px | Top / bottom |
| section-waitlist | 24px / 80px | 24px / 112px | 24px / 112px | 24px / 112px | Top / bottom |
| section-inner | 48px / 64px | 64px / 96px | 64px / 96px | 64px / 96px | Inner pages, top / bottom |
| gap-cards | 40px | 40px | 40px | 40px | Rows and columns of feature cards |

### Corners and shadows

No sharp corners on anything with a border. Shadows fall straight down, with no blur.

| Token | Phone | Tablet upright | Tablet sideways | Computer | Rule |
|---|---|---|---|---|---|
| radius-wobble | 18px 22px 16px 24px / 22px 16px 24px 18px | 18px 22px 16px 24px / 22px 16px 24px 18px | 18px 22px 16px 24px / 22px 16px 24px 18px | 18px 22px 16px 24px / 22px 16px 24px 18px | Buttons, boxes, phrase and FAQ cards |
| radius-wobble-lg | 28px 34px 24px 36px / 34px 24px 36px 28px | 28px 34px 24px 36px / 34px 24px 36px 28px | 28px 34px 24px 36px / 34px 24px 36px 28px | 28px 34px 24px 36px / 34px 24px 36px 28px | Feature cards, postcard |
| radius-blob | 46% 54% 42% 58% / 55% 44% 56% 45% | 46% 54% 42% 58% / 55% 44% 56% 45% | 46% 54% 42% 58% / 55% 44% 56% 45% | 46% 54% 42% 58% / 55% 44% 56% 45% | Icon blobs |
| radius-pill | 24px once text wraps | 999px | 999px | 999px | Progress bar, email pill |
| radius-small | 6px | 6px | 6px | 6px | Stamp, social icon |
| shadow-button | 0 5px 0 ink | 0 5px 0 ink | 0 5px 0 ink | 0 5px 0 ink | 2px on hover, none when pressed |
| shadow-card | 0 4px 0 ink at 85% | 0 4px 0 ink at 85% | 0 4px 0 ink at 85% | 0 4px 0 ink at 85% | FAQ cards |
| shadow-float | 0 6px 0 ink at 85% | 0 6px 0 ink at 85% | 0 6px 0 ink at 85% | 0 6px 0 ink at 85% | Phrase cards |
| shadow-postcard | 0 8px 0 ink at 85% | 0 8px 0 ink at 85% | 0 8px 0 ink at 85% | 0 8px 0 ink at 85% | Waitlist postcard |
| shadow-soft | 0 6px 0 #dccfb6 | 0 6px 0 #dccfb6 | 0 6px 0 #dccfb6 | 0 6px 0 #dccfb6 | Feature cards. No change on hover, because they cannot be clicked |

## 3. Typography

Headings use Noto Serif and everything else uses Noto Sans. Every size comes from one scale.

Phone reading text is 17px, Apple's reading size (founder decision, 26 December 2026, from Apple's design guidelines): paragraphs, list items, FAQ questions, form labels, intro lines, blog summaries and the back link. Notes stay 16px so they read as notes: 'Last updated', blog dates and themes, the form note and word count, the Privacy notice line under the waitlist, the profile role, and the phrase cards' pinyin and English (founder decision, 10 December 2026). One rule at the end of each page's styles (and blog.css) does it. No dark version: the site stays light whatever the device's setting (founder decision, 26 December 2026). Apple ideas not taken: Apple blue, SF Pro (licensed for Apple platforms only), one font and see-through 'Liquid Glass' panels, as they would replace Yaglot's brand or hurt contrast.

| Token | Phone | Tablet upright | Tablet sideways | Computer | Rule |
|---|---|---|---|---|---|
| text-display | 40px / 1.15 (36px below 360px) | 48px / 1.15 | 60px / 1.15 | 60px / 1.15 | One per page (h1). Exception (founder decisions, 28 and 30 November 2026): on phone the profile name 'Chiawei Wang PhD' scales with the screen (28.8px at 320, 32.4px at 360, 35.1px at 390, at most 40px) so it stays on one line, and 'PhD' is always 0.76 of the name |
| text-headline | 32px / 1.15 | 40px / 1.15 | 48px / 1.15 | 48px / 1.15 | Home section headings |
| text-postcard | 32px / 1.2 | 40px / 1.2 | 40px / 1.2 | 40px / 1.2 | Waitlist heading |
| text-title | 24px / 1.25 | 24px / 1.25 | 24px / 1.25 | 24px / 1.25 | Inner page headings, card titles, Mission beliefs. On pages with cards (Mission, For organisations), section headings above cards are 32px / 1.15 with 48px above, so they stand out from the 24px card titles (founder decision, 28 November 2026) |
| text-subtitle | 20px / 1.6 | 26px / 1.6 | 26px / 1.6 | 26px / 1.6 | Hero subtitle only |
| text-standfirst | 22px / 1.4 serif | 24px / 1.4 serif | 24px / 1.4 serif | 24px / 1.4 serif | The opening line of a blog article only (founder decision, 30 November 2026) |
| text-lead | 18px / 1.6 | 20px / 1.6 | 20px / 1.6 | 20px / 1.6 | Map section, construction page |
| text-body-lg | 17px / 1.65 | 18px / 1.65 | 18px / 1.65 | 18px / 1.65 | Home feature card text from tablet upright up (team check, 26 November 2026), inner page text, the back link (founder decision) and the Contact form's labels, boxes, word counter and privacy note |
| text-button | 19px bold / 1.2 | 19px bold / 1.2 | 19px bold / 1.2 | 19px bold / 1.2 | Every button, terracotta and olive (founder decision) |
| text-body | 17px / 1.6 on phone reading text, 16px for notes | 16px / 1.6 | 16px / 1.6 | 16px / 1.6 | Home text, the waitlist 'Email address' label, warnings, failure messages, 'Last updated', footer |
| text-small | 16px | 16px | 16px | 16px | Pinyin on the Home phrase cards, copyright, 'ALMOST THERE', 'Last updated', the blog byline and post dates (kept below the 18px body so they read as notes, founder check, 4 December 2026). The smallest size on the site (founder decision, 28 November 2026) |
| text-chinese | 32px | 36px | 40px | 40px | Phrase cards. Inside sentences, match the sentence |

- Weights are 400 for text and 500 for headings and banner. On phrase cards, pinyin and English are both 16px, normal weight (400) and muted grey (founder decision, 10 December 2026), and much smaller than the characters, so the characters lead; the three lines have the same space between them, about 14px of clear space (founder decision, 10 December 2026; widened from 6px to 10px on 7 December, then to 14px). Buttons, links, labels, warnings and FAQ questions use 700. Only those load (Noto Serif 500, Noto Sans 400, 500 and 700, Noto Sans TC and SC 400).
- Chinese uses Noto Sans TC. Only the home page shows Chinese, so only it loads Chinese, and only its own characters (Google Fonts `text=`). Add any new character to that link, or it shows in a fallback font. Every page loads only Noto Sans and Noto Serif otherwise (25 December 2026: the full Chinese fonts were 254KB on every page).
- Nothing goes below 16px, with no exceptions (founder decision, 28 November 2026). 'ALMOST THERE' is soft navy, never terracotta.
- A lower heading is never bigger than the one above it.
- Lines run 45 to 75 characters, spaces included (width-paragraph, section 2). On phones below 360px, 35 to 75.
- Sentence case everywhere. Capitals only for 16px labels, spaced 0.08em.

Buttons use 19px bold because WCAG counts 19px bold as large text, which lets cream on terracotta pass (section 5). For comparison, Material 3 body large is 16px on a 24px line and display large 57px. Apple's body text is 17pt. GOV.UK body is 19px on computers and 16px on phones, close to our 18 (computer and tablet) and 16. All three are approximate.

## 4. Logo

The logo is the cream oracle bone tree symbol in a terracotta circle beside 'Yaglot' in Noto Serif Bold, circle and name both accent #b85c38 (founder decision, 30 December 2026: it stands out more. Before that, the terracotta symbol had no circle). The symbol is 65% of the circle's height (founder decision, 31 December 2026: 12% bigger than before, with the circle, colours and name the same).

The nine logo files live in images/brand and are listed in Part B (Logo). The header uses yaglot_circle_with_name.png (716 by 226px, with 48px of transparent space on the left, right and top and 24px below). On hover (and on keyboard focus) a hand-drawn olive (#5f7146) squiggle, the same shape as the heading squiggles, draws itself under the logo in 0.5s; with reduced motion it appears at once. A symbol twirl, a hop and a bigger wiggle were tried first.

| Token | Phone | Tablet upright | Tablet sideways | Computer | Rule |
|---|---|---|---|---|---|
| logo-height | 48px | 72px | 72px | 72px | 43px below 375px, so 'Join the waitlist' keeps one line beside the wider logo |
| logo-width | 152px | 228px | 228px | 228px | 136px below 375px |
| logo-visible | 33px | 49px | 49px | 49px | Height of the drawing itself (29px below 375px) |
| logo-clear | 9px | 12px | 12px | 12px | A quarter of the visible height, every side. The file's transparent edge covers it |
| logo-min | 24px visible | 24px visible | 24px visible | 24px visible | About 36px image height. Smaller, use the circle |
| icon-min | 16px | 16px | 16px | 16px | Circle icon, browser tab |

- Do use the files as supplied, scaled evenly. On dark or terracotta backgrounds use the cream symbol or an 'on terracotta' file. Use yaglot_logo.png for social profiles.
- Don't stretch, rotate, recolour, outline, shadow or redraw it, or put anything inside the clear space.
- Don't put the terracotta logo on hero-sky or sand (3.7 to 1).

## 5. Colour

Warm neutrals carry the page. Terracotta marks the brand and 'Join the waitlist', and olive marks every other button. Soft navy marks highlighted words that aren't clickable (founder decision, 10 December 2026). Colours are the same on every device.

### Surfaces

| Token | Hex | Use |
|---|---|---|
| parchment | #f5f4ed | Page background (the site calls it --bg) |
| surface | #faf9f5 | Cards, postcard, phrase cards |
| cream | #fffaf0 | Header, inner pages (the site calls it --sky) |
| sand | #efe7d6 | Features section |
| hero-sky | #ddeefa | Hero section |
| white | #ffffff | Form boxes only |
| card-hover | #f3efe6 | FAQ card on hover |

Icon tints #fbe0d6, #dcedf6 and #fbecc4 sit only behind icons.

### Text, accents and ink

| Token | Hex | Where it may be used | Contrast on usual background |
|---|---|---|---|
| accent | #b85c38 | Logo, 'Join the waitlist' buttons and decoration such as squiggles, icons, the stamp and the progress bar (founder decision). Also Chinese characters at 24px and above | 4.4 to 1 on cream, 4.3 to 1 on surface. Never for text under 24px |
| link | #9b4d2f | Every link on a light background, inside sentences and standalone such as '← Back to the home page' (founder decision). The site calls it --accent-hover | 5.8 to 1 on cream, at least 5.4 to 1 on other light backgrounds |
| accent-active | #833f26 | Pressed 'Join the waitlist', warnings, word counter over 250, box border on error, focus outline on light backgrounds | 7.5 to 1 on cream. Only 2.4 to 1 on fg, so never in the footer |
| accent-on | #f7f0e3 | Text on every button, focus outline in the footer (founder decision) | 4.0 to 1 on accent, 4.7 to 1 on olive, 16.3 to 1 on fg |
| olive | #5f7146 | Every other button (founder decision) | 5.1 to 1 on surface |
| navy | #34497a | Highlighted words that are not links: FAQ 'ya' and 'glot', 'ALMOST THERE' (founder decision, 10 December 2026) | 8.4 to 1 on surface |
| olive-pressed | #45532f | Pressed olive button | 7.3 to 1 under accent-on |
| fg | #141413 | Headings (including 'You're in!'), main text, labels, footer background | 17.7 to 1 on cream |
| muted | #5e5d59 | Paragraphs, feature card text, pinyin and English meaning on phrase cards (6.3 to 1 on surface) | 6.0 to 1 on parchment |
| updated | #6f6e68 | 'Last updated' | 4.9 to 1 on cream |
| placeholder | #757575 | Example text in boxes | 4.6 to 1 on white |
| banner-text | #57534e | Banner | 5.1 to 1 on #e2d1ab |
| ink | #3a2f2a | Outlines, shadows | 11.8 to 1 on parchment |
| footer-heading | #c8963e | Footer headings (founder decision) | 6.9 to 1 on fg |
| footer-link | #b0aea5, hover #e8a387 | Footer links (founder decision) | 8.3 to 1 (hover 8.8 to 1) on fg |
| meta | #87867f | Copyright, dark backgrounds only | 5.0 to 1 on fg |

- Text needs 4.5 to 1, or 3 to 1 at 24px and above or 19px bold and above. Outlines and icons need 3 to 1. Section 9 has the checks.
- Cream on terracotta measures 4.0 to 1, not the 4.3 to 1 in Part B. The founder keeps both colours, so all button text is text-button (19px bold), which counts as large and needs only 3 to 1.
- Terracotta text appears only on 'Join the waitlist' and on Chinese characters at 24px and above. Chinese characters are text, so inside sentences they take the sentence colour.
- Buttons never change colour on hover. They move instead (section 7).
- Never put meta #87867f on a light background (3.3 to 1).

## 6. Illustration, icons and motion

Hand-drawn doodles sit behind the page, and flat outlined elements sit on top.

**Styles (founder decision, 5 December 2026).** Blog pictures use the earlier simple flat style instead (founder decision, 2 January 2027): flat colours, bold dark outlines and very few details. The website's big pictures use the comic style (founder decision, 31 December 2026; live from 2 January 2027): coloured-pencil texture, firm dark outlines, clear bright colours and the same people as in the app. Light sketchbook level 2 is for covers, banners, posts and fact cards. Soft flat is for everything that moves: app animation, videos and short clips. In Light sketchbook level 2, 'light' means a light, airy finish, not daytime: a scene can be by day or by night (founder clarification, 5 December 2026). Its colours are soft and not bright: gentle, slightly muted tones, never vivid or saturated, like the paler hero (founder decision, 5 December 2026). Light sketchbook level 2 (founder decision, 5 December 2026) is a coloured-pencil and watercolour picture-book style: soft watercolour washes with coloured-pencil texture, warm hand-drawn outlines that wobble slightly, with only a little pencil hatching, mostly in shadows, and areas behind text kept clear so words stay easy to read on a phone (founder update, 5 December 2026). Pictures are made by the Yaglot visual chat in ChatGPT from a prompt written here, never drawn here.

- Doodles have wobbly outlines with only a little hatching, mostly in shadows (Light sketchbook level 2). The four big pictures (hero, Taiwan map, market postcard and Kenting beach) are comic-style pictures from Yaglot visual since 2 January 2027. The small doodles (star, bell, monkeys and icons) are older rough.js drawings with fuller scribbled fills and are replaced as new pictures arrive. Doodles are never flat with an ink border.
- Among flat items with one fill and a 2px ink border, only controls move or change when hovered or pressed. Reading cards (phrase cards, feature cards and the construction 'Reach out' box) stay still. The one exception (founder's choice, 20 November 2026): the feature cards themselves stay still, but on a computer each card's icon bounces and wiggles while the card is hovered (up 8px, a tilt of up to 12 degrees and a 15% grow, settling within 0.7s and repeating every 1.4s); it is off with reduced motion. A single small wiggle was too subtle, and a card lift was turned down.
- Outlines are ink, 1.4 to 2.2px wide at full artwork size. Wood and trunks may use #7a5236.
- Drawings stay at least 12px from text, buttons, other lines and picture edges on computer and tablet, 8px on phone. They never touch.
- The illustration palette is sky #ddeefa (the Light sketchbook level 2 sky), sea #a9d2e6, leaf #8cc084, deep green #5a9a5f, yellow #f6c453, persimmon #d9573b, orange #ef9a4a and sand #eadcbc. Night scenes use a deep blue sky with warm lantern light.
- Big pictures are saved as WebP with a JPEG fallback inside `<picture>` (PNG when the picture needs a see-through background, like the map), sized at twice the largest width they are shown at. Their file names end in `-comic`. `picture` is set to `display: contents` and its `source` to `display: none`, so the picture sits in grids exactly as a plain image would.
- Big pictures below the first screen load only when scrolled near (`loading="lazy"`), and phones get a smaller WebP through `srcset` (market postcard 800px, Taiwan map 480px, hero 900px wide, alongside the full size).
- The home hero picture shows in full on computer and tablet (7:2 on tablet upright). On phones (768px and below) it shows 1.5 times closer at 2.6:1, from the train to the scooter, so the hikers are big enough to see; the temple and lanterns are cut off there (founder decision, 10 December 2026). Its top edge fades into the sky over 20px on phones (short, so the sun keeps its colour) and 96px elsewhere.
- Icons come from the Yaglot icon set, shared with the Yaglot app (Yaglot visual, Icons page; founder decision, 20 December 2026). Each one is redrawn with the matching Lucide icon as the reference: a little fuller, softer corners, fewer small details, round ends, line 1.75 on a 24 grid, never emoji. An icon is never taken straight from Lucide or drawn from nothing: a new one is redrawn, added to the set board first, then used here and in the app. The six feature icons are target, search, person-standing, tree-palm, globe and lightbulb (person-standing, tree-palm and globe drawn for the set on 20 December 2026). The For organisations page uses briefcase (Companies), users (Clubs and communities, two people side by side, kept from the earlier hand-drawn icon; founder decision, 20 December 2026) and graduation-cap (Schools and universities), drawn for the set the same day. Lucide's ISC notice, and Feather's MIT notice for target and search where they are used, sit in a hidden comment before the first icon on each page. The weather switch uses snowflake, cloud-rain and sun, drawn for the set on 25 December 2026; its Lucide notice sits in weather.js.

| Token | Phone | Tablet upright | Tablet sideways | Computer | Rule |
|---|---|---|---|---|---|
| icon-feature | 40px in 76px blob | 40px in 76px blob | 40px in 76px blob | 40px in 76px blob | Line 1.75 on the 24 grid (2.9px) |
| icon-belief | 26px in 48px blob | 32px in 60px blob | 32px in 60px blob | 32px in 60px blob | Line 1.75 on the 24 grid (2.3px / 1.9px) |
| icon-social | 34px, 44px tap area | 34px, 44px tap area | 34px, 44px tap area | 34px | Official logo only |
| doodle-star | 32px | 42px | 42px | 42px | Hero subtitle |
| doodle-bell | 40px | 50px | 50px | 50px | Waitlist heading |
| banner-dot | 9px | 9px | 9px | 9px | Founder decision |
| squiggle | 96 by 12px | 120 by 14px | 120 by 14px | 120 by 14px | Under headings |
| wave | 40px tall | 72px tall | 72px tall | 72px tall | Between sections |

### Motion

Durations match on every device. Phrase cards float 14px on computer and 8px on tablet and phone.

| Token | Phone | Tablet upright | Tablet sideways | Computer | Rule |
|---|---|---|---|---|---|
| motion-press | 0.15s | 0.15s | 0.15s | 0.15s | Button press |
| motion-hover | 0.2s | 0.2s | 0.2s | 0.2s | Colour and background changes |
| motion-enter | 0.6s | 0.6s | 0.6s | 0.6s | Slide-in, once |
| motion-blink | 1.4s | 1.4s | 1.4s | 1.4s | Banner and 'Reach out' dots, 0.2s apart |
| motion-loop | 2 to 3s | 2 to 3s | 2 to 3s | 2 to 3s | Star, bell, monkeys |
| motion-progress | 4s | 4s | 4s | 4s | Progress bar, once |
| motion-float | 5 to 6s | 5 to 6s | 5 to 6s | 5 to 6s | Phrase cards, staggered |

Loops use ease-in-out and single moves use ease. No loop runs faster than 1.4s. Loops keep running (founder decision, 26 November 2026: no stop after three rounds and no pause button; accepted exception to WCAG 2.2.2, see section 9), and with reduced motion nothing loops, floats or slides in (section 9). The feature icon bounce runs only while a mouse hovers.

**Weather (founder decisions, 25 December 2026).** Three choices: snow, rain and sunshine. Each page shows the weather near the visitor: snow when it's snowing, rain when it's raining or sleeting, and otherwise snow, rain or sunshine at random, each with the same chance, so dry days aren't always plain (founder decision). The random choice is made once a day from the date on the visitor's device, so every page shows the same weather that day, with nothing saved (founder decision, 25 December 2026). A weather the visitor picks with the icon stays after a refresh and on other pages until the tab is closed, and then there is no request to MET Norway: one 'yaglot-weather' note in session storage, explained in the Privacy notice (founder decision, 26 December 2026). Sunshine is the site as it is, with nothing falling, because the page is already sunny. 'Near' is the main city of the time zone the visitor's device already reports (Europe/London means London), taken from the public IANA time zone list, never their exact location and never a location pop-up. The weather for the next hour comes from MET Norway's free Locationforecast service (free for commercial use, CC BY 4.0, credited in the privacy notice); Open-Meteo's free service was ruled out because it's for non-commercial use only. The page starts on the random choice and changes only if the answer says it's snowing or raining; if MET Norway can't be reached within 5 seconds, the random choice stays. The browser's normal cache keeps MET Norway's answer until it expires, so moving between pages doesn't ask again, and nothing is saved by us. Snow is soft white flakes (radius 2 to 5px) with a few small drawn snowflakes in soft blue, slowly turning; it doesn't settle on anything. Rain is mostly thin slanted streaks in soft blue (about 3 in 4), some short and some long (6 to 26px) and of different thicknesses, with a few small soft round droplets (radius 1 to 2.5px) among them. Round drops as the main shape looked like blue snow, so streaks lead (founder feedback). No teardrops (founder decision). Same amount as the snow: about one piece for every 27,400 square pixels of screen on phones and every 46,300 on wider screens, so 12 on a 390 by 844 phone and 28 on a 1440 by 900 computer (founder decision, 26 December 2026; was 18 and 42, and before that 28 and 62). Rain falls slightly slanted without the snow's sway, and a bit faster (streaks 48 to 75px a second, droplets 40 to 60, snow 18 to 40). The weather sits over the page but under the header and banner where they stay at the top, never catches a click or tap, is hidden from screen readers and uses fewer flakes on phones. With reduced motion there is no weather, no switch and no request to MET Norway. There is also no request to MET Norway when the browser sends Do Not Track or Global Privacy Control, or the visitor has switched off visit counting; the daily random choice shows instead. The weather never affects typing or tapping: it is drawn on a layer that ignores the pointer. One script, weather.js, does it all on every page, linked as /weather.js?v=DATE; change the date on every page whenever weather.js changes, so browsers don't keep the old copy (GitHub Pages lets them keep files for up to 10 minutes), including the team pages (founder decision, 25 December 2026). Earlier versions the same day (an icon in the header with a sunshine effect, then a random start with snow settling on cards) were replaced.

## 7. Components

Each component has one job and behaves the same wherever it appears.

### Sizes

| Component | Phone | Tablet upright | Tablet sideways | Computer | Rule |
|---|---|---|---|---|---|
| Sticky banner | 60px, scrolls away | 41px tall, sticks | 41px tall, sticks | 41px tall, sticks | Sticks only above 760px, where it fits on one line. On short screens (600px tall or less, such as 400% zoom or a phone or small tablet held sideways) it scrolls away |
| Header | 79px tall, 150px below 360px | 87px tall | 87px tall | 87px tall | Logo (section 4) on the left links home, 'Join the waitlist' on the right, at least 16px apart on phone. Sticks under the banner. When space runs short the button's side padding shrinks evenly, never its words. If the words still do not fit, as with wider text spacing at 360 to 390px, they wrap and the button grows taller instead of spilling out. Normal view keeps one line, so the header stays 79px. Below 360px the button sits under the logo and the header scrolls away. The button lines up with the logo drawing, not the image box (the file has a 9px transparent edge at 43px tall), and there is 22px of clear space above the drawing, between the drawing and the button, and below the button's shadow. On short screens (600px tall or less) the header scrolls away at every width |
| Button | 52px tall, at least 220px wide, 32px side padding (space-6) | 52px tall, at least 220px wide, 32px side padding (space-6) | 52px tall, at least 220px wide, 32px side padding (space-6) | 52px tall, at least 220px wide, 32px side padding (space-6) | text-button, the same size as the app (founder decision, 27 December 2026). Form buttons fill the width on phone. The header button is the one exception, so it fits beside the logo: 48px tall with 16px side padding on phone, 52px with 24px elsewhere |
| Text box and Topic | 52px tall | 52px tall | 52px tall | 52px tall | Match the button height. 16px inside on the left and right (space-4), no padding top or bottom. Contact boxes use text-body-lg on tablet and computer |
| Message box | 220px tall | 220px tall | 220px tall | 220px tall | About 8 lines, so a short message can be reread without scrolling (founder decision, 11 December 2026). People can drag it taller |
| Label | text-body bold | Contact text-body-lg bold, waitlist text-body bold | Contact text-body-lg bold, waitlist text-body bold | Contact text-body-lg bold, waitlist text-body bold | Above the box, 8px gap. Lines up with the box's left edge, as on most forms; error messages too (founder decision, 26 December 2026, replacing the earlier 18px indent) |
| Warning | text-body bold, accent-active, under the box | text-body bold, accent-active, under the box | text-body bold, accent-active, under the box | text-body bold, accent-active, under the box | One per box |
| Word counter | text-body | text-body-lg | text-body-lg | text-body-lg | On the same line as the Message label, right-aligned (founder decision, 13 December 2026), its right edge in line with the box's right edge (26 December 2026), mirroring the labels on the left (founder decision, 11 December 2026). Reads '0 / 250 words' |
| FAQ card | 61px closed | 66px closed, 16px apart | 66px closed, 16px apart | 66px closed, 16px apart | Whole question row opens it |
| Back link | 46px to tap | 50px to tap | 50px to tap | 50px to tap | text-body-lg bold in link colour |
| Footer link | 44px to tap, social icons too | 44px to tap, social icons too | 44px to tap, social icons too | 22px tall, 44px on any touch screen | Two columns on phone, four on tablet and computer |

### Buttons

Buttons do things and links go to pages.

| State | 'Join the waitlist' | Every other button |
|---|---|---|
| Default | accent #b85c38, accent-on text in text-button, shadow-button | olive #5f7146, same text and shadow |
| Hover | Moves down 3px, shadow 2px. The colour does not change | Same |
| Pressed | Darkens to accent-active, moves down 5px, no shadow | Darkens to olive-pressed, same movement |
| Focus | 3px accent-active outline, 3px away. In the footer the outline is accent-on | Same |
| Sending | Reads 'Sending…' and keeps its width, so nothing next to it moves. Keeps its normal colour and 5px shadow, stays still on hover, normal arrow cursor. Uses `aria-disabled="true"`, not `disabled`, so it keeps keyboard focus, and presses do nothing until the result | Same |
| Error | Buttons never show errors. The boxes do | Same |

Button words start with a verb and use three words at most, such as 'Send message'.

### Links

- Links on light backgrounds are link #9b4d2f and bold, with no underline (founder decision). This covers links inside sentences and standalone links such as '← Back to the home page'.
- They underline on hover, in olive #5f7146 (founder decision, 20 November 2026), 2px thick and 3px below the text (founder decision, 28 November 2026), and show the focus outline (section 9).
- The address hello@yaglot.com in a failure message (section 8) is a mailto link in the same style. It never wraps on its own, so 'at hello@yaglot.com.' stays together on one line.
- Footer links are footer-link #b0aea5 and turn #e8a387 on hover. Their focus outline is accent-on.
- Links that leave yaglot.com open in a new tab and have a spoken label such as 'Yaglot on LinkedIn (opens in a new tab)'.

### Form fields

- Every box has a visible label above it in text-body bold. The labels are 'Name', 'Email', 'Topic' and 'Message' on Contact and 'Email address' on the waitlist (founder decision).
- Topic always has an answer, so its label stays 'Topic' with no '(optional)'.
- Placeholders show an example, never an instruction. Use 'Alex Smith', 'you@example.com' and 'What's on your mind?' in placeholder #757575. They vanish when typing starts.
- A box is white with a 2px ink border. When selected it shows the focus outline (section 9) and no glow. On error its border turns accent-active and a warning appears under it. Boxes are never disabled.
- Name and email boxes allow autofill, and email brings up the email keyboard on phones.

### Word counter

It sits on the same line as the Message label, on the right, and counts words as people type (founder decision, 13 December 2026). Over 250 it turns accent-active and bold, and at the same moment 'Keep your message to 250 words.' shows under the box and the box border turns accent-active. Both go as soon as the message is back to 250 words or fewer. Screen readers hear the warning once when the count goes over 250, not after every word. This is the one warning that shows while typing; all others wait for 'Send message'.

### Topic select

The topics are General question, Feedback or a problem, Account, Suggest a language, Organisations, Working with us and Something else, in that order. General question is chosen unless a link picks another (section 8). It uses our rounded ink chevron, not the browser's arrow.

### Phrase cards and feature cards

Both are for reading only and never look clickable. Phrase cards show characters (text-chinese, terracotta), pinyin and meaning (both 16px, weight 400, muted grey) with about 14px of clear space between the three lines, and float gently in the hero (founder decisions, 10 December 2026). Feature cards hold an icon, a text-title heading and a short paragraph in muted. They stay still on hover. They sit in three columns on computer, two on tablet and one on phone, gap-cards apart.

### FAQ accordion

Used on the FAQs page. Each question card opens and closes with a click, a tap, Enter or Space. The chevron points down when closed and up when open. On hover the background changes from surface to card-hover over motion-hover.

### Waitlist postcard

The one place to join. The 'Email address' label (text-body bold) sits above the box. The box and button sit side by side from 1180px and stack below that (phone, tablet upright and 1024px), each full width, so a long address fits in the box (whole-site review, 26 December 2026), with the consent line underneath unchanged.

### Weather switch

A small icon at the right end of the top banner, on every page (founder decisions, 25 December 2026). It's the banner's grey (#57534e), 24px with a 1.5 line, all three the same size (founder decision, 25 December 2026; at 20px the snowflake's small forks blur together), nudged onto whole screen pixels so the lines stay sharp, with no circle, showing the current weather: snowflake, cloud-rain or sun. Its tap area is 44px wide (40px on phones, 36px below 375px) and as tall as the banner, and it ends exactly at the right edge of 'Join the waitlist' below it; below 360px, where that button sits under the logo, it goes to the banner's right edge. Hover (with a mouse only, so it doesn't stay after a tap) shows a 32px rounded box in soft grey (#57534e at 14%, which reads as darker sand on the banner) and the icon turns ink; press darkens the box to 22%. Each press moves to the next choice: snow, rain, sunshine, then round again, and the page keeps the visitor's choice even if the weather answer arrives later. Its label, for screen readers only, says the current weather and the next one ('Weather: Snow. Change to rain'); there's no hover label, like every other control on the site (founder request, 25 December 2026). When it's pressed, screen readers hear the new weather ('Rain') through a hidden status message, empty on first load. Focus shows the usual accent-active outline inside the tap area. The banner text keeps clear of it: the banner's right padding is set to the icon's distance from the edge plus its width plus 4px, and the left padding the same from 375px so the text stays centred (12px left below 375px). So even with wider text spacing (WCAG 1.4.12) the words never run under the icon.

### Footer, back link and 404

- **Footer** columns are About us (Our mission, Our team, Blog, Careers), Products, Help (Contact us, FAQs, Privacy notice, Terms and conditions; founder decision, 28 November 2026) and Follow us. The footer is the only link to the Blog for now (founder decision, 28 November 2026). Headings are h2, styled in footer-heading ochre at 16px, and never links. The dashed divider above the copyright is the page column's width, like the link columns.
- **Back link** '← Back to the home page' ends every inner page. In an article, '← Back to the blog' ends the article itself, before the waitlist postcard.
- **404.html** (28 November 2026) is a friendly 'Page not found' page in the construction page style: the three monkeys, h1 'Page not found', 'This page has moved or doesn't exist. Let's get you back on track.', an olive 'Go to the home page' button and 'Or try our FAQs or contact us.' (the first version, kept by the founder on 27 December 2026 after trying a 'Contact us' button), with the normal banner, header and footer. GitHub Pages serves it at any unknown address, so every link and file path in it starts with '/'. It has noindex and no canonical. The construction page ('Coming soon') has noindex too. Near-miss addresses still go straight to the right page before it shows: /construction…, /privacy… (including /privacy-notice), /terms…, /contact…, /faq… (to /faqs), /mission…, /team…, /careers… and /organisation… (to /organisations). Anything else shows the page instead of quietly going home, so visitors know the link was wrong.

### Blog

The Blog lives at /blog/ (founder decision, 28 November 2026: called 'Blog', linked from the footer only). Its pages share /blog/blog.css (the inner-page styles, the home waitlist postcard and the blog cards). The waitlist form code is /waitlist.js, shared by the home page and every article. The Apps Script address lives in three files (waitlist.js, contact.html and visit.js) and the consent version in two (waitlist.js and contact.html): change them together.

- **Blog page:** h1 'Blog' with the squiggle, the intro line 'News and stories about languages, culture and how to learn, from the Yaglot team.', then article cards newest first. One column on phone and tablet upright, three on tablet sideways and computer (1024px and up), in a 1040px column. The three newest show first. When there are more, an olive 'See more stories' button below them shows three more each time and moves focus to the first new card (founder decision, 30 November 2026).
- **Article card:** the whole card is one link, in the wobbly card style with shadow-soft and a slight tilt. It holds a 16:9 hand-drawn picture in the illustration palette (never a photo), the theme label, the title (text-title), the date (text-small, #6f6e68) and a one-line summary (text-body-lg: 16px on phone, 18px from 769px, muted), copied exactly from the 'Card summary' line in the article's tab of the founder's 'Blog drafts' doc, never written on the fly (founder decision, 30 November 2026). Nothing on the card is underlined. On hover the whole card lifts 4px with a deeper shadow, and it presses down when tapped, so it reads as one thing to press (founder decision, 3 December 2026).
- **Theme labels:** Language, Culture, How to learn or News. A pill of text-small bold #4a5a36 on #e8edda (6.3 to 1).
- **Article page:** '← Back to the blog', the theme label, the h1 title with the terracotta squiggle under it (like every page title), the byline 'By Dr Chiawei Wang' (links to his profile) · the date, one 16:9 picture with alt text, then the body at text-body-lg with h2 section headings at 32px (bigger than the point titles, as on Our mission), every paragraph capped at 40em (720px), the same rule as every other page (founder decision, 30 November 2026) so its right edge lines up with the picture, with short h2 subheads. Articles are 600 to 900 words in short paragraphs. The header button jumps to the waitlist on the same page. Inside an article there is no 'Join the waitlist' line or button: the header button and the postcard are enough. The closing section points readers to the waitlist form at the end of the page with a bold text link. An article opens with a short stand-first in serif (Noto Serif 500, 22px phone, 24px from 769px, near-black). A list of points uses the mission page's icon and words (tinted blob icons, serif heading, body below), never plain bullets (founder decisions, 30 November 2026).
- **End of each article:** '← Back to the blog' straight after the last paragraph, because it belongs to the article (founder decision, 31 December 2026), then the same wavy edge as on the home page, then the home waitlist postcard as its own section, with the same fields and consent line (no new data), then 'More from the blog' with two or three related article cards once there are others. The byline wraps naturally on the narrowest phones (founder decision, 26 December 2026).
- **For Google and sharing:** each page has its own title, description, canonical link (matching its og:url), Open Graph and Twitter tags and preview picture (JPEG under 250KB, with og:image:type). A square picture, like the profile photo, uses the small 'summary' card. The Open Graph and Twitter tags are written in the page's HTML, never added by JavaScript, so X, Facebook and LinkedIn can read them, and the Twitter tags repeat the Open Graph values with the large picture card. Articles carry BlogPosting structured data (author, date, picture, publisher) and the Blog page carries Blog structured data. Every page is in sitemap.xml and every article is in the RSS feed at /blog/feed.xml.
- **Article pictures:** Blog pictures use the earlier simple flat style instead (founder decision, 2 January 2027): flat colours, bold dark outlines and very few details. The article and blog card use `meet-yaglot-v3` and the link preview `meet-yaglot-social-v12.jpg` (the first picture from 30 November 2026 with 'You alright?' instead of 'Hello'). English and Chinese words in a blog picture have strokes of the same thickness, measured in the picture. Larger Chinese needs a lighter font weight to match: Meet Yaglot uses Noto Sans 600 at 80px beside Noto Sans TC 460 at 114px (founder request, 2 January 2027). Pinyin is grey and regular (400), like the phrase cards on the home page, and one shade darker on yellow (#54534f) so it stays easy to read. The smallest words show at 13px or more on the smallest phone: at least 60px in the 1280px picture (founder request, 2 January 2027). The sketchbook versions named below are kept for posts already shared. each article has its own hand-drawn picture in the illustration palette, saved as WebP with a JPEG fallback at 1280 by 720 so the Chinese text looks the same on every device. A 1200 by 630 social version adds the title and logo on cream and is the article's link preview (Meet Yaglot: `meet-yaglot-social-v10.jpg` with the bigger symbol since 31 December 2026, v9 kept for posts already shared; the scene was rebuilt on 7 December 2026 after the pinyin was given more space below the characters, saved as JPEG on 25 December 2026, and given the founder's new picture on 27 December 2026, where the first piece says 'You alright?' instead of 'Hello', matching the home phrase card; the article and blog card use `meet-yaglot-sketch-v2`; older `v6.png` and `v7.jpg` kept for posts already shared). When a title has two parts ('Meet Yaglot, starting with Mandarin'), the page title, heading and feed keep the second part lower case after the comma. On social images, where the second part becomes its own subtitle line, it starts with a capital ('Meet Yaglot' above 'Starting with Mandarin') (founder decision, 1 December 2026). The founder also gets a 1080 by 1350 version for Instagram (not on the site).
- **Adding an article:** computer and phone boards on the canvas's 'Blog' page, under a title with its date and name; the first page keeps only the Blog and Article templates (founder decision, 30 November 2026). Then one small pull request with the new page in /blog/, its card at the top of the Blog page (and in its structured data), its sitemap entry and its feed item. Before it goes live, the facts, Mandarin and pinyin are checked and nothing confidential appears.

## 8. Page patterns and content

Every page follows one of two shapes, asks for one thing and speaks plainly.

### Page anatomy

| Part | Home | Inner pages |
|---|---|---|
| Top | Banner, header | Banner, header |
| Opening | Hero heading, subtitle with star, phrase cards and picture | Page heading, squiggle, one-line intro |
| Middle | Taiwan map, six feature cards | Reading column (width-reading) |
| Action | Waitlist postcard | At most one olive button, if the page needs one |
| End | Footer | Back link, then footer |

### Apple-style polish (26 December 2026)

From an Apple-style design review (founder request), keeping every brand decision:
- Home feature cards in the same row are the same height.
- The '←' on back links ('Back to…', top of the article and profile pages) is 1.25 times the text size, so it balances the words.
- Footer social icons on touch screens each get their own 44 by 44px tap area, 20px apart, with no overlap.
- Below 375px the Contact form box has 12px side padding, so the text boxes are wider.
- Dates in the article byline and on blog cards never split across lines.
- On tablet upright, 'Starting with Mandarin' lines up with the feature cards below it.
- Profile fun facts: 40px from the section heading to the first fact, 28px between facts, so the heading stands apart.
- Not changed, as they were founder decisions: the three-column 'Who it's for' on For organisations and the 1040px Blog column.

## Home-width cards on inner pages (26 December 2026)

For organisations keeps 'Who it's for' as a plain list in the 720px column, like before (founder decision, 26 December 2026: the wide cards were tried there and rejected). Blog articles keep the 720px reading width for the picture and the points: the wide picture and cards were tried on the article and the founder rejected them the same day.

Our mission and For organisations keep their pictures and lists of points with icons in the 720px column on every screen, as before (founder decision, 26 December 2026: wide pictures and boxed cards were tried on both and rejected).

## Whole-site review fixes (26 December 2026)

- **All text wraps naturally** (founder decision, 27 December 2026): a line fills its space and breaks only when it must, and one word alone on the last line is fine. Never use `text-wrap: balance` or `pretty`, non-breaking spaces or manual line breaks to even out lines. This replaces every earlier rule about short last lines.
- Every inner page ends with a back link, including the profile ('← Back to our team', 48px below 'Find him on'). The profile's top back link is 17px with a 48px tap area on phone, like the others.
- Under construction: the picture comes before the back link, so the back link is last.
- Terms show 'Version 27.2, last updated 2 January 2027', the same pattern as the Privacy notice.
- **Where the app is open (founder decision, 2 January 2027).** The whole world except the places listed in the terms under 'Who can use the app'. Keep that list the same as the app's. While the EU is closed, never write 'worldwide' or invite people in the EU to use the app. The app's first plan email attaches the terms, read live from yaglot.com/terms: keep that address, `<section class="legal">` and the 'Terms and conditions' title, or tell the App team before changing them.
- **The Privacy notice and Terms cover the app too (founder decision, 2 January 2027).** One notice and one set of terms for the website and the app, in complete sentences. Keep plan details flexible: no prices, no trial length and no list of what is free, as the app shows these before anyone pays. Ads and usage data: neither is in the app yet; if added, update the notice first and personalise only for adults who say yes. Still to add: the representative in the EU, when the App chat sends the name.
- The registered office is written 'Lytchett House, 13 Freeland Park, Wareham Road, Poole, BH16 6FA, United Kingdom' in the Privacy notice and Terms (founder decision, 30 December 2026). Adding the building name kept the same version numbers, as the meaning didn't change.
- Profile 'Find him on' icons keep their own LinkedIn blue and ORCID green (founder decision, 26 December 2026, replacing the grey tried the same day).
- Blog: cards start on the left even with fewer than three posts; the row fills as posts are added (founder decision, 26 December 2026, replacing centring tried the same day).

## Whole-site review 2 (26 December 2026)

- Privacy notice 26.13: new 'The Yaglot app' section (ads in the app are never personalised; under 18s are never asked about usage data, which stays off unless they turn it on in Settings), minimum age 13 (under 13, a parent or guardian signs up for them), 'Cookies and similar technologies' says the visit counter reads device type, screen size, language and time zone, visits are 'never matched to your details' rather than 'anonymous', and the long weather paragraph is three short ones.
- New FAQs: 'I already know some Mandarin. Is Yaglot for me?' (after 'Do I need any experience?') and 'Is Yaglot an app?' (before 'What will Yaglot be like to use?').
- FAQ answers can hold a short list (46px indent, 40px on phone). The Duolingo answer uses one.
- Waitlist forms have the same hidden spam trap and 3-second wait as the contact form. When the browser is offline, both forms say 'You seem to be offline. Check your connection and try again.'
- An address with a slash at the end (/mission/, /blog/meet-yaglot/) goes to the same page without it.
- Every page has og:site_name, og:locale en_GB and alt text for its preview picture (og:image:alt and twitter:image:alt). The home page has Organization structured data with the social links.
- Sitemap: each lastmod is the page's last real change. Update it, and the article's dateModified, whenever a page's words or layout change.
- Blog cards: the link's name is just the post title (aria-labelledby on its h2).

## Home phrase card meanings (founder decision, 26 December 2026)

你好 nǐ hǎo 'You alright?', 吃飽了沒 chī bǎo le méi 'Are you full now?', 下雨了 xià yǔ le 'It's raining now!' (were 'Hello', 'Have you eaten yet?' and 'It's raining!'). Each fits on one line at every width.

Home 'Understanding first' card: 'We show you how the language differs from yours, so things click, make sense and are easier to remember.' (founder decision, 26 December 2026; was 'differs from English'; a shorter version was tried and the founder kept the full sentence).

## Name and email length (founder decision, 26 December 2026)

A name or email address over 50 characters, spaces included, is almost always a slip, so the form doesn't send and shows a warning under the box: 'This name looks too long. Check if it's correct.' or 'This email address looks too long. Check if it's correct.' This applies to the contact form's name and email and every waitlist email box. The boxes don't stop typing at 50, so people see the warning rather than a silently cut address. The contact message limit is 250 words (words, not characters, so spaces don't count). The Sheet script's own cut at 200 characters is a back-up and needs no change. (Wording changed from 'Check it's correct.' on 26 December 2026, founder decision.)

## Highlighted words and 'characters' (27 December 2026)

- In the Meet Yaglot article, 'lack of information' and 'things start to click' are bold soft navy (#34497a, class `word-part`, now in `blog.css` too), the same as the word parts on the FAQs page (founder decision).
- Everywhere we name both scripts, we say 'in both Traditional and Simplified characters', not 'Chinese' (founder decision): Home, Our mission, the article and twice in the FAQs.

## Button sizes (27 December 2026)

- Buttons on the page match the app: 52px tall, at least 220px wide, 32px beside the words, 19px bold (founder decision). One rule at the end of each page's styles sets it (blog pages: `blog.css`), and boxes in forms are 52px tall on phone too.
- A page's one main button ('Get in touch', 'See more stories', 'Go to the home page') is 360px wide and centred on tablets and computers, and fills the width on phones (up to 520px), the same rule as the app (founder decision, 27 December 2026). Form buttons fill the width on phones and stay lined up with their boxes on computers.
- 'Join the waitlist' in the header keeps its own size.
- A small choice inside a paragraph, such as 'turn counting off', is a `.text-link` button that looks like a link, never a big button.

## Waitlist fixes (27 December 2026)

- Consent line: 'By joining, you agree to receive emails from Yaglot about our launch, early access and launch offers.' It matches the heading above the form, the FAQs and privacy notice 26.16 (founder decision, 27 December 2026).
- If `waitlist.js` hasn't loaded (weak signal), a small script beside the form stops the page reloading, keeps the email, shows the usual failure message and fetches `waitlist.js` again. `data-ready` on the form shows it has loaded.
- Both forms hide an earlier failure message before checking the boxes, so it never shows beside a new warning.
- The article's email box has the same 3px outline as every other box when it's in use, with no glow.

## Whole-site review 3 (26 December 2026)

- Home: no extra text links to Our mission or the FAQs below sections or the sign-up card (founder decision, 26 December 2026: tried and rejected). They stay in the footer.
- The app's account message keeps the date in the link, for example 'I'd like to change my date of birth to 12 May 2024.' (founder decision).
- Sign-up source: a page-to-page click is 'internal', not 'direct', in visits and waitlist. visit.js adds ?src=<source> to that page's 'Join the waitlist' links to another page (for example /?src=google#waitlist), and waitlist.js reads src after utm_source. It travels in the link only; nothing is stored on the device.
- Privacy notice 26.15 adds why we keep sign-up details with the email address (legitimate interest in improving the website).
- Under construction: tab title 'Under construction | Yaglot', matching the heading; 'Or email us at hello@yaglot.com.'
- Claims: 'ways to learn them that research supports' (FAQs), 'made to be enjoyable' (For organisations), 'We're setting out to transform' (Our mission). FAQ 'Is Yaglot an app?' starts 'Yes.'
- Account requests: before changing an account, reply to the email on that account to confirm (founder's step, not on the site).

## Contact form filled in from a link (26 December 2026)

- Topics: General question, Feedback or a problem, Account, Suggest a language, Organisations, Working with us, Something else. 'Account' is for app account requests (founder decision).
- When the topic is Account, a hint under Email says 'Use the email address on your Yaglot account.' in the same red bold style as the warning messages (founder decision, 27 December 2026); it steps aside while an email warning shows. It never fills in the email.
- After reading them, the page removes topic and message from the address (history.replaceState), so they don't stay in browser history and a reload doesn't refill the form. Leading spaces are trimmed, trailing ones kept.
- contact?topic=...&message=... picks the topic (any capitals) and fills the message box. Only these two are read; the message goes in as plain text, never HTML, cut to 1,000 characters, and the word counter updates. The app opens contact?topic=account&message=... for a date of birth change.

## Never say 'for English speakers' (founder decision, 26 December 2026)

Say 'Our first course teaches Mandarin' or 'starting with Mandarin', never 'for English speakers' or 'to English speakers', which sounds exclusive. Say how a language 'differs from yours' (or 'from their own'), never 'differs from English' (founder decision, 26 December 2026).

## Sign-up source and fresh scripts (26 December 2026)

- The waitlist's Page column shows the page someone was reading just before, for example '/ from /mission', worked out from the browser's referrer at sign-up. Nothing is stored on the device. Privacy notice 26.14 lists it.
- visit.js, waitlist.js and blog.css load with ?v=date, like weather.js. Change the date whenever the file changes, so phones fetch the new copy at once.
- The logo has width="228" height="72" so the header never jumps while it loads.

## Home and FAQ wording (founder decisions, 25 December 2026)

- 'Can I get a refund?' sits last in Plans and prices (founder decision, 27 December 2026): full refund within 14 days of paying, then cancel at any time and keep learning until the plan ends; App Store and Google Play purchases are refunded by them. 'contact us' is plain text, not a link (founder decision, 2 January 2027). It must match the app's refund wording. /faqs#refund opens this answer and scrolls to it. The app's Help page no longer links here (2 January 2027), but keep the id for links already shared. Any question with an id works the same way. The terms explain refunds under 'Changing your mind' (2 January 2027).
- An answer with two paragraphs has 12px between them.
- Hero subtitle: 'We're transforming the way you learn languages!' with the star doodle (founder decision, 30 December 2026; the banner above already names Mandarin and says 'Coming soon!'. From 25 December it was 'A new way to learn Mandarin. Coming soon!').
- Feature cards keep to about 20 words each, so they read quickly on a phone.
- FAQ 'What does Yaglot mean?': 'Ya' means you, and 'glot' comes from the Greek word for tongue, which also means language.
- The FAQs also answer 'Should I choose Traditional or Simplified?', 'Will I learn to speak and understand?' and 'What will Yaglot be like to use?' (the last one says we'll share it closer to launch).

### One main action per screen

Count only the page content, not the header. A screen shows at most one filled button. If a page needs a second action, make it a link. The header 'Join the waitlist' goes to the postcard's words and form (#waitlist) and stops below the sticky banner and header, using only the scroll padding in section 9 (no extra scroll margin). The email box is then on screen at every width, 320 by 568 included. On tablet and phone the postcard picture sits above, out of view. Coming from another page, the home page aims again once its fonts have loaded, unless the visitor has already scrolled.

### Form flows

**When we check.** When the visitor presses the button. Never while typing or when they leave a box (GOV.UK pattern, approximate), except the Message word limit, which shows as soon as it goes over 250 (founder decision, 13 December 2026).

**What happens on a problem.** Nothing is sent. Every problem shows at once, each warning under its own box. The cursor jumps to the first one, which reads its warning out (section 9). A warning disappears as soon as the visitor types in that box.

| Box | Problem | Warning |
|---|---|---|
| Name | Empty | 'Enter your name.' |
| Email | Empty | 'Enter your email address.' |
| Email | Not like name@example.com | 'Enter a valid email address.' |
| Message | Empty | 'Write your message.' |
| Message | Over 250 words | 'Keep your message to 250 words.' |

Warnings say what to do in a few words, without 'Please' (founder decision, 13 December 2026), and never use words like 'invalid' or 'error'. The waitlist forms use the same email warnings.

**Sending.** The button reads 'Sending…', keeps its width and focus and cannot be pressed again (section 7). A `role="status"` area says 'Sending…' to screen readers. The result shows after one second at the earliest, so 'Sending…' never flashes. The sheet's script answers every send, and only an answer saying it was saved (`ok: true`, or `result: 'success'` from the older script) counts as done. A network failure, any other answer or no answer within 15 seconds shows the failure message. The forms send URL-encoded text without 'no-cors', so the browser can read the answer without an extra check request; the visit counter still sends without waiting for an answer.

**Robot checks (Contact).** Robots fill the hidden 'Leave this empty' box or send within 3 seconds of the page opening.
- If the button is pressed within 3 seconds of the page opening (autofill, a pasted message or a quick person), 'Sending…' stays until 3 seconds have passed and then the message is sent as normal. The 15 seconds start from then. Never show a failure for the time rule.
- If the hidden box is filled, nothing is sent and 'Thank you!' shows quietly. This is the one case where a success message shows without a send.

**Success.** The waitlist shows 'You're in!' and 'We'll let you know as soon as we're ready.' The contact form shows 'Thank you!' and 'Your message is on its way. We aim to reply by email within 3 working days.' Both use the same layout, with no tick. A centred 24px heading in fg sits 8px above one line of text, with 24px of space above and below. The cursor moves to the heading so screen readers announce it.

**Failure.** A network failure, 15 seconds with no answer, or an answer that doesn't say the details were saved counts. Keep the form and what was typed, and the button reads its normal words again. Show 'Something went wrong. Try again or email us at hello@yaglot.com.' (no 'Please', founder decision, 13 December 2026) under the button, in a `role="alert"` area so screen readers read it out. hello@yaglot.com is a mailto link (section 7) and stays on one line with 'at'. The message sits 18px under the button on both forms and in text-body bold accent-active. If it is below the screen, as on phones, it scrolls gently into view (at once with reduced motion). Focus stays on the button, or the box where Enter was pressed. Apart from the hidden box above, never show a success message when nothing was sent.

### Links that pick a topic

Add '?topic=' and the topic's name to a contact link to pick it, with '%20' for each space, for example contact?topic=Working%20with%20us. Matching ignores capital letters. Any other value leaves General question. Use this whenever a page points people to one topic.

### Writing style

- British English (programme, organise, colour).
- Sentence case for buttons, headings and labels.
- Plain words and short sentences a 14-year-old could follow.
- Single quotes, with double quotes inside them.
- No em dashes and no dashes used as dashes. Use a full stop, a comma or 'to'.
- No Oxford comma unless the sentence is unclear without it.
- Avoid colons in sentences. Use lists or two sentences.
- No invented numbers or claims, no prices and nothing confidential.
- Page names are in sentence case when they stand alone (page title, heading, footer link: 'Privacy notice', 'Terms and conditions'), and all lower case inside a sentence: 'Read our privacy notice', 'Read our terms and conditions', 'See our page for organisations' (founder decisions, 26 December 2026; capitals in sentences were tried and turned down on 30 December 2026).
- Waitlist offers say 'Be first to hear about early access and launch offers', never 'exclusive price' (founder decision, 25 December 2026).

## 9. Accessibility

Every Yaglot page must work for people who use a keyboard, a screen reader, zoom or reduced motion, so we aim for WCAG 2.2 level AA.

In the UK the Equality Act 2010 expects businesses to make reasonable adjustments for disabled people, and WCAG 2.2 AA is the usual yardstick (approximate). Figures were measured on 18 November 2026 with axe-core and Playwright on all nine pages at 1440, 390, 360 and 320px.

### Colour contrast

Contrast is how much text stands out from its background. Small text needs 4.5 to 1. Large text (24px, or 19px bold) needs 3 to 1 (WCAG 1.4.3, approximate). Logos are exempt. Every token's ratio is in section 5. These pairs need care.

| Text on background | Where | Size | Ratio | Rule |
|---|---|---|---|---|
| accent-on on accent | 'Join the waitlist', every page | 19px bold | 4.0 to 1 | Passes only as large text, so button text is always text-button |
| link on cream or surface | Links in text, '← Back to the home page', 'privacy notice' under both forms, FAQ links | 16 to 18px bold | 5.4 to 5.8 to 1 | Pass. Terracotta here would fail (4.3 to 4.4 to 1) |
| accent on surface | Phrase-card characters (text, but large) | 32 to 40px | 4.3 to 1 | Pass (large) |
| accent-active on cream | Warnings | 16px | 7.5 to 1 | Pass |
| accent-on on olive | 'Send message', 'Get in touch' | 19px bold | 4.7 to 1 | Pass |
| navy on surface | FAQ 'ya' and 'glot', 'ALMOST THERE' | 16 to 18px | 8.4 to 1 | Pass |
| placeholder on white | Example text in boxes | 16px | 4.6 to 1 | Pass, just. Do not lighten it |
| accent-active or fg on any light background | Warnings, headings, labels | All | 7.4 to 18.4 to 1 | Pass |

### Non-text contrast

Borders, icons and focus outlines need 3 to 1 against what is next to them (WCAG 1.4.11, approximate). Ink borders measure 10.5 to 13 to 1 and the LinkedIn square 3.2 to 1. The social icons are brand logos, recognised by their white glyphs (21 to 1 on black). The accent-active outline passes on light backgrounds (6.3 to 7.5 to 1) but is only 2.4 to 1 on the footer, so the footer uses accent-on (16.3 to 1).

### Focus, keyboard and targets

- **Focus visible (2.4.7).** You can always see where the keyboard is. Every link, button, box and FAQ question shows a 3px accent-active outline, 3px away. In the footer the outline is accent-on cream #f7f0e3 only (founder decision).
- **Focus not obscured (2.4.11).** The focused item must never hide under the sticky banner and header. Set `scroll-padding-top` to the measured sticky height plus 12px. That is 140px from 769px up (128px sticky), 132px at 761 to 768px (120px sticky) and 91px at 360 to 760px (79px sticky). Below 360px, and on screens 500px tall or less (400% zoom, a phone held sideways), the banner and header scroll away, so it is 12px. The header 'Join the waitlist' link uses the same offset and nothing else adds to it.
- **Keyboard (2.1.1).** Everything works without a mouse, with no traps.
- **Skip link (2.4.1).** People can jump past repeated parts. A 'Skip to main content' link, the first thing in the page (before the banner and its weather icon), appears on focus and moves focus to `main`.
- **Target size (2.5.8).** Things you tap are at least 24 by 24px or spaced apart (approximate). Our own rule is 52px buttons and boxes on every device (the header button is 48px on phone), and 44px link tap areas on phone, both tablets and any touch screen (section 7).

### Zoom, reflow and spacing

- **Reflow (1.4.10).** At 320px wide, which equals 400% zoom on a computer, nothing scrolls sideways. Below 360px the header wraps and scrolls away (section 7), which also makes 19px button text fit. On screens 600px tall or less nothing sticks, so the sticky parts never take a third of the screen.
- **Resize text (1.4.4).** Text zoomed to 200% stays readable with nothing lost.
- **Text spacing (1.4.12).** Text still fits when readers widen line, letter and word spacing. On phone the header button's words wrap and the button grows taller rather than spill out (section 7).

### Structure and wording

- **Page titles (2.4.2).** Each tab names its page.
- **Headings and landmarks (1.3.1).** One h1, then h2 and h3 in order, inside `header`, `nav`, `main` and `footer`. Footer headings are h2, styled as small ochre headings. The banner is a region landmark named 'Announcement'.
- **Link text (2.4.4).** Each link says where it goes. The '←' is hidden from screen readers. The social and ico.org.uk links say '(opens in a new tab)'.
- **Alternative text (1.1.1).** Pictures that carry meaning get a short description. Doodles get `alt=""`. The Taiwan map gets one short sentence.
- **Language (3.1.1 and 3.1.2).** Pages have `lang="en"`. Chinese characters have `lang="zh-Hant-TW"` and pinyin `lang="zh-Latn-pinyin"`, so screen readers pronounce them.

### Forms

- **Labels (3.3.2).** Every box has a visible label, the waitlist's 'Email address' included (section 7).
- **Required fields (3.3.2).** Name, Email and Message use `required`. Topic always has an answer, so its label stays 'Topic'.
- **Autocomplete (1.3.5).** Name and email boxes use `autocomplete="name"` and `autocomplete="email"`.
- **Errors (3.3.1 and 3.3.3).** Problems are explained in words. Both forms set `aria-invalid`, link warnings with `aria-describedby` and move focus to the first problem, which reads its warning once. Warnings have no `role="alert"`, so nothing is read twice and several warnings never cut each other off. If the cursor is already in that box (Enter pressed there), it leaves and comes back so the warning is read. Other warnings are read when people reach their boxes.
- **Status messages (4.1.3).** Put 'Sending…' in a `role="status"` area. The button uses `aria-disabled`, not `disabled`, so focus never drops to the page while sending. When the thank-you appears, move focus to its heading (`tabindex="-1"`) and leave it out of the live area, so it is read once. The failure message uses `role="alert"`, is shown and filled in one step and leaves focus where it was.

### Motion

Nothing may flash more than three times a second (2.3.1). Looping animations keep running (founder decision, 26 November 2026; accepted exception to WCAG 2.2.2, pause stop hide). With reduced motion (`prefers-reduced-motion`) they stop completely on every page, the home page and the banner dots included (founder decision). There is no 5-second stop. WCAG 2.2.2 (approximate) asks for a way to pause loops that last over 5 seconds, and the reduced-motion setting is the way we offer.

- With reduced motion, stop the phrase-card float, star, bell, banner dots, 'Reach out' dots, monkeys, heading slide-in, progress bar and smooth scrolling. Each stops at rest, never mid-move. Phrase cards sit at their starting place and dots and the star stay fully visible.
- The weather and its switch don't appear at all with reduced motion. For everyone else, sunshine shows the page with nothing moving.
- The button press may stay. It is short and only happens when people press.
- Put the reduced-motion block last in each page's styles so it wins.

### Testing routine

Run in this order on every change, using Chrome's device toolbar for widths.

- [ ] Run axe DevTools or Lighthouse (free browser tools) on each changed page at 1440, 1180 (touch, tablet sideways), 820 and 390. Check any new colour pair against section 5.
- [ ] At 1440, use only the keyboard. Tab and Shift+Tab through the page. Check the outline shows, is cream in the footer and is never under the header.
- [ ] Open and close each FAQ with Enter and with Space. The chevron points down when closed and up when open.
- [ ] Block script.google.com first, so no real message is sent. Submit both forms empty, with a bad email and with 501 words in Message. Check each warning sits under its own box and clears when you type there. Check nothing typed is lost.
- [ ] Zoom the browser to 200% and then 400%. Nothing is cut off and nothing scrolls sideways.
- [ ] At 820, 390, 360 and 320, check there is no sideways scrolling and taps reach 44px.
- [ ] On a real phone, open the keyboard in each form. The box and its warning stay visible.
- [ ] Turn on reduced motion (system settings or Chrome DevTools Rendering). Nothing loops, floats or slides in.
- [ ] Apply a text spacing bookmarklet at 1440 and 360. Nothing is cut off.
- [ ] Listen with VoiceOver (Mac or iPhone) or NVDA (Windows). Check the title, headings, Chinese and pinyin, image descriptions, warnings and thank-you messages.

## 10. Gaps to fix

Every place where the site does not yet follow the rules, most serious first. Founder decisions stay here until the site is changed. All other gaps found in the 18 November 2026 review were fixed in the final build pass that day.

| Issue | Page and width | Rule | Fix |
|---|---|---|---|
| The hello@yaglot.com link in the failure message stands out from the message only by colour (link #9b4d2f in accent-active #833f26 bold text, about 1.2 to 1, axe 'link-in-text-block') | Home waitlist and Contact failure message, all widths | Sections 7 and 9, WCAG 1.4.1 | Founder decision (18 November 2026): keep it as it is, links underline on hover only. Accepted exception; revisit if users report trouble |

## Standards

The rules lean on WCAG 2.2 AA, Apple's Human Interface Guidelines, Material 3 and the GOV.UK Design System. Those sites could not be opened while this was written, so every value quoted from them is marked '(approximate)'.

## Decision history

This is Part B. It is the earlier DESIGN.md, kept as it was apart from headings moved down two levels and a few words changed to suit a public file. Where Part A now says something different, the old value stays and is followed by '(superseded, see section N)'.

### Yaglot Design System

> Warm parchment canvas, terracotta accent, Noto typography, approachable human tone.


#### 0. Doodle redesign (November 2026)

The site uses a hand-drawn, felt-tip doodle style. This section is the summary; sections 1 to 11 give the details. All of them describe the live site.

**Illustrations** (`images/illustrations/`; the website's big pictures are in the comic style since 2 January 2027, WebP and JPEG from Yaglot visual; small doodles are SVG made with rough.js)
- Comic style (founder decision, 31 December 2026): coloured-pencil texture, firm dark outlines, clear bright colours and the same people as in the app. Blog pictures keep the simple flat style. Course scenes never go on the website
- Illustration palette: sky `#ddeefa`, sea `#a9d2e6`, leaf green `#8cc084`, deep green `#5a9a5f`, sunny yellow `#f6c453`, persimmon `#d9573b`, orange `#ef9a4a`, sand ground `#eadcbc`
- Taiwan scenes:
  - Hero panorama (`hero-comic`, 1800 × 900): a wide, pale, empty sky over green mountains, a temple with red lanterns, a picnic with a map and a small brown dog, a high-speed train, two friends walking, a friend waving from a light-blue scooter, the sun with beams and Taipei 101
  - Taiwan map (`taiwan-map-comic-2`, see-through background): a compass, a small red heart in Miaoli (founder decision, 5 December 2026), plane, Taipei 101, old houses with lanterns, wind turbines, mountains, a lake, high-speed train, temple, black-faced spoonbill, Formosan black bear, hot-air balloon, lighthouse, a whale, a sailing boat and islands
  - Night market (waitlist postcard, `market-comic`): a crescent moon, glowing lanterns, three striped stalls (grilled squid, steamed buns, bubble tea and fruit), shoppers of different ages and a cat; no signs. Beside the form the crop changes with the width (`object-position` 54%, 30% and 20% from 1024, 1100 and 1280px), so people aren't cut off
  - Kenting beach (construction and 404 pages, `kenting-beach-comic`): two people building a sandcastle with a tower like Taipei 101, one bringing water, one drawing in a beach chair, palms, striped umbrella, lighthouse on a hill, sailing boat and a crab with a toy spade; shown in full on phones (not cropped), in a 2px ink frame with the wobbly radius and chunky shadow so its square edges sit neatly on the page, no wider than the 1200px page (1152px) and 40px above the footer wave (24px on phones)
- In pictures, Chinese and pinyin are always centre-aligned: each character and its pinyin syllable share one centre line (nǐ under 你, hǎo under 好), and a word, its pinyin and any English are centred as a group. The centre is judged by eye, so check a close-up and show the founder before it is final (founder decision, 30 November 2026)
- A sun always has beams: short straight golden (#e0a526) lines all round it, clear of the sun's edge, like the hero and Kenting beach suns. A picture shows either day (sun) or night (moon), never both (founder decisions, 30 November 2026)
- Cartoon people in side-on, active poses (walking, pointing, kneeling, lifting), not stick figures; every person looks different (hair, clothes, skin tone, age), never repeated across pictures
- Doodle star, bell and three monkeys (no emoji GIFs); the monkeys are layered (face, expression, hands) and animated with CSS to match the original emoji
- Taipei 101 appears only in the hero, as a landmark on the map and as the beach sandcastle
- Drawings must not touch or overlap other lines or picture edges at any screen size

**Surfaces and shapes**
- Hero background: the hero picture's own pencil-sky texture (`hero-sky-comic`, a seamless strip cut from the picture's sky, repeated down the whole hero at the picture's scale) over sky `#ddeefa`; the picture's top edge fades into it over 96px, so the hero reads as one drawing with no seam (founder request, 6 December 2026); paper `#fffaf0`; sand section `#efe7d6`
- Cards and buttons: 2px ink border, wobbly radius (`18px 22px 16px 24px / 22px 16px 24px 18px`), chunky ink shadow (`0 5px 0 0` ink), slight tilt (no more than 0.5° on text cards)
- Wavy SVG edges between sections; squiggle under headings; postcard-style waitlist with stamp
- Banner: soft sand stripes (`#eadcbc` / `#e2d1ab`), warm grey text `#57534e`, three blinking dots (9px, yellow, orange, terracotta, one after another, centred on the text) like the 'Reach out to us at' box on the construction page; text 'We're building our first Mandarin course. Coming soon!'; stays at the top while scrolling on screens wider than 760px (where it fits on one line), scrolls away below that

**Phrase cards**: dark-outlined cards floating in the hero sky band (desktop) or grouped above the picture (below 1024px); characters in terracotta, pinyin and English meaning in muted grey `#5e5d59`, so the characters stand out and learners don't lean on the helpers (founder decision, 10 December 2026).
- Desktop: the hero picture height follows the screen width (`max(420px, 29vw + 215px)`) so the cards always sit just above the mountains
- Below 1024px: cards grouped with 30px between rows and 24px between cards, 44px space above; picture shown at 2.9:1, which trims empty sky so the scene sits right under the cards; on phones (768px and below) it shows 1.4 times closer at 2.25:1, from the picnic to Taipei 101, with the whole sun in view (2 January 2027)

**Text and small details**
- Hero subtitle 26px (20px on phones); doodle star 42px (32px on phones); bell beside the waitlist heading 50px (40px on phones)
- Buttons read 'Join the waitlist' (sentence case)
- Footer headings ochre `#c8963e` (so they don't look like links); link hover light terracotta `#e8a387`; on near-black
- Footer copyright year fills in automatically

**Logo**
- Cream oracle bone tree symbol (甲骨文) in a terracotta circle beside the name 'Yaglot' in Noto Serif Bold (700), circle and name both `#b85c38`
- The symbol's lines are 1.3 × thicker than the original drawing so it holds its own next to the bold name
- Icon shape: a terracotta circle with the cream symbol, used for the browser tab icons (`favicon.ico`, `favicon.svg`, `favicon-96x96.png`) and `images/brand/yaglot_circle.png` (the circle on a transparent background)
- Phone home-screen and app icons (`apple-touch-icon.png`, `web-app-manifest-*.png`) stay full squares, because phones cut them into their own rounded or circle shape
- Icon links (on every page and in `site.webmanifest`) end in a version tag, currently `?v=3` (31 December 2026). The header logo has its own tag, currently `yaglot_circle_with_name.png?v=2`. Raise the number whenever an icon or the header logo file changes, so browsers fetch the new pictures instead of showing their saved copies
- Social preview picture: `images/social-preview-v8.jpg` (1200 × 630, the comic hero since 2 January 2027; `social-preview-v7.jpg` kept for posts already shared, before that the bigger symbol since 31 December 2026; `social-preview-v6.jpg` and `social-preview-v5.jpg` kept for posts already shared; the scene was redrawn from the paler Light sketchbook level 2 hero on 5 December 2026, saved as a 119KB JPEG on 25 December 2026 because WhatsApp drops big previews; `social-preview-v4.png` kept for posts already shared, older copies removed): the logo and 'Language learning that makes sense' (no exclamation mark; was 'Language learning, reimagined!' until 4 December 2026) above the hero scene; not a logo file. To refresh a cached preview, give the picture a new file name, and keep a copy under the old name so posts already shared still show a picture
- The nine logo files, all in `images/brand/` (names use underscores, `_`):
  - `yaglot_name_with_symbol.png`: terracotta symbol and name, transparent (the header logo until 30 December 2026)
  - `yaglot_circle.png`: the circle on its own, transparent
  - `yaglot_circle_with_name.png`: circle and terracotta name, transparent (the main logo and the header logo)
  - `yaglot_name_on_terracotta_with_symbol.png`: cream symbol and name on terracotta
  - `yaglot_name_on_terracotta.png`: cream name on terracotta
  - `yaglot_name.png`: terracotta name only, transparent
  - `yaglot_symbol.png`: terracotta symbol only, transparent
  - `yaglot_symbol_cream.png`: cream symbol only, transparent (for dark backgrounds)
  - `yaglot_logo.png`: cream symbol on a full terracotta square, no transparency (use for LinkedIn and other social media profile pictures; apps show transparent areas as white or black)
- Only these nine are logos. Any logo file added, changed, renamed or removed must be reported to the founder, with the updated files, so their local logo folder stays in step

**Titles and addresses** (full details in the 'yaglot.com: behind the scenes' document)
- Home tab title: 'Learn Mandarin | Yaglot' (founder decision, 28 November 2026: short enough for a tab, keyword first; earlier 'Learning Mandarin, reimagined by Yaglot!' and 'Learning Mandarin, reimagined!', while Yaglot focuses on Mandarin; was 'Languages, reimagined!'. Tab only; Google usually shows this as the search title too). Search description and link preview description (whole-site review 2, 26 December 2026): 'Yaglot is a new way to learn Mandarin. We show you what's different, so tones and characters make sense. Join the waitlist.' (before that, founder decision 4 December 2026: 'We show you what's different, starting with Mandarin. Join the waitlist.') (was 'Founded by a Language and Behavioural Scientist, Yaglot is building its first Mandarin course. Coming soon!', 20 November 2026). Link preview title: 'Yaglot: language learning that makes sense' (was 'Language learning, reimagined!'). The site name 'Yaglot' is given to Google by a WebSite tag in the Home page head. `sitemap.xml` lists every page for Google except the construction placeholder, and `robots.txt` points to it; add any new page to the sitemap. Construction page: 'Yaglot is coming soon!' Under construction tab: 'Coming soon | Yaglot' (was 'Yaglot is coming soon!'). Every other page: 'Page name | Yaglot'.
- Pages live at yaglot.com, yaglot.com/construction (construction.html), yaglot.com/privacy (privacy.html), yaglot.com/terms (terms.html, terms and conditions), yaglot.com/contact (contact.html), yaglot.com/faqs (faqs.html), yaglot.com/mission (mission.html), yaglot.com/team/ (team/index.html), yaglot.com/team/chiawei-wang (team/chiawei-wang.html), yaglot.com/organisations (organisations.html), yaglot.com/careers (careers.html) and yaglot.com/delete-account (delete-account.html); 404.html forwards old addresses such as /privacy to the right page

---

#### 1. Visual identity

Warm, playful and hand-made: a picture book of Taiwan. Coloured-pencil comic scenes sit behind clean, flat interactive elements (buttons, cards, form) with dark ink outlines, so the whole site feels like one drawn page.

**Key characteristics**
- Cream and parchment surfaces, never pure white page backgrounds
- Terracotta (`#b85c38`) for the brand, buttons and Chinese characters (superseded, see section 5)
- Dark brown ink (`#3a2f2a`) outlines on cards, buttons and drawings
- Noto Serif for headings, Noto Sans for body text and UI
- Chunky ink shadows that press down on click
- Wobbly, slightly uneven corners and small tilts
- Three monkeys (see, hear, speak) on the construction page

---

#### 2. Colour palette

All values are hex. Neutrals are warm (yellow-brown undertone), never cool grey.

##### Surfaces

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#f5f4ed` | Page background (parchment) |
| `--surface` | `#faf9f5` | Cards, postcard, phrase cards |
| `--sand` | `#efe7d6` | Features section background |
| `--sky` | `#fffaf0` | Cream paper; header background |
| Hero sky | `#ddeefa` | Hero section background, under the `hero-sky-comic` pencil texture |

##### Text and ink

| Token | Value | Usage |
|---|---|---|
| `--fg` | `#141413` | Headings and main text; footer background |
| `--ink` | `#3a2f2a` | Outlines and shadows |
| `--muted` | `#5e5d59` | Body paragraphs, consent line under the waitlist button |
| `--meta` | `#87867f` | Small print (copyright, privacy page date) (superseded, see section 5) |
| Pinyin | `#5f7146` | Pinyin under Chinese characters (olive) (superseded, see section 5) |
| Footer links | `#b0aea5` | Footer link text; hover `#e8a387`; headings ochre `#c8963e` |

##### Accent

| Token | Value | Usage |
|---|---|---|
| `--accent` | `#b85c38` | Buttons, links, characters, logo (superseded, see section 5) |
| `--accent-on` | `#f7f0e3` | Button text (a warm cream, slightly creamier than the page cream) |
| `--accent-hover` | `#9b4d2f` | Hover (superseded, see section 5) |
| `--accent-active` | `#833f26` | Pressed |

##### Icon tints (feature cards)

`--tint-clay` `#fbe0d6`, `--tint-sage` `#dcedf6`, `--tint-gold` `#fbecc4`, used in turn behind the feature icons.

##### Borders and dividers

- Header bottom: `2px dashed #e2d3b8`
- Postcard dividers: `#d8c9ad` dashes
- Footer divider: `1px dashed #3d3d3a`

---

#### 3. Typography

##### Fonts

| Font | Weights loaded | Usage |
|---|---|---|
| Noto Serif | 400, 500, 600, 700 (superseded, see section 3) | Headings (500); logo name (700, in the image files) |
| Noto Sans | 400, 500, 700 | Body, buttons, forms, banner |
| Noto Sans TC / SC | 400 | Chinese characters |

##### Sizes

Nine text sizes: 14, 16, 18, 20, 24, 32, 40, 48, 60 (plus the hero subtitle at 26) (superseded, see section 3). Headings use fixed steps per screen size so a lower level is never bigger than the one above it. Anything people need to read (including the consent line, form notes, warnings and footer links) is at least 16; 14 is only for small labels. The same kind of text uses the same size on every page.

| Role | Computer (1024px+) | Tablet (769 to 1023px) | Phone (768px and below) |
|---|---|---|---|
| Main heading (hero and every page title: construction, privacy, terms, contact) | 60 | 48 | 40 |
| Section headings | 48 | 40 | 32 |
| Waitlist heading | 40 | 40 | 32 |
| Feature card titles | 24 | 24 | 24 |
| Hero subtitle | 26 | 26 | 20 |
| Lead text (map section, construction description) | 20 | 20 | 18 |
| Page text on Privacy, Terms and Contact (paragraphs, lists, contact intro) and '← Back to the home page' on every page | 18 | 18 | 16 |
| Body text (paragraphs, feature cards, banner, consent line, form notes and warnings, footer links, construction email line) | 16 | 16 | 16 |
| Buttons (superseded, see section 3), footer headings | 16 | 16 | 16 |
| Small text, only for labels people don't need to read closely ('ALMOST THERE', 'Last updated', copyright) (superseded, see section 3) | 14 | 14 | 14 |
| Chinese characters on phrase cards | 40 | 32 | 32 |
| Pinyin (superseded, see section 3) | 14 | 14 | 14 |
| Phrase-card meaning | 16 | 16 | 16 |

##### Visual sizes

| Element | Computer | Phone |
|---|---|---|
| Logo height | 72 | 48 (43 under 375px wide) |
| Doodle star beside the subtitle | 42 | 32 |
| Bell beside the waitlist heading | 50 | 40 |
| Monkey tiles (all three equal) | 140 | 112 (88 at 480px and below) |
| Feature icon in its blob | 40 in 76 | same |
| Stamp box and heart | 64×76, 30×28 | 48×58, 24×22 |
| Squiggle under headings | 120×14 | 96×12 |
| Wavy section edges | 72 tall | 40 tall |

##### Principles

- Headings at weight 500, tight line height (1.1 to 1.25)
- Body line height 1.6 (feature cards 1.65)

---

#### 4. Spacing

- Container: max width 1200px, centred; side padding 24px (16px on phones)
- Sections: hero 80px top (56px on phones); focus 72px / 96px; features 24px / 64px; waitlist 24px / 112px (80px on phones)
- Spacing should always look comfortable on phones and computers; check both after any change

---

#### 5. Corners

| Token | Value | Usage |
|---|---|---|
| `--wobble` | `18px 22px 16px 24px / 22px 16px 24px 18px` | Buttons, inputs, phrase cards |
| `--wobble-lg` | `28px 34px 24px 36px / 34px 24px 36px 28px` | Feature cards, postcard |

Uneven corners keep the hand-drawn feel; no sharp corners.

---

#### 6. Shadows

| Token | Value | Usage |
|---|---|---|
| Button | `0 5px 0 0 var(--ink)` | Primary buttons and the waitlist button |
| Phrase cards | `0 6px 0 0 rgba(58,47,42,0.85)` | Hero cards |
| `--chunky` | `0 6px 0 0 #dccfb6` | Feature cards (12px on hover) (superseded, see section 2) |
| Postcard | `0 8px 0 0 rgba(58,47,42,0.85)` | Waitlist postcard |

Buttons press down on hover (`translateY(3px)`, shadow 2px) and fully on click (`translateY(5px)`, no shadow).

---

#### 7. Components

##### Buttons
- 'Join the waitlist' buttons: terracotta `#b85c38` background, cream text, 2px ink border, `--wobble` corners, weight 700, 16px (superseded, see section 3)
- Every other button ('Send message', 'Get in touch' and future ones): the same, but olive `#5f7146` (class `btn-olive`; pressed `#45532f`), so 'Join the waitlist' stays the one terracotta action
- Button sizes: see 'Button sizes (27 December 2026)'. The waitlist email box matches the button height
- Header: logo 72px tall on computer (48px on phone, 43px on screens narrower than 375px). Computer has 6px of padding above and 7px below (the logo image has a little transparent space of its own); phone has 12px above and below. The button keeps 5px of room underneath for its shadow. The visible space above and below is equal: 14px on computer, 12px on phone. The bar is 87px tall on computer and 79px on phone
- Text: 'Join the waitlist'

##### Phrase cards (hero)
- Surface background, 2px ink border, `--wobble`, small tilt, float animation
- Chinese characters in terracotta, pinyin in olive, meaning in muted text (superseded, see section 5)

##### Feature cards
- Surface background, 2px ink border, `--wobble-lg`, padding 32px 28px, tilts of -0.5°, 0.4° and -0.2°
- Icon in a blob-shaped tinted circle; lifts 6px on hover (superseded, see section 7)

##### Header
- Sticky under the banner, cream frosted background (`rgba(255,250,240,0.94)` + blur), dashed bottom border
- Logo left (72px tall, 48px on phones, 43px under 375px wide), button right; a squiggle draws under the logo on hover, and the logo takes you back to the top

##### Waitlist postcard
- Two halves: night-market picture and form; stacks on screens 1024px and below
- Dashed stamp with the bell, dashed postcard lines
- Email box: 2px ink border, `--wobble`, white, 52px tall (48px on phone), terracotta focus ring (superseded, see section 7); spoken label 'Email address' for screen readers (superseded, see section 7)
- Sends each sign-up to the Google Sheet through Google Apps Script with these fields (no personal data beyond the email):
  - `email`
  - `source`: `landing` (where the form is; other sources may be added later)
  - `device`: `computer`, `tablet` or `phone` (from the browser and screen)
  - `referrer`: where the visitor came from, worked out at sign-up: the link's `utm_source` tag if it has one; the app name when the page is opened inside an app's browser (`linkedin`, `instagram`, `threads`, `facebook`, `messenger`, `x`, `tiktok`, `snapchat`, `pinterest`, `line`, `wechat`, `telegram`, `youtube`); otherwise the referring site as a short name (`google`, `x`, `youtube`, `reddit`, `bing` and so on; any other site is just its name, for example `github`, `bbc`); or `direct`
  - `language`: the browser language (for example `en-GB`, `zh-TW`)
  - `region`: the time zone (for example `Europe/London`, `Asia/Taipei`)
  - `page`: the page the visitor joined from (for example `/` or `/blog/meet-yaglot`)
  - The same email joining again updates its row (newest details, first join date kept in 'First joined') instead of adding a second row. The script is version 4 (27 December 2026, pasted and deployed by the founder): form text is saved as plain text and visits and messages older than 12 months are cleaned up daily. Version 5 (27 December 2026, for the founder to paste) no longer deletes visits, except those from before 28 December 2026 after 12 months, as visitors were told at the time; it is not in this repository, and its code lives in the Sheet's Apps Script project
  - `consent`: which privacy wording the visitor saw: `privacy-27.2` now. Versions are named privacy-YY.N: the year's last two digits, then a count that starts at 1 each year (privacy-27.2 keeps the note that a plan email was sent for 12 months, was 400 days (founder decision, 2 January 2027); privacy-27.1 added the app: account, learning, payments, sharing, keeping times and rights, 2 January 2027; privacy-26.17 keeps visit records as long as they are needed to understand and improve the website, was 12 months; messages and waitlist details stay at 12 (founder decision, 27 December 2026); privacy-26.16 added launch offers to the waitlist consent line; privacy-26.1 was the waitlist only; privacy-26.2 added the contact form; privacy-26.3 added cookie-free visit counting; privacy-26.4 added time on page, scroll depth and FAQ questions opened; privacy-26.5 added time zone and browser language to visits; privacy-26.6 added which social media links were clicked; privacy-26.7 added click and tap positions for a heatmap; privacy-26.8 added the 'don't count me' switch; privacy-26.9 added the weather request to MET Norway; privacy-26.12 keeps visit records for up to 12 months, like everything else (founder decision, 26 December 2026); privacy-26.11 added the remembered weather choice in session storage; privacy-26.10 added the page joined from, lawful bases for every use, the UK-US data bridge, real retention periods, the full list of rights, the company number and address, the version number, and the 'Don't count my visits' button). Make a new version only when the meaning changes (what we collect, why, who we share it with, how long we keep it, or a consent line), not for typo fixes or wording tidy-ups, and change the notice's 'Last updated' date only with a new version, and record the full wording of every version in the 'Privacy versions' document
- Nothing is stored on the visitor's device (no cookies) except what the visitor asks for, so no cookie banner is needed. The weather choice is kept in session storage until the tab closes (founder decision, 26 December 2026). The other exception is the 'don't count me' switch: opening yaglot.com/?notrack saves a single 'yaglot-notrack' note in that browser, only because the visitor asked, and the visit counter then skips that browser. yaglot.com/?track removes it. The privacy notice explains both links (founder decision, 3 December 2026). Since privacy-26.10 the Privacy notice page also has a control that saves or removes the same note. Since 27 December 2026 (founder decision) it's a small link-style button in a sentence, not a big button: 'If you'd rather we didn't count your visits, turn counting off.' When the note is saved it reads 'We're not counting your visits in this browser. If you change your mind, turn counting back on.', and a status line underneath says 'Done.'; it is hidden when the browser already sends Do Not Track or Global Privacy Control, with a line saying visits aren't counted (founder decision, 25 December 2026). The ?notrack and ?track links still work
- Privacy notice page: `privacy.html` at yaglot.com/privacy (the earlier /privacy-notice address forwards there), linked from the consent line and the footer 'Privacy' link; same banner, header and footer as the construction page
- Delete your account page (founder decision, 2 January 2027): `delete-account.html` at yaglot.com/delete-account. Google Play asks for a web page that says how to delete an account. It follows the privacy notice's layout and is linked from there only ('delete your account' under 'How long we keep it'), not from the menu or footer. What we delete, what we keep and for how long come from the privacy notice, so change both pages together. Keep the address, as the app stores use it
- Numbered steps (founder request, 2 January 2027): each number sits in a 30px sand blob (`#e3dac6`) with a dark (`--fg`) 17px number, the same as the app. Never mix blob colours in one numbered list
- Shows 'Sending…' then a thank-you message
- Empty or wrong email is not sent: a warning shows under the box in dark terracotta (`--accent-active`, 16px bold) and the box gets a terracotta outline (superseded, see section 7): 'Enter your email address.' or 'Enter a valid email address.' (no 'Please', founder decision, 13 December 2026) The warning disappears as soon as the visitor types

##### Stealth banner
- Sand stripes, warm grey text, blinking terracotta dot (superseded, see section 6)
- Sticky above 760px wide; scrolls away at 760px and below

##### Footer
- Near-black background, wavy top edge
- Four columns (two on phones), headings light terracotta (superseded, see section 5), links warm silver:
  - **About us:** Our mission, Our team, Blog, Careers
  - **Products:** Yaglot Pro, Yaglot Max, For organisations (one link, founder decision 28 November 2026; was For schools and For businesses)
  - **Help:** Contact us, FAQs, Privacy notice, Terms and conditions
  - **Follow us:** each network's own official logo, drawn to its official proportions (34px); LinkedIn's blue 'in' square (`#0A66C2`, small rounded corners, white 'in' filling the square as in LinkedIn's own logo) only for now (linkedin.com/company/yaglot)
  - **Follow us (19 November 2026):** seven icons in one colour (footer link grey #b0aea5, light terracotta #e8a387 on hover), 24px, grouped by what they are for: Threads, Instagram and Facebook (social); YouTube and TikTok (video); X and LinkedIn (news and work; X first, founder decision, 29 November 2026). Handles: Instagram, Threads, Facebook and X yaglotlabs; YouTube and TikTok yaglot. 44px to tap on phones and tablets
- Links go to the construction page until their pages exist (Our mission, Our team, Careers, Contact us, FAQs, Privacy and Terms go to their pages; For organisations goes to its page; Yaglot Pro and Yaglot Max stay on the construction page for now)
- Our mission page: intro line, 'Why we're here', 'Starting with Mandarin' (our first course is Mandarin, 'More languages are on the way.', with no named next course: founder decision, 26 November 2026) and 'What we believe' (each belief is the short version of the home page card with the same icon, in the same order: Understanding makes it stick, Curiosity keeps it fun, Real life comes first, Encouragement keeps you going, Learning is for everyone, Research leads the way; no page says lessons adapt; 'Starting with Mandarin' ends 'Let us know which language you'd like next.' linking to the contact form with 'Suggest a language' chosen; founder decision, 29 November 2026): six beliefs in one column, each with the matching home page feature icon in a soft coloured blob (60px, 48px on phone), a 20px serif title and the text beside it; no boxes
- For organisations page (/organisations, 28 November 2026): one page for schools, universities, companies, clubs and communities buying Yaglot for their people. h1 'Bring Yaglot to your organisation', lead-in 'Give your staff, members or students a fun, science-backed way to learn Mandarin, with more languages on the way.', 'Who it's for' with three cards in the Mission belief style, companies first as the main audience (founder decision, 29 November 2026): Companies ('Help your team work, travel and build relationships where Mandarin is spoken.'), Clubs and communities ('Learn together as a group while everyone goes at their own pace.'), Schools and universities ('Extra practice between classes that students actually enjoy.'); one column below 1024px, three from 1024px), then 'Be one of the first' ('Our first course is almost ready. Tell us about your organisation and we'll be in touch as soon as group access opens.') and an olive 'Get in touch' button to contact?topic=Organisations. It promises no features or prices
- Our team page (19 November 2026): opens with the founder, Dr Chiawei Wang (PhD in Linguistics, University of Edinburgh), his name linking to his profile page, /team/chiawei-wang (wherever 'Dr Chiawei Wang' appears on the site, it links to his profile page, which links to LinkedIn and ORCID), then the team's expertise (cognitive science, design and technology); 'How science shapes Yaglot' is one fun line ('Science in, fun out. Our research shapes every step of the way…'); the 'Who is behind Yaglot?' FAQ names the founder too; the Home team section says 'founded by a Language and Behavioural Scientist' without the name; 'Where we are' says 'We're a remote team based in the UK. We work from wherever we do our best thinking.' (founder decision, 29 November 2026) (company details stay in Terms and Privacy), and 'Join us' asks 'Love languages or making things people enjoy?'; other people are added later The lead (28 November 2026): 'Yaglot was founded by Dr Chiawei Wang, a Language and Behavioural Scientist with a PhD in Linguistics from the University of Edinburgh. He turns what science shows about language into ways of learning that feel natural, with a team of experts in cognitive science, design and technology.' The profile page keeps 'where he trained to find out how language works…', so the two pages don't repeat each other.
- Profile pages (/team/name, 28 November 2026; founder decision): one page per team member, named by the person's name, not the role. Dr Chiawei Wang's page (/team/chiawei-wang) has '← Back to our team' (text-body-lg bold like every back link: 16px on phone, 18px from 769px; founder decision, 28 November 2026), a round photo (160px on computer, 120px on phone, 2px ink border), the h1 'Chiawei Wang PhD' ('PhD' in muted grey regular sans (not bold), sized so its capitals match the name's lowercase letters (0.76em); 'Dr Chiawei Wang' everywhere else in text; founder decision, 30 November 2026) kept on one line at every width (28 to 40px on phone), 'Founder and CEO' in text-body-lg like the bio (founder decision, 28 November 2026), a two-paragraph bio ('Language and Behavioural Scientist' in capitals here), 'A few fun facts' (three h3 facts in text-title), and 'Find him on' with the LinkedIn and ORCID logos only, 36px with 44px tap areas. Brand logos in their original colours appear only on profile pages; the footer keeps one-colour icons. The profile has no Articles section; article bylines link to the profile instead (founder decision, 28 November 2026). Person structured data names him, his job title, Yaglot, the University of Edinburgh, LinkedIn and ORCID. The header (photo, name, squiggle and role) is centred on phone; from 769px the photo sits left of the name, left-aligned. The back link and the text below stay left-aligned (founder decision, 28 November 2026).
- Careers page: 'No open roles yet, but we'd love to hear from you', then 'We'll post jobs here once we start hiring.' as its own paragraph, and a 'Get in touch' button that opens the contact form with 'Working with us' already picked (contact?topic=Working%20with%20us)
- FAQs page: intro line ('Answers to the questions we hear most. Can't find yours? Contact us.'), then 21 questions in six groups, most important first and similar questions together (founder decision, 29 November 2026): About Yaglot (What does Yaglot mean?, What is Yaglot?, How does Yaglot work?, How is Yaglot different from Duolingo and others?, Who is behind Yaglot?); Learning with Yaglot (languages, experience); Launch and the waitlist; Plans and prices; Organisations; Your privacy. Each question is a card that opens and closes (the same ink border, wobbly corners and chevron as the Topic dropdown); questions 18 bold, answers 18 (16 on phone). Never mention how paid plans work or any prices. Versions are named faqs-YY.N (faqs-26.26 now); record the full wording of every version in the 'Yaglot FAQs versions' document
- Company details (Yaglot Ltd, England and Wales, company number 17220926, registered office) are on the Terms page, which meets the UK requirement; the footer shows only the copyright line
- Contact page: intro line 'We'd love to hear whatever is on your mind. Send us a message here or email us at hello@yaglot.com. We aim to reply within 3 working days.' (founder decision, 31 December 2026: say every way to reach us before the form, never after it), then a form with light grey example text in the boxes, like the waitlist ('Alex Smith', 'you@example.com', 'What's on your mind?') (Name, Email, Topic dropdown: General question, Feedback or a problem, Account, Suggest a language, Organisations, Working with us, Something else; Message) with 'Send message'; a hidden trap field and a 3-second minimum stop robots; sends `form=contact`, name, email, topic, message and `consent` to the same Google Apps Script, saved in the sheet's 'contact' tab (waitlist sign-ups go to the 'waitlist' tab; the script picks each tab by name and creates it if it's missing); Message is limited to 250 words (founder decision, 11 December 2026; was 500), with a counter on the Message label line, on the right ('0 / 250 words', dark terracotta bold when over) and the warning 'Keep your message to 250 words.', shown as soon as it goes over (founder decision, 13 December 2026); Name, Email and Message must be filled in, otherwise a warning shows under each missing box ('Enter your name.', the same email warnings as the waitlist, 'Write your message.') and nothing is sent; the Topic dropdown uses our own arrow (a rounded ink-coloured chevron) instead of the browser's
- Add back later: Pricing (when there is a public price), Investors (when fundraising), more social icons (as each account goes live)

---

#### 8. Component manifest

| Component | Selector | Key classes |
|---|---|---|
| Banner | `.stealth-banner` | `.stealth-dot` |
| Header | `header nav` | `.logo-link`, `.logo-img`, `.btn-primary` |
| Hero | `.hero` | `.hero-text`, `.lead`, `.scene`, `.scene-art`, `.cards` |
| Phrase card | `.char-card` | `.char-card-1` to `-3`, `.char-unit`, `.char-symbol`, `.char-pinyin`, `.char-mean` |
| Focus (map) | `.focus` | `.focus-grid`, `.focus-map` |
| Features | `.features-sec` | `.features`, `.feature-card`, `.feature-icon` |
| Waitlist | `.waitlist-sec` | `.postcard`, `.postcard-art`, `.postcard-body`, `.stamp`, `.waitlist-inline`, `.btn-notify` |
| Footer | `footer` | `.footer-wave`, `.footer-content`, `.footer-bottom`, `.copyright-year` |
| Construction page | `.uc-wrap` | `.uc-art`, `.uc-heading`, `.uc-desc`, `.uc-bar`, `.uc-monkeys`, `.monkey`, `.uc-back` |

---

#### 9. Responsive breakpoints

| Width | Key changes |
|---|---|
| 1024px and above | Phrase cards float in the hero sky; map beside text; postcard side by side |
| Below 1024px | Phrase cards grouped above the hero picture (picture at 7:2) (superseded on phones, see section 6); map above text; postcard stacked |
| 768px and below | Smaller text sizes, one-column feature cards, full-width button, two-column footer, 48px logo (43px under 375px) |
| 760px and below | Banner no longer sticky |
| 520px and below | Smaller banner text |
| 360px | Smallest checked width (superseded, see section 2); no sideways scrolling at any size |

---

#### 10. Motion and animation

| Animation | Timing | Element |
|---|---|---|
| Float | 5 to 6s, staggered | Phrase cards (smaller movement below 1024px); on very wide screens (2500px+) the right-hand card moves further right to stay clear of the sun |
| Star pop | 2s | Doodle star in the hero subtitle |
| Bell ring | 2s | Bell beside the waitlist heading |
| Banner dot blink | 2s (superseded, see section 6) | `.stealth-dot` |
| Feature card lift | 0.25s | `.feature-card` hover (superseded, see section 6) |
| Button press | 0.15s | Buttons |
| Monkeys | about 2.2s each, plus a gentle bob | Construction page: hands cover eyes, ears and mouth like the emoji |
| Progress bar and slide-in | 4s / 0.6s | Construction page |

---

#### 11. Page layout (home)

1. Banner and sticky header
2. Hero: heading, subtitle with star, button, phrase cards and Taiwan panorama
3. Wavy edge, then focus section: Taiwan map beside text
4. Features on sand: six feature cards
5. Waitlist postcard
6. Wavy edge, then footer

The construction page uses the same banner, header and footer around the Kenting beach picture, the three monkeys, a progress bar and a link back to the home page.

---

#### 12. Content guidelines

- **Voice**: Warm, encouraging, straightforward. Good for a secondary school student to understand.
- **Tone**: Approachable and human, not cold or techy.
- **Dashes**: Do NOT use m-dashes. Use single dash or rephrase (superseded, see section 8).
- **Quotes**: Single quotation marks for quotes, double for quotes within quotes.
- **Oxford commas**: Do NOT use (superseded, see section 8).
- **Placeholders**: Short honest placeholders (a dash, a grey block or a labelled stub) instead of invented metrics ('10× faster').
- **Avoid**: Lorem ipsum, generic emoji icon rows, left-border accent cards, purple gradients, warm beige page washes not justified by brand.

#### Design review (18 November 2026)

A visual designer checked every page at 1440, 1024, 768, 390 and 360. Rules that came out of it:

- **Contrast:** 'Last updated' is `#6f6e68`. Buttons and links stay brand terracotta `#b85c38` by choice (cream on terracotta measures 4.3:1, just under the WCAG AA 4.5:1; a darker `#a9532f` was tried and turned down) (superseded, see section 5)
- **Keyboard focus:** anything you can tab to (links, buttons, boxes, FAQ questions) shows a 3px dark terracotta outline (`--accent-active`), 3px away from it (superseded, see section 9)
- **Tap targets on phone:** footer links, the LinkedIn icon and '← Back to the home page' are at least about 44px tall to tap, without looking bigger
- **Form boxes:** contact Name, Email and Topic match the buttons: 52px tall (48px on phone); all text boxes (waitlist and contact) have 18px of space inside on the left and right (superseded, see section 7), so the text and example text line up the same way; the contact form labels (Name, Email, Topic, Message) and warnings are indented 20px (superseded, see section 7) so they line up with the text inside the boxes
- **Reading width:** paragraphs and lists on inner pages stop at about 66 characters a line (superseded, see section 2)
- **Intro spacing:** 20px from the squiggle to the intro line (or 'Last updated'), then 40px to the first content on every inner page (12px when a normal paragraph follows, as on Careers)
- **Waitlist heading:** room for the stamp is 48px (40px on phone), so the heading wraps over fewer lines
- FAQ cards turn slightly darker on hover
- **FAQ cards** sit 16px under their heading with 16px between cards
- **Page titles** use line spacing 1.15 everywhere; intro lines 1.65 like the paragraphs; the base h3 size is 24
- **Tablet edges:** inner page text lines up with the logo at 768
- **Map section on phone:** heading, squiggle and text are all left-aligned
- **Links:** terracotta bold with no underline everywhere (the underline only appears on hover), including 'privacy notice' under the waitlist button (superseded, see section 7)
- **Fixed-height boxes** (waitlist email, contact Name, Email and Topic) have no top or bottom padding, so their text is never cut off on phones; the height alone sets the size
