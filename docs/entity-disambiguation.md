# Entity and brand disambiguation pack

[Back to README](../README.md)

Other, unrelated organizations use the name "MAD Ventures". This file is the
single reference for how MAD Ventures Holdings LLC describes itself on
Crunchbase, GitHub, LinkedIn and directories, so every listing says the same
thing and points to the same website.

Everything here is already public on the site or in this repository. Fields
marked "Founder to supply" are deliberately blank: do not guess them.

## Canonical text

Paste these exactly. Do not reword them per platform.

### One-liner

> MAD Ventures Holdings LLC is an independent software company that builds software to help companies work better.

### Short bio

> MAD Ventures Holdings LLC is an independent software company founded by Michael Daley. It develops software that helps people understand what matters, make clearer decisions, and move work forward. Its official website is www.madventuresholdings.com. It is not affiliated with investment firms or other organizations that use the name MAD Ventures.

### Standard bio

> MAD Ventures Holdings LLC is an independent software company founded by Michael Daley. It develops software that helps people understand what matters, make clearer decisions, and move work forward.
>
> The company has four software initiatives in development: OperisIQ Social Intelligence, which makes social signals useful for decisions; OperisIQ Financials, for personal financial visibility and control; IMPLEVRA, for operational readiness in regulated, multi-site organizations; and Avenmark Health, whose scope is still being defined. Each is in development, and none is presented as generally available.
>
> The official website is www.madventuresholdings.com. MAD Ventures Holdings LLC is not affiliated with investment firms or other organizations that use the name MAD Ventures.

## Official entity fields

| Field | Use exactly | Do not mix in |
| --- | --- | --- |
| Legal name | MAD Ventures Holdings LLC | "MADVentures LLC" or "MAD Ventures LLC" as a legal name. `MADVenturesLLC` is the GitHub handle only. |
| Brand name | MAD Ventures Holdings (short: MAD Ventures) | Taglines or product names appended to the company name |
| Also known as | MAD Ventures, MADVentures, MADVentures LLC | Any other firm's trading name |
| Canonical URL | `https://www.madventuresholdings.com/` | Product domains, old paths, or any other firm's website |
| Founder | Michael Daley | Credentials, titles at other employers, or profiles of other people with the same name |
| Category | Software | Venture capital, private equity, investment management, financial services, consulting |
| Public contact | `Michael@MADVenturesHoldings.com` | Personal email addresses or phone numbers |
| GitHub | `https://github.com/MADVenturesLLC` | Personal GitHub accounts |
| LinkedIn, X, other profiles | Founder to supply. Add only profiles the company controls. | Profiles of other "MAD Ventures" organizations |
| Founded date, headquarters, employee count | Founder to supply from company records | Estimates |
| Funding, investors, revenue | Leave blank | Any figure, round, or investor belonging to another firm |
| Products | OperisIQ Social Intelligence, OperisIQ Financials, IMPLEVRA, Avenmark Health, each "in development" | Customers, launch dates, availability claims, or retired products |

The same identity is published on the website as schema.org structured data.
The source is `ENTITY` in [`lib/portfolio.ts`](../lib/portfolio.ts), and
`npm run verify` rejects any property or profile link that is not listed
there. When a new owned profile is confirmed, add it to `ENTITY.sameAs`, to
the verifier's `OWNED_PROFILES` list, and to the table above in one change.

## Crunchbase action checklist

Crunchbase's help pages describe profile editing as open to any registered
user, with no ownership link between a profile and an account. Menu labels may
have changed since those pages were written, so treat the navigation steps as
a guide and confirm them on screen.

### 1. Check what already exists

- [ ] Search Crunchbase for `MAD Ventures`, `MADVentures`, `MAD Ventures Holdings` and `madventuresholdings.com`.
- [ ] For each result, record the profile URL, the website it lists, its location, and its people.
- [ ] Sort each result into one of three groups: ours (lists `madventuresholdings.com` or Michael Daley as founder of this company), unrelated (another firm's website, people, or funding), or mixed (our details sitting on another firm's profile, or theirs on ours).

### 2. Leave unrelated profiles alone

- [ ] Do not edit, claim, or add yourself to a profile whose website is not `madventuresholdings.com`, even if the name matches exactly.
- [ ] Do not add Michael Daley as a team member, or our website, to another firm's profile to "fix" it.
- [ ] Do not copy another profile's funding, investor, or headcount data into ours.

### 3. Create or clean the MAD Ventures Holdings LLC profile

- [ ] Sign in with a registered Crunchbase account. Crunchbase requires a social-authenticated account to contribute.
- [ ] If no profile in step 1 is ours, create one: Resources, then Create Profile, then choose the organization type.
- [ ] If a profile is ours, open it and use Edit from the profile's Actions menu.
- [ ] Organization name: `MAD Ventures Holdings`. Legal name: `MAD Ventures Holdings LLC`. Also known as: `MAD Ventures, MADVentures, MADVentures LLC`.
- [ ] Website: `https://www.madventuresholdings.com/`.
- [ ] Short description: the one-liner above. Full description: the standard bio above.
- [ ] Industry: Software. Do not select venture capital, private equity, or financial services.
- [ ] Founder: Michael Daley. If Crunchbase suggests an existing person profile, confirm it is the right person before linking. Several unrelated people share the name. Create a new person profile if none matches.
- [ ] Leave funding, investors, and acquisitions empty.
- [ ] Enter headquarters, founded date, and employee range from company records only. Crunchbase notes that thin profiles can be removed, so fill the factual fields you can confirm.
- [ ] Save, then view the public profile signed out and confirm the website link opens `www.madventuresholdings.com`.

### 4. Fix mixed records

- [ ] If our details appear on another firm's profile and the field is editable, remove only our details and note what you changed.
- [ ] If another firm's details appear on our profile, remove them the same way.
- [ ] If the field cannot be edited, or two profiles need to be separated or merged, email `support@crunchbase.com`. No dedicated correction form was found in Crunchbase's help center when this file was written.

Message to send:

> Subject: Data correction request: MAD Ventures Holdings LLC
>
> Hello,
>
> I am the founder of MAD Ventures Holdings LLC (https://www.madventuresholdings.com/). Our company is being confused with a different organization that uses a similar name.
>
> Our profile: [URL of our profile]
> Unrelated profile: [URL of the other profile]
> Incorrect data: [field and value, and which profile it is on]
> Correct data: [what it should say, or "remove"]
>
> MAD Ventures Holdings LLC is an independent software company and is not affiliated with the other organization. Please separate the two records as described above.
>
> Thank you,
> Michael Daley
> Founder, MAD Ventures Holdings LLC

### 5. Align the other profiles

- [ ] GitHub organization `MADVenturesLLC`: set the description to the one-liner and the URL to `https://www.madventuresholdings.com/`.
- [ ] LinkedIn company page and any directory listing: same name, one-liner, bio, and URL.
- [ ] Once each profile is confirmed as owned, add it to `ENTITY.sameAs` as described under Official entity fields.

## Sources

- Crunchbase help center, [How do I create a Crunchbase profile?](https://support.crunchbase.com/hc/en-us/articles/115011823988-How-do-I-create-a-Crunchbase-profile)
- Crunchbase help center, [Contribute Data](https://support.crunchbase.com/hc/en-us/sections/115003224627-Contribute-Data)
