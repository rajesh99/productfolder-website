# ProductFolder — Current features

**As of:** 2026-12-01 · **Point of view:** the people who use the website, not the code.

ProductFolder is a hosted **help centre** (knowledge base). A business signs up,
and its customers read help articles at an address like
`multinudge.productfolder.com/docs`, in the business's own colours, logo and
navigation. The business's team writes and publishes those articles from a
console in the app.

The first customer is **MultiNudge**, which is moving its help articles here
from Featurebase.

> **Live status.** Everything below is built, tested and merged to `main`. It
> is **not on the public internet yet**. The staging and production hosting is
> set up as scripts (Cloudflare Workers), but the deploy waits on the Supabase
> projects, DNS and a few other items listed in [roadmap.md](roadmap.md). The
> planned addresses are `staging.productfolder.com` (staging),
> `productfolder.com` (the app) and `<site>.productfolder.com` (help centres).

There are three kinds of people on the website:

| Who | What they do | Where |
| --- | --- | --- |
| **Reader** | Reads and searches a help centre. No account needed. | `<site>.productfolder.com/docs` |
| **Writer / team member** | Writes articles, organises collections, sets the look of the help centre. | The app, under **Help sites** |
| **Account owner** | Signs up, runs the team, invites writers, handles billing. | The app |

---

## 1. For readers: the public help centre

### 1.1 Each help centre has its own web address

- Every help centre lives on its own subdomain: `acme.productfolder.com`.
- Opening the bare address (`acme.productfolder.com`) takes the reader to the
  help centre home at `/docs`.
- A help-centre address only ever shows the help centre. Sign-in, the console
  and other app pages are not reachable there.
- A help centre that its owner has taken offline is not shown to anyone.

### 1.2 Pages a reader sees

| Page | Address | What is on it |
| --- | --- | --- |
| **Home** | `/docs` | The help centre's collections, in the order the team chose, each with its articles. |
| **Collection** | `/docs/<collection>` | The collection's title, description and its articles in order. |
| **Article** | `/docs/<collection>/<article>` | The article, an "On this page" table of contents built from its headings, breadcrumbs, a sidebar menu of all collections and articles, and **Previous / Next** links that run across collections. |
| **Search results** | `/docs/search?q=…` | A count of results, then each matching article with a short snippet, matches highlighted. |

### 1.3 Search

- A search box sits in the header of every help-centre page.
- It finds words in article titles and text, and forgives small typos in
  titles (searching "taly" still finds "Tally").
- It only ever shows **published** articles of **this** help centre — never
  drafts, never older versions, never another business's articles.
- An empty search shows a prompt; a search with no matches says so.
- The search page is hidden from search engines (`noindex`).

### 1.4 The help centre wears the business's brand

- Colours (background, text, primary/button colours and so on) and corner
  roundness come from the business's own theme.
- The header shows the business's logo and navigation links; the footer shows
  its footer columns and links.
- Articles can contain headings, bold and italic text, links, bulleted and
  numbered lists, images and **callout** boxes.

### 1.5 Links keep working when articles move

- When a writer changes an article's or a collection's web address, a reader
  following the old link is sent to the new one automatically.
- Each page has a proper title, a description taken from the article's
  excerpt, and a canonical address for search engines.

### 1.6 Safety for readers

- Article content is shown from a fixed list of allowed elements; scripts and
  unsafe links can never reach the page.
- Images come only from the help centre's own image storage.

---

## 2. For writers: the console

A team member signs in to the app, opens their team, and goes to **Help sites**.

### 2.1 Help sites list

`/home/<team>/sites`

- Lists every help centre the team publishes, with **Live** / **Offline**,
  how many collections and articles it has, and buttons for **Articles**,
  **Theme**, **Settings** and **Open site ↗**.
- Help centres are **set up for the customer by us**. If the list is empty it
  says "We set them up for you, so ask us." (Creating a site from the console
  is on the roadmap.)

### 2.2 Articles list

`/home/<team>/sites/<site>/articles`

- A table of articles with **Title**, **Collection**, **Status** and
  **Updated**, which can be filtered by collection.
- Status is one of **Draft** (never published), **Published**, or
  **Unpublished changes** (published, with newer edits waiting).
- **New article**: pick a title, a collection and a web address. The address
  is suggested from the title.
- If the help centre has no collections yet, the page asks for one first.

### 2.3 Collections

The **Collections** dialog on the articles page:

- Add a collection (title and web address), rename it, give it a description.
- Change the order readers see with **Move up / Move down**.
- Delete a collection, after a confirmation. A collection that still has
  articles can't be deleted, and the dialog says why.
- Two collections on one site can't share a web address, and the word
  `search` is kept free for the search page.

### 2.4 The article editor

`/home/<team>/sites/<site>/articles/<article>`

- A rich-text editor with a toolbar for **Heading**, **Subheading**, **Bold**,
  **Italic**, **Link**, **List**, **Numbered list**, **Image** and **Callout**.
- Title, a one-sentence **excerpt** (shown under the title and in search
  results), the collection and the web address can all be edited. The editor
  warns that changing the address redirects old links.
