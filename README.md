<div align="center">

# Lenity Hearts — Website

The website of **Lenity Hearts Organisation (LHO)**, a community-based organisation in Luweero District, Uganda.

[**Visit the live site →**](https://lenity-hearts-international.vercel.app)

![The Lenity Hearts website on desktop and mobile](docs/preview.jpg)

</div>

## Run it locally

Requires Node.js 20.9 or newer.

```sh
git clone https://github.com/bahatipatrick87/LenityHeartsInternational.git
cd LenityHeartsInternational
npm install
npm run dev        # http://localhost:3000
```

Before pushing, check with `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`.

## Edit the content

All text and data live in `src/content/`:

| File | Contents |
| --- | --- |
| `site.ts` | Contact details, locations, form links, main menu |
| `team.ts` | Team members, roles, bios and photos |
| `governance.ts` | Values, objectives, governance and safeguarding (from the constitution) |
| `programs.ts` | Areas of focus, programmes, impact figures and MHASI updates |
| `donations.ts` | Payment details and the suggested donation amounts |
| `articles.ts`, `gallery.ts` | Stories and photos |

To add a team photo, put it in `public/images/team/` and set `photo` for that person in `team.ts`.

## Donations

Donations are in US dollars, one-time or monthly. Donors pay by card, Mobile Money or bank transfer. Card payments go
through a Flutterwave payment link (`online` in `donations.ts`), because Stripe and PayPal don't serve Ugandan
organisations. Each method switches on as soon as LHO's official details are filled in. Card numbers are never entered
on this site.

## Deployment

Hosted on Vercel. **Every push to `main` deploys automatically.** After a deploy, run `npm run warm-images` so
photos load instantly for the first visitors.

For a custom domain, add it in Vercel (Settings → Domains), set `NEXT_PUBLIC_SITE_URL` to the new address, and
redeploy.

## Still needed from LHO

- [ ] Payment details: a Flutterwave payment link, Mobile Money number and bank details
- [ ] A custom domain (planned for later; the site stays on Vercel for now)
- [ ] The registration number for the footer
- [ ] Photos and bios for team members still showing initials
- [ ] A high-resolution logo
- [ ] Turn off the Google sign-in requirement on the volunteer and membership Google Forms

---

<div align="center">

[lenityheartsinternational@gmail.com](mailto:lenityheartsinternational@gmail.com) · +256 784 686 120 · *We Rise by Lifting Others.*

</div>