- **Autosave**: the draft saves itself as you type and shows **Saving… /
  Saved / Unsaved changes**. **Save draft** saves straight away.
- **Pasted content** from other pages is cleaned down to what the help centre
  can show.
- **Links** may be `https://`, `mailto:` or a path on the same help centre;
  anything else is refused with a message.
- **Images**: drop, paste or pick a PNG, JPEG, WebP or GIF up to 5 MB. The
  editor shows "Uploading <name> · <size>" and then the image. Publishing
  waits until uploads finish.
- **Size limits**: excerpts and collection descriptions up to 1000 characters;
  very long articles are refused.

### 2.5 Preview, publish and undo

- **Preview** shows the draft exactly as readers would see it, in the help
  centre's theme, with a banner saying readers still see the published
  version. Preview is private to the team and hidden from search engines.
- **Publish** (or **Publish changes**) makes the draft what readers see. An
  article must have a title before it can be published, and the editor says
  so.
- After publishing, readers keep seeing that version until the next publish,
  even while the writer keeps editing.
- **Discard changes** puts the draft back to the published text.
- **Unpublish** takes the article off the help centre without losing it.
- The editor shows when the article was last published, or "Not published yet".

### 2.6 Theme and brand

`/home/<team>/sites/<site>/theme`

- **Import from your existing site**: paste the business's own website address
  and click **Extract**. ProductFolder reads that page and suggests a colour
  theme, a logo and navigation/footer links, shown in a preview next to the
  current look.
  - **Use these** copies the suggestions into the forms below; nothing is saved
    until you save those forms. **Discard** throws them away.
  - Colour pairs that would be hard to read (failing the WCAG AA contrast
    check) are left at the default, and the page says how many.
- **Theme form**: set each colour and the corner roundness, with a live
  preview, then **Save theme**.
- **Structure form**: logo URL, header navigation links, footer columns and
  their links, then **Save structure**.

### 2.7 Help-centre settings

`/home/<team>/sites/<site>/settings`

- **Site name** — shown in the browser tab and search results.
- **Address** — shown read-only; we set it up, because changing it breaks
  readers' saved links.
- **Visible to readers** — switch the whole help centre offline and back.
  Articles and drafts are kept while offline.
- **Custom domain** — shown as "Next release".

### 2.8 Who can write

- Anyone who is a member of the team can write and publish on all of the
  team's help centres. Writers are invited through the team's standard
  **Members** page.
- A team member can never see or change another team's help centres, drafts
  or images. This is enforced in the database and proven by automated tests.

---

## 3. For account owners: the app around the help centre

These come with the Makerkit base the product is built on.

- **Sign up / sign in** with email and password, email verification and
  password reset. Two-factor authentication (MFA) is supported.
- **Personal account** with profile settings, and **team accounts**: create a
  team, switch between teams, team settings and profile.
- **Members and invitations**: invite people by email, assign roles, accept an
  invitation through a join link.
- **Billing** pages for personal and team accounts (Stripe). Product pricing
  for ProductFolder itself is not defined yet.
- **Light / dark mode** toggle in the app.
- **Super-admin** area for the platform operator to look up accounts.

### 3.1 The marketing website

- Home, pricing, FAQ, contact, blog, changelog, and the cookie, privacy and
  terms pages exist, mostly with the base template's content.
- The app's `/docs` link currently sends visitors to the home page, until
  ProductFolder's own guide is published.

---

## 4. Not in the product yet

Kept out of the first release on purpose (decision K2). Each is on the
[roadmap](roadmap.md) or recorded in `todo-consider/`.

- Creating a help centre from the console; several brands switched from one
  console; per-site permissions.
- Custom domains (`guide.multinudge.com`) and serving under a business's own
  site (`www.multinudge.com/guide`).
- "Was this helpful?" feedback, Ask AI, analytics.
- Languages other than English; nested collections; tables, code and video
  blocks; version history; article authors.
- Importing articles from Featurebase (MultiNudge's content is retyped).

---

## Sources

- Product scope: [requirements.md](requirements.md) §2,
  [phase 4–6 spec](specs/2026-11-26-phase-4-6-help-centre-design-aishwarya-veersoft.md),
  [KB-first decisions K1–K9](decisions/2026-11-26-kb-first-decisions.md)
- Theming and brand: [phase 1 spec](specs/2026-09-05-phase-1-customization-core-design.md),
  [phase 2 spec](specs/2026-09-07-phase-2-brand-extraction-design.md)
- Addresses and hosting: [phase 3 spec](specs/2026-09-24-phase-3-how-we-provide-it-design.md),
  [staging and release deploy spec](specs/2026-11-30-staging-release-deploy-design-aishwarya-veersoft.md)
- Screens: [help-centre mockups](screens/2026-11-26-screens-kb-help-centre-aishwarya-veersoft.html)
- What was built, by milestone: `.claude-sessions/` (2026-11-18 to 2026-11-29)
- Pages in the app: `apps/web/app/[locale]/` and the strings in
  `apps/web/i18n/messages/en/sites.json`
