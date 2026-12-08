/**
 * Hand-written guides for the London area sub-hubs (/soft-play/london/area/{area}).
 * Same shape as lib/hubGuides.ts, keyed by area slug — London-only, so it lives
 * here rather than in hubGuides.ts (city-keyed, wired to city pages).
 *
 * Everything here was read from a venue's own website or from Google Places on
 * `verifiedOn`; nothing is estimated. Where a fact could not be confirmed it is
 * left out rather than hedged. Re-check against the venues' sites before
 * changing `verifiedOn`.
 *
 * Text may contain `[label](/path)` links; components/location/HubGuide.tsx renders them.
 */
import type { HubGuide } from './hubGuides'

export const LONDON_AREA_VERIFIED_ON = '3 December 2026'

export function getLondonAreaGuide(areaSlug: string): HubGuide | undefined {
  return LONDON_AREA_GUIDES[areaSlug]
}

const LONDON_AREA_GUIDES: Record<string, HubGuide> = {
  'south-london': {
    kind: 'verified',
    verifiedOn: LONDON_AREA_VERIFIED_ON,
    contentUpdated: '2026-12-03',
    nearbyHubs: [],
    sections: [
      {
        heading: 'Soft play in South London: what is here',
        paragraphs: [
          "South London's soft play is not one big centre but a spread of large frames, small play cafés and community sessions, from Rotherhithe and Greenwich in the east to Barnes and Chessington in the west, and down through Croydon, Sutton and Bromley. The two biggest frames are [Kidspace Croydon](/soft-play/london/kidspace-croydon) on Purley Way — 30,000 sq ft, with a Ginormous Play Frame, go-karts and a separate Toddler Village — and [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) on Townmead Road, with a three-storey frame, dodgems, a carousel and a dedicated under-4s area with a baby area.",
          "In south-east London, [Discovery Planet](/soft-play/london/discovery-planet) is inside Surrey Quays Shopping Centre in Rotherhithe, [Globetrotters Soft Play Centre](/soft-play/london/globetrotters-soft-play-centre-london) is in Bexleyheath town centre, [Crazy Club Soft Play](/soft-play/london/crazy-club-soft-play-soft-play-in-sidcup-kent-london) is at Beck Evans Farm in Sidcup, and [Kubz Klub](/soft-play/london/kubz-klub) is on Eltham High Street. In south-west London, [Bertie and Boo Adventure Island](/soft-play/london/bertie-and-boo-adventure-island-london) is a pirate-themed soft play on Balham High Road, and [Twiko-Twiko](/soft-play/london/twiko-twiko) is a small soft play and workshop space in Barnes.",
          'The rest are mostly smaller, calmer venues for younger children: play cafés and role-play cafés in Clapham, Kidbrooke, Orpington, West Wickham, Bromley, Sutton, New Malden and Chessington, plus free community soft play sessions in Bermondsey and free adventure play centres in Greenwich. They are described as what they are below — a café with a play corner is not presented as a big soft play centre.',
        ],
      },
      {
        heading: 'Prices: what soft play costs in South London',
        paragraphs: [
          'Prices vary widely, and most venues charge adults as well as children, so the child price alone is not the family total. Prices published by the venues themselves on 3 December 2026:',
          '[Discovery Planet](/soft-play/london/discovery-planet) charges £6 per child (up to 134cm) for a one-hour session; babies under 9 months go free. [Globetrotters Soft Play Centre](/soft-play/london/globetrotters-soft-play-centre-london) charges, for a two-hour session, £4 for babies (3 months–1 year), £8 for toddlers (2–4) and £9 for children (5–12) off-peak, rising to £5, £9.50 and £10.50 at peak times; adults are £1 off-peak and £2 at peak, and newborns to 3 months go free. [Kiddistop](/soft-play/london/kiddistop) in Sutton charges £6 for babies 6–23 months and £8 for children aged 2–8, each including one adult, for a one-hour session; additional adults are £3.',
          '[Kubz Klub](/soft-play/london/kubz-klub) charges £4.50 for children 6 months–2 years, £7 for ages 3–5 and £8 for ages 6–11; babies under 6 months go free, two adults go free with each group and additional adults are £1. [Kidspace Croydon](/soft-play/london/kidspace-croydon) charges from £10.50 for toddlers under 3 on term-time weekdays and from £14.50 for children aged 3–12, with adults from £4.50 and babies under 1 free, for a two-hour general admission stay, plus a £2.75 booking fee per transaction. [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) charges from £4 for adult supervisors, £4 for under-1s, £9 for ages 1–2, £11.50 for ages 3–12 and £6 for ages 13–17, for a 1 hour 45 minute session, with a £2 booking fee on non-member bookings.',
          'Among the smaller venues, [Littleville Role Play Cafe](/soft-play/london/littleville-role-play-cafe) in Orpington charges £9.50 for a 75-minute session including up to two adults; [Ollie Polly Play Cafe](/soft-play/london/ollie-polly-play-cafe) in West Wickham charges £6.50 for under-5s, £5.50 for under-18-months, and free for under-6-months who do not use the play area; [Twiko-Twiko](/soft-play/london/twiko-twiko) charges £6 for 6–11 months, £7.50 for 12–23 months and £10.50 for ages 2–6, with adults £2.50 and under-6-months free, for a 1 hour 50 minute session; and [Raa Raa\'s Soft Play](/soft-play/london/raa-raas-soft-play) in New Malden charges £5.50 per child for unlimited stay-and-play on its open days, with under-1s free with siblings.',
          'We could not verify a current drop-in price from the venue\'s own site for [Bertie and Boo Adventure Island](/soft-play/london/bertie-and-boo-adventure-island-london), [Macaroni Penguin Kidbrooke](/soft-play/london/macaroni-penguin-kidbrooke), [Avo Softplay & Kids Playroom](/soft-play/london/avo-softplay-kids-playroom) or [Crazy Club Soft Play](/soft-play/london/crazy-club-soft-play-soft-play-in-sidcup-kent-london), so no price is quoted for them here. The cheapest options we could verify are the free sessions below and Discovery Planet at £6.',
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          'Most South London venues are built for under-5s, and several keep little ones separate from bigger children. [Kidspace Croydon](/soft-play/london/kidspace-croydon) has a separate Toddler Village for babies, toddlers and pre-schoolers up to age 5, away from the big frame and go-karts, with a new toddler playframe, low climbs, gentle slides and tunnels; babies under 1 go free. [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) has an under-4s area including a baby area. [Discovery Planet](/soft-play/london/discovery-planet) has a toddler area for ages 0–4 with a small ball pit, small slide, soft blocks and a seesaw, alongside its two-level frame for children up to 134cm. [Kiddistop](/soft-play/london/kiddistop) has a separate area for under-2s, and [Crazy Club Soft Play](/soft-play/london/crazy-club-soft-play-soft-play-in-sidcup-kent-london) has a baby and toddler area for ages 0–2 and a junior area for ages 3–10.',
          'The play cafés are almost all for under-5s or under-7s: [Millie & Maisie Play Café](/soft-play/london/millie-maisie-play-caf) in Clapham has downstairs climbing frames built for children up to 5, in 90-minute sessions; [Ollie Polly Play Cafe](/soft-play/london/ollie-polly-play-cafe) is for under-5s, with role play, dressing up, soft play, slides and a treehouse; [Raa Raa\'s Soft Play](/soft-play/london/raa-raas-soft-play) is for ages 0–5, with a bouncy castle, baby toys, role play and dressing up; [Busy Bees Softplay](/soft-play/london/busy-bees-softplay-london) in Chessington is for under-5s — but see the FAQ below; [Macaroni Penguin Kidbrooke](/soft-play/london/macaroni-penguin-kidbrooke) is designed for ages up to 6, in 60-minute sessions; and [Littleville Role Play Cafe](/soft-play/london/littleville-role-play-cafe) is a role-play village for under-7s (under 130cm).',
          'For the very youngest, [RPCA Soft Play](/soft-play/london/rpca-soft-play) runs free soft play sessions for under-5s at the Salmon Youth Centre in Bermondsey, run by the Riverside Parents & Carers charity — pre-book via its Facebook page, do not just turn up. [Rendezvous softplay](/soft-play/london/rendezvous-softplay) in Walworth is a non-profit soft play for ages 0–5, but its own website says all its sessions are currently paused and a new venue is to be confirmed, with pop-up events instead — check its events page before planning a visit.',
        ],
      },
      {
        heading: 'Play cafés and role play',
        paragraphs: [
          'If a big frame is too much, South London has a strong set of play cafés. [Littleville Role Play Cafe](/soft-play/london/littleville-role-play-cafe) in The Walnuts Shopping Centre, Orpington, is a role-play village rather than a climbing frame, with 75-minute sessions at 9:15am, 11:15am, 1:30pm and, Friday to Sunday, 3:45pm. [Millie & Maisie Play Café](/soft-play/london/millie-maisie-play-caf) in Clapham Old Town is a two-floor café with soft play downstairs and classes upstairs. [Ollie Polly Play Cafe](/soft-play/london/ollie-polly-play-cafe) in West Wickham runs in sessions (weekdays 9:15am, 11:15am, 1:15pm and 3:15pm) with a £5 table deposit deducted from the bill. [Avo Softplay & Kids Playroom](/soft-play/london/avo-softplay-kids-playroom) is a playroom inside the Avocado and Coffee café on Trafalgar Road, Greenwich, described by the café as a 0–5 play area. [Twiko-Twiko](/soft-play/london/twiko-twiko) in Barnes combines soft play with craft workshops and Spanish classes. [Kinder Play Café](/soft-play/london/kinder-play-caf) in Bromley is listed as a café at 16 Babbacombe Road; we could not verify its play area, prices or hours from its own site, so check before you go.',
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          'Most of the larger venues publish party packages. [Bertie and Boo Adventure Island](/soft-play/london/bertie-and-boo-adventure-island-london) offers exclusive hire of the whole venue with a pirate-themed soft play, disco, picnic tea and a magic show; its booking page lists £469 + VAT. [Globetrotters Soft Play Centre](/soft-play/london/globetrotters-soft-play-centre-london) lists cold-food parties at £16 per child off-peak / £18 peak and hot meals at £18 / £20, for a minimum of 10 and maximum of 30 children, plus a Tiny Tots party at £10 per child for ages 1–4. [Kiddistop](/soft-play/london/kiddistop) lists a Rocket Room at £250 for up to 10 children, a Birthday Zone at £350 for up to 15, and private hire at £450 for up to 30 children. [Kubz Klub](/soft-play/london/kubz-klub) publishes party packages with a 90-minute party, a minimum of 10 children and a £50 non-refundable deposit (£100 for two-hour exclusive hire); check its site for current per-child prices.',
          '[Littleville Role Play Cafe](/soft-play/london/littleville-role-play-cafe) offers exclusive hire at £295 off-peak / £435 peak for the standard 15:45–17:45 slot, and £295 / £450 for an early-afternoon slot, for up to 25 children and 35 adults, plus a weekday small-group celebration at £17.50 per child. [Ollie Polly Play Cafe](/soft-play/london/ollie-polly-play-cafe) lists exclusive hire from £449 for two hours on Saturdays and from £499 on Sundays, and a weekday party from £249. [Raa Raa\'s Soft Play](/soft-play/london/raa-raas-soft-play) lists an exclusive weekend party at £225 for 1 hour 45 minutes for up to 30 children, a midweek exclusive party at £180, and a non-exclusive party during opening hours at £10 per child. [Crazy Club Soft Play](/soft-play/london/crazy-club-soft-play-soft-play-in-sidcup-kent-london) offers exclusive hire from £650 on weekdays and £950 at weekends for up to 140 people. [Macaroni Penguin Kidbrooke](/soft-play/london/macaroni-penguin-kidbrooke) lists exclusive access at £360 for up to 18 children and 36 adults on its booking page — that listing is dated January 2025, so confirm the current price. [Kidspace Croydon](/soft-play/london/kidspace-croydon), [Discovery Planet](/soft-play/london/discovery-planet) and [Twiko-Twiko](/soft-play/london/twiko-twiko) also offer parties; check each venue\'s own page for current packages and prices.',
        ],
      },
      {
        heading: 'SEN-friendly sessions',
        paragraphs: [
          'Two venues publish dedicated SEN sessions. [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) runs SEN and autism-friendly evenings, exclusively for children with SEN/SEND and their families, with free entrance for one carer accompanying a child on showing disability ID and siblings charged £5; check its site for the next monthly date. [Crazy Club Soft Play](/soft-play/london/crazy-club-soft-play-soft-play-in-sidcup-kent-london) lists SEN sessions on its own site, but its pages give different days and times — a dedicated SEN page says the first Thursday of the month, 3pm–5:45pm at £10 per child, while its FAQ says Tuesdays at 4pm and Thursdays at 2pm — so check the booking page for the current session before you go. [Littleville Role Play Cafe](/soft-play/london/littleville-role-play-cafe) runs relaxed sessions every off-peak Tuesday, limited to 10 role-playing children, at the usual session price. [Kidspace Croydon](/soft-play/london/kidspace-croydon) offers a disabled ticket with a free accompanying carer on showing proof of disability (Nimbus Access card). For other venues, no SEN sessions were found on their own sites; ask the venue whether a quieter session is available.',
        ],
      },
      {
        heading: 'Trampoline parks and bigger kids',
        paragraphs: [
          'There is no standalone trampoline park among the 23 South London venues listed here. For bouncing, [Kiddistop](/soft-play/london/kiddistop) has four trampolines inside its soft play frame for ages 2–8. For older children, [Kidspace Croydon](/soft-play/london/kidspace-croydon) has go-karts and a climbing wall alongside its frame for ages 3–12 (13–17-year-olds are not allowed on the equipment), [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) has dodgems and a junior climbing wall for ages up to 12, [Globetrotters Soft Play Centre](/soft-play/london/globetrotters-soft-play-centre-london) has a go-kart area (additional fees apply) for ages up to 12, and [Kubz Klub](/soft-play/london/kubz-klub) has a mini quad bike track and a three-storey arena for ages up to 11.',
          'The nearest trampoline parks we can confirm are not in this list but are nearby: Oxygen Croydon and Flip Out Croydon, both in Croydon, and the trampoline park at Sutton Sports Village in Sutton. They are trampoline parks rather than soft play venues, so they are not listed on this page.',
          'The two Greenwich adventure play centres are a different kind of venue again, and are free: [Glyndon Adventure Play Centre](/soft-play/london/glyndon-adventure-play-centre) in Plumstead and [Meridian Adventure Play Centre](/soft-play/london/meridian-adventure-play-centre) in Greenwich are Better/Royal Greenwich open-access adventure playgrounds, primarily for school-age children (6–16), with indoor and outdoor play, arts and crafts, pool and table tennis — not soft play frames, and children are not restricted in their movements in the way they are in a soft play centre. Check the Better website for current opening times, which differ in term time and holidays.',
        ],
      },
      {
        heading: 'Opening days — check before you go',
        paragraphs: [
          'Opening days differ sharply across South London, so do not assume a venue is open every day. [Crazy Club Soft Play](/soft-play/london/crazy-club-soft-play-soft-play-in-sidcup-kent-london) is closed on Mondays. [Raa Raa\'s Soft Play](/soft-play/london/raa-raas-soft-play) is open Monday, Wednesday and Thursday only, 9:30am–3pm, with parties at weekends. [Ollie Polly Play Cafe](/soft-play/london/ollie-polly-play-cafe) is closed on Sundays and sometimes closed on Saturdays for parties. [Twiko-Twiko](/soft-play/london/twiko-twiko) is closed on Sundays except for private party bookings. [Kiddistop](/soft-play/london/kiddistop) closes at 2pm on Wednesdays and Thursdays on its own FAQ page (other listings give different closing times). The latest closing we could verify among the soft play centres is [Kidspace Croydon](/soft-play/london/kidspace-croydon), open until 7:30pm on Saturdays and Sundays.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which soft play in South London is cheapest?',
        answer: 'The free options are [RPCA Soft Play](/soft-play/london/rpca-soft-play) in Bermondsey (free sessions for under-5s, pre-book via Facebook) and the two Greenwich adventure play centres, [Glyndon Adventure Play Centre](/soft-play/london/glyndon-adventure-play-centre) and [Meridian Adventure Play Centre](/soft-play/london/meridian-adventure-play-centre) (free, mainly for ages 6–16). Of the paid venues, [Discovery Planet](/soft-play/london/discovery-planet) is £6 per child, [Raa Raa\'s Soft Play](/soft-play/london/raa-raas-soft-play) is £5.50 per child, and [Kiddistop](/soft-play/london/kiddistop) is £6 for under-2s and £8 for ages 2–8, each including one adult. Prices as published on 3 December 2026.',
      },
      {
        question: 'Which soft play in South London is best for toddlers?',
        answer: '[Kidspace Croydon](/soft-play/london/kidspace-croydon) has a separate Toddler Village for under-5s, [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) has an under-4s area with a baby area, [Discovery Planet](/soft-play/london/discovery-planet) has a toddler area for ages 0–4, [Kiddistop](/soft-play/london/kiddistop) has a separate under-2s area, and [Crazy Club Soft Play](/soft-play/london/crazy-club-soft-play-soft-play-in-sidcup-kent-london) has a baby and toddler area for ages 0–2. For a calmer visit, the under-5 play cafés — [Millie & Maisie Play Café](/soft-play/london/millie-maisie-play-caf), [Ollie Polly Play Cafe](/soft-play/london/ollie-polly-play-cafe), [Raa Raa\'s Soft Play](/soft-play/london/raa-raas-soft-play) and [Macaroni Penguin Kidbrooke](/soft-play/london/macaroni-penguin-kidbrooke) — are built for little ones.',
      },
      {
        question: 'Is any soft play in South London open late?',
        answer: '[Kidspace Croydon](/soft-play/london/kidspace-croydon) is open latest among the soft play centres we could verify: until 7:30pm on Saturdays and Sundays (10am–6pm Monday to Friday). [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) is open until 6pm at weekends and 5:45pm on weekdays. Most other venues close by 5pm–5:30pm, and several close earlier on some weekdays — check the venue\'s own page, as hours change in school holidays.',
      },
      {
        question: 'Is there SEN-friendly soft play in South London?',
        answer: 'Yes. [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) runs SEN and autism-friendly evenings with free carer entry on showing disability ID. [Crazy Club Soft Play](/soft-play/london/crazy-club-soft-play-soft-play-in-sidcup-kent-london) lists SEN sessions, but its own pages disagree on the day and time, so check its booking page. [Littleville Role Play Cafe](/soft-play/london/littleville-role-play-cafe) runs relaxed sessions every off-peak Tuesday, limited to 10 children. [Kidspace Croydon](/soft-play/london/kidspace-croydon) offers a disabled ticket with a free accompanying carer.',
      },
      {
        question: 'Where can I have a kids party in South London?',
        answer: '[Bertie and Boo Adventure Island](/soft-play/london/bertie-and-boo-adventure-island-london) (exclusive hire with magic show, £469 + VAT on its booking page), [Globetrotters Soft Play Centre](/soft-play/london/globetrotters-soft-play-centre-london) (£16–£20 per child), [Kiddistop](/soft-play/london/kiddistop) (£250–£450 by room), [Littleville Role Play Cafe](/soft-play/london/littleville-role-play-cafe) (£295–£450 for exclusive hire), [Ollie Polly Play Cafe](/soft-play/london/ollie-polly-play-cafe) (from £449 at weekends), [Raa Raa\'s Soft Play](/soft-play/london/raa-raas-soft-play) (£180–£225 for exclusive hire) and [Kubz Klub](/soft-play/london/kubz-klub) all publish party packages. Packages and prices are set by each venue, so check their pages for current details.',
      },
      {
        question: 'Are there trampoline parks in South London?',
        answer: 'Not among the venues listed on this page. [Kiddistop](/soft-play/london/kiddistop) has four trampolines inside its soft play frame. The nearest trampoline parks we can confirm are Oxygen Croydon and Flip Out Croydon, and the trampoline park at Sutton Sports Village — all nearby, but they are trampoline parks rather than soft play venues, so they are not listed on this page.',
      },
      {
        question: 'Is Busy Bees Softplay in Chessington still open?',
        answer: 'We could not confirm that it is currently open. Its own website could not be verified, secondary listings describe it as temporarily closed, and a June 2026 fundraising page says Chessington Cricket Club was destroyed in an accidental fire and the Busy Bees business lost everything inside it. Do not travel without checking with the venue first.',
      },
    ],
  },
  'east-london': {
    kind: 'verified',
    verifiedOn: LONDON_AREA_VERIFIED_ON,
    contentUpdated: '2026-12-03',
    nearbyHubs: [],
    sections: [
      {
        heading: 'Soft play in East London: where it is',
        paragraphs: [
          "East London's 14 venues split into two kinds: big indoor centres in the outer east, and small play cafés in the inner east. The biggest centre is [Kidspace Romford](/soft-play/london/kidspace-romford) at The Brewery on Waterloo Road (4.2 from 1,764 reviews), with soft play, go-karts, climbing, a Sky Trail and laser tag for ages 6 months to 12. Romford town centre also has [Kiddiewinks soft play](/soft-play/london/kiddiewinks-soft-play-london) in the Romford Shopping Hall on Market Place, for ages up to 8. In Dagenham, [Bambino City](/soft-play/london/bambino-city) on Merrielands Crescent is a play café for ages 0–6.",
          "Ilford has three venues: [A's Nursery & Soft Play Centre](/soft-play/london/a-s-nursery-soft-play-centre-london) on Horns Road, [Cookie Island Ilford](/soft-play/london/cookie-island-ilford) on the third floor of the Exchange Mall, and [Owls Play Centre](/soft-play/london/owls-play-centre) at Fairlop Waters Country Park in Barkingside (3.8 from 1,087 reviews), for children up to 12. Beckton has two more: [Cookie's Island Beckton](/soft-play/london/cookie-s-island-beckton) at Gallions Reach Shopping Park, and [Caloroso Soft Play & Parties](/soft-play/london/caloroso-soft-play-parties) on Eastbury Road, a pizza restaurant with a jungle soft play. [Bouncing Ninjas Softplay](/soft-play/london/bouncing-ninjas-softplay) is in Woodford Green, but we could not verify its prices, hours or ages — its website no longer shows a soft play business, so check before you go.",
          'The inner-east venues are smaller play cafés. In Bethnal Green and Hackney are [Dreami Play Café](/soft-play/london/dreami-play-caf) on Hackney Road (5.0 from 151 reviews) and [Rainforest Soft Play Cafe](/soft-play/london/rainforest-soft-play-cafe-london) on Haggerston Road (4.9 from 141 reviews). [Kinder Island Soft Play](/soft-play/london/kinder-island-soft-play) is on Monier Road on Fish Island, Bow; [It Takes a Village Play Cafe](/soft-play/london/it-takes-a-village-play-cafe) is on Billet Road in Walthamstow; and [Safari Soft Play Ltd](/soft-play/london/safari-soft-play-ltd-london) is inside Costa Coffee on Station Road in Chingford.',
        ],
      },
      {
        heading: 'Prices: what a session costs',
        paragraphs: [
          "The cheapest soft play we verified is Caloroso in Beckton: £4.50 for two hours. [Cookie's Island Beckton](/soft-play/london/cookie-s-island-beckton) is from £6.50 per child off-peak (6 months–2 years £6.50, 3–11 years £8.95, adults £1.50), rising to £7.50 and £13.25 at peak times (adults £2.50), for 90-minute sessions; under-6-months go free. Its Ilford branch costs more: £8.00 for 6 months–2 years and £10.45 for 3–11 years off-peak, rising to £9.00 and £14.75 at peak, with adults £1.50 off-peak and £2.50 at peak, also for 90 minutes.",
          '[Dreami Play Café](/soft-play/london/dreami-play-caf) charges £6 for a baby (newborn to 6 months), £9.50 for a single child up to 6 years, or £15 for a child plus a sibling, per 90-minute session, with up to two grown-ups included and 20% off Monday–Friday sessions. [Rainforest Soft Play Cafe](/soft-play/london/rainforest-soft-play-cafe-london) is £7.50 for one hour for under-4s, including one adult. [Safari Soft Play Ltd](/soft-play/london/safari-soft-play-ltd-london) is £7.50 per child for one hour, including one adult free (each extra adult £2), with a five-session class pass at £32.50. [Kiddiewinks soft play](/soft-play/london/kiddiewinks-soft-play-london) is £9 for ages 1–8, £2 for 6–11 months, free for under-6-months, and adults go free, with no weekend surcharge.',
          '[Bambino City](/soft-play/london/bambino-city) charges £10 for babies aged 6–23 months and £12 for toddlers aged 2–6, for two-hour sessions, with one adult included per child ticket and additional adults at £6. [Kidspace Romford](/soft-play/london/kidspace-romford) is from £11.50 per child for a two-hour ticket and from £16.50 for an all-day ticket, with under-1s free; everyone aged 1 and over, including adults, needs a ticket, and prices are higher at peak times (Fridays, weekends and school holidays). [A\'s Nursery & Soft Play Centre](/soft-play/london/a-s-nursery-soft-play-centre-london) is the dearest per hour we found: £11 per child per hour and £3 per adult per hour, with sessions starting every hour and one-hour sessions enforced when busy. We could not find published general admission prices for Owls Play Centre, Kinder Island, It Takes a Village or Bouncing Ninjas, so check with them directly. Prices as published on each venue\'s own website on 3 December 2026.',
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Most of East London's soft play is aimed at the youngest children. [Bambino City](/soft-play/london/bambino-city) is for ages 0–6, with a babies' soft play area for 0–2 year olds. [Dreami Play Café](/soft-play/london/dreami-play-caf) is for ages 0–6, with a dedicated baby zone with sensory toys for newborns to 6 months; its own site describes it as a calmer alternative to a big soft play frame, with a climbing arch, a reading nook and Montessori-inspired toys. [Rainforest Soft Play Cafe](/soft-play/london/rainforest-soft-play-cafe-london) is strictly for under-4s, with a separate play room for older children. [Safari Soft Play Ltd](/soft-play/london/safari-soft-play-ltd-london) is a soft play and role play experience for ages 0–5, inside Costa Coffee. [Kinder Island Soft Play](/soft-play/london/kinder-island-soft-play) has soft play for ages 0–5, with safari animals and aquatic sensory zones.",
          "For the bigger frames, [Kidspace Romford](/soft-play/london/kidspace-romford) has a Toddler Village for ages 4 and under, and under-1s go free. [Cookie's Island Beckton](/soft-play/london/cookie-s-island-beckton) has Mini Cookies, a separate under-3s space with a ball pool and a double slide, alongside its main play area for ages 3–11. [Kiddiewinks soft play](/soft-play/london/kiddiewinks-soft-play-london) has Mini-Winks strictly for up to age 3, plus a baby area for pre-crawlers, and its main frame is for ages 3–8. [A's Nursery & Soft Play Centre](/soft-play/london/a-s-nursery-soft-play-centre-london) has three zones — baby, toddler and junior — for children up to 10. [Owls Play Centre](/soft-play/london/owls-play-centre) has dedicated play zones for babies, toddlers and juniors, for children up to 12. [Caloroso Soft Play & Parties](/soft-play/london/caloroso-soft-play-parties) has a toddler section for about 6 months to 4 years and a children's section for about 4 to 11 years.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          '[Owls Play Centre](/soft-play/london/owls-play-centre) has non-private parties at £220 at weekends and £190 on weekdays for 10 children plus the birthday child (90 minutes of play and 30 minutes in the party room with food), a toddler party at £80 for up to 6 children aged 1–3 on weekdays, and private hire of the whole centre from £550. [Kidspace Romford](/soft-play/london/kidspace-romford) has Classic parties at £15.50 per child Monday–Thursday in term time and £25 per child on Fridays, weekends and in school holidays (minimum 10, maximum 20 children, two hours: 90 minutes of play and 30 minutes in the party zone with a buffet, a host and a gift for the birthday child), with laser tag parties from £20.50 per child. [Cookie\'s Island Beckton](/soft-play/london/cookie-s-island-beckton) has daytime parties from £21 per child Monday–Friday in term time and £24.50 at weekends and in school holidays (minimum 7 children, 90 minutes of play, a hot meal, juice, dessert, party bags and a host); Cookie Island Ilford charges £22.50 per child Monday–Thursday in term time and £26.00 Friday–Sunday and in school holidays.',
          '[A\'s Nursery & Soft Play Centre](/soft-play/london/a-s-nursery-soft-play-centre-london) offers two-hour private hire of the whole venue for £495, or a two-hour party with the public present for £295 for 10 children and 10 parents, with food available at £7 per child. [Bambino City](/soft-play/london/bambino-city) has a Bronze party at £25 per child (maximum 8 children and 8 adults), a Silver private party at £395 and a Gold private party at £595 including food, decorations and gift bags. [Caloroso Soft Play & Parties](/soft-play/london/caloroso-soft-play-parties) charges for soft play hire £95 for two hours (£140 for three) Monday–Friday and £130 (£185 for three) on Saturday and Sunday, with private venue hire as an extra. [Kiddiewinks soft play](/soft-play/london/kiddiewinks-soft-play-london) has party slots at £220 for Saturday 9–11am, £320 for other Saturday and Sunday slots, and £200 for Monday–Friday 4–6pm. [Safari Soft Play Ltd](/soft-play/london/safari-soft-play-ltd-london) offers two-hour private party hire at £200 and three hours at £275, for up to 15 children and 30 adults. [Dreami Play Café](/soft-play/london/dreami-play-caf) hires out the whole café for £400 for two hours, for up to 55 guests. We could not find published party details for Kinder Island, Rainforest, It Takes a Village or Bouncing Ninjas, so ask them directly.',
        ],
      },
      {
        heading: 'SEN-friendly sessions',
        paragraphs: [
          "Cookie's Island is the clearest SEN option in East London. [Cookie's Island Beckton](/soft-play/london/cookie-s-island-beckton) runs dedicated quiet SEN-friendly sessions through the year, with discounted SEND rates for all regular play sessions and ear defenders available at reception on request; check its social media channels for upcoming session dates. [Cookie Island Ilford](/soft-play/london/cookie-island-ilford) runs free Family SEN Sessions every Tuesday from 9:30am to 11am, limited to 10 families, bookable online only, with named SEN documentation required on arrival. No other East London venue we checked publishes SEN sessions, so ask any venue whether it runs a quieter session.",
        ],
      },
      {
        heading: 'Older children: trampolines, go-karts and laser tag',
        paragraphs: [
          "We don't list a trampoline park in East London. Most of the venues here top out young — the play cafés are for ages 0–5 or 0–6, and Kiddiewinks' frame is for ages up to 8 (and up to 1.48m tall). For older children, [Kidspace Romford](/soft-play/london/kidspace-romford) is the main option: it goes up to age 12 and adds go-karts, a climbing wall, a Sky Trail and laser tag to its soft play, with climbing, go-kart and laser tag party packages. [Cookie's Island Beckton](/soft-play/london/cookie-s-island-beckton) has a multi-level main play area for ages 3–11 with a climbing wall and a sports zone, and [Owls Play Centre](/soft-play/london/owls-play-centre) takes children up to 12. [A's Nursery & Soft Play Centre](/soft-play/london/a-s-nursery-soft-play-centre-london) also goes up to age 10.",
        ],
      },
      {
        heading: 'Planning your visit: sessions and opening days',
        paragraphs: [
          'Several East London venues run timed sessions rather than open play, so book ahead. Cookie\'s Island Beckton runs four 90-minute sessions a day at 10am, 12pm, 2pm and 4pm, and Cookie Island Ilford runs 90-minute sessions Monday–Saturday at 9:30am, 11:30am, 1:30pm, 3:30pm and 5:30pm, and on Sundays at 11:30am, 1:30pm and 3:30pm; both recommend booking online, and walk-ins pay £1 more per person. Dreami runs four 90-minute sessions on weekdays (9:30am, 11:30am, 1:30pm and 3:30pm) and is usually private hire only at weekends. [Kinder Island Soft Play](/soft-play/london/kinder-island-soft-play) is closed on Mondays (open Tuesday–Sunday, 9am–5:30pm). [Kiddiewinks soft play](/soft-play/london/kiddiewinks-soft-play-london) has last admission at 4pm (3pm on Sundays). [Bambino City](/soft-play/london/bambino-city) is open daily 9:30am–7pm, [Kidspace Romford](/soft-play/london/kidspace-romford) is open Monday–Friday 10am–6pm and Saturday–Sunday 9am–7:30pm, and [Owls Play Centre](/soft-play/london/owls-play-centre) is open Monday–Saturday 10am–6pm and Sunday 10am–5pm, with walk-ins welcome. Hours as listed on each venue\'s own website on 3 December 2026; they change in school holidays, so check before you go.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which soft play in East London is best for toddlers?',
        answer: '[Bambino City](/soft-play/london/bambino-city) in Dagenham is built for ages 0–6 with a babies\' area for 0–2s, and [Dreami Play Café](/soft-play/london/dreami-play-caf) in Bethnal Green is for ages 0–6 with a dedicated baby zone. [Rainforest Soft Play Cafe](/soft-play/london/rainforest-soft-play-cafe-london) in Hackney is strictly for under-4s, and [Safari Soft Play Ltd](/soft-play/london/safari-soft-play-ltd-london) in Chingford and [Kinder Island Soft Play](/soft-play/london/kinder-island-soft-play) in Bow are both for ages 0–5. For a bigger frame with a toddler area, [Kidspace Romford](/soft-play/london/kidspace-romford) has a Toddler Village for under-4s, [Cookie\'s Island Beckton](/soft-play/london/cookie-s-island-beckton) has a separate Mini Cookies area for under-3s, and [Kiddiewinks soft play](/soft-play/london/kiddiewinks-soft-play-london) has Mini-Winks for up to age 3.',
      },
      {
        question: 'How much does soft play cost in East London?',
        answer: 'The cheapest we verified is [Caloroso Soft Play & Parties](/soft-play/london/caloroso-soft-play-parties) in Beckton at £4.50 for two hours. [Cookie\'s Island Beckton](/soft-play/london/cookie-s-island-beckton) is from £6.50 per child off-peak, [Dreami Play Café](/soft-play/london/dreami-play-caf) is £9.50 for a single child (babies £6), [Rainforest Soft Play Cafe](/soft-play/london/rainforest-soft-play-cafe-london) and [Safari Soft Play Ltd](/soft-play/london/safari-soft-play-ltd-london) are both £7.50 per child, and [Kiddiewinks soft play](/soft-play/london/kiddiewinks-soft-play-london) is £9 for ages 1–8 with adults free. [Kidspace Romford](/soft-play/london/kidspace-romford) is from £11.50 for two hours or £16.50 all day, and [A\'s Nursery & Soft Play Centre](/soft-play/london/a-s-nursery-soft-play-centre-london) is £11 per child per hour. Prices as published on the venues\' own websites on 3 December 2026.',
      },
      {
        question: 'Is there SEN-friendly soft play in East London?',
        answer: 'Yes — Cookie\'s Island. [Cookie\'s Island Beckton](/soft-play/london/cookie-s-island-beckton) runs dedicated quiet SEN-friendly sessions through the year with discounted SEND rates and ear defenders at reception; check its social media for dates. [Cookie Island Ilford](/soft-play/london/cookie-island-ilford) runs free Family SEN Sessions every Tuesday 9:30–11am for up to 10 families, bookable online with named SEN documentation. No other East London venue we checked publishes SEN sessions.',
      },
      {
        question: 'Where can I have a kids party in East London?',
        answer: '[Cookie\'s Island Beckton](/soft-play/london/cookie-s-island-beckton) has parties from £21 per child (minimum 7) and Cookie Island Ilford from £22.50. [Kidspace Romford](/soft-play/london/kidspace-romford) has Classic parties from £15.50 per child Monday–Thursday in term time (£25 at weekends and in holidays, minimum 10 children). [Owls Play Centre](/soft-play/london/owls-play-centre) has parties at £190 on weekdays and £220 at weekends, and private hire from £550. [A\'s Nursery & Soft Play Centre](/soft-play/london/a-s-nursery-soft-play-centre-london) offers whole-venue private hire for £495, [Bambino City](/soft-play/london/bambino-city) has private parties from £395, and [Safari Soft Play Ltd](/soft-play/london/safari-soft-play-ltd-london) offers two-hour private hire at £200.',
      },
      {
        question: 'Is there a trampoline park in East London?',
        answer: 'Not one we list among these 14 venues. For older children, [Kidspace Romford](/soft-play/london/kidspace-romford) has go-karts, a climbing wall, a Sky Trail and laser tag alongside soft play, for ages up to 12. [Cookie\'s Island Beckton](/soft-play/london/cookie-s-island-beckton) has a climbing wall and sports zone for ages 3–11, and [Owls Play Centre](/soft-play/london/owls-play-centre) takes children up to 12.',
      },
      {
        question: 'Is any soft play in East London open late?',
        answer: '[Caloroso Soft Play & Parties](/soft-play/london/caloroso-soft-play-parties) in Beckton is open latest: until 9:30pm Monday–Thursday and Sunday, and 10:30pm on Friday and Saturday. [Kidspace Romford](/soft-play/london/kidspace-romford) is open until 7:30pm on Saturday and Sunday, and [Bambino City](/soft-play/london/bambino-city) is open daily until 7pm. [Dreami Play Café](/soft-play/london/dreami-play-caf) is weekdays only (usually private hire at weekends), and [Kinder Island Soft Play](/soft-play/london/kinder-island-soft-play) is closed on Mondays. Hours as listed on 3 December 2026; check before you go.',
      },
    ],
  },
  'north-london': {
    kind: 'verified',
    verifiedOn: LONDON_AREA_VERIFIED_ON,
    contentUpdated: '2026-12-03',
    nearbyHubs: [],
    sections: [
      {
        heading: 'Soft play in North London: what is here',
        paragraphs: [
          "North London's soft play is spread across Finchley, Barnet, Whetstone, Muswell Hill, Crouch End, Hendon, Edmonton, Edgware, Wembley and Harrow, with a mix of big play centres and small play cafés — there is no single cluster, so it helps to pick by area. The biggest centres are in the north of the area: [Clowntown](/soft-play/london/clowntown) and [Topsy Turvy World](/soft-play/london/topsy-turvy-world-london) are large frames for ages up to 11 or 12, [Appletown London](/soft-play/london/appletown-london-indoor-kids-soft-play-family-venue) in Burnt Oak, Edgware, has a giant maze and trampoline for ages 2–12, and [Rainbow Soft Play & Cafe](/soft-play/london/rainbow-soft-play-cafe-london) in Southgate has a three-storey helter-skelter and a garden bouncy castle.",
          "In Whetstone, [N20 KidsClub](/soft-play/london/n20-kidsclub) is a multi-level frame with a full café and restaurant and free parking, and [Ladybird Softplay & Cafe](/soft-play/london/ladybird-softplay-and-cafe) is a small, cosy soft play café for under-5s. Nearby in High Barnet, [Red Stairs Soft Play](/soft-play/london/red-stairs-soft-play-london) runs timed slots for ages 6 months to 11. In Muswell Hill, [Harmony Coffee House & Soft Play](/soft-play/london/harmony-coffee-house-soft-play) is a two-floor café with a soft play frame downstairs, and in Crouch End, [Kids n'Joy Play Cafe](/soft-play/london/kids-n-joy-play-cafe) is a family play café and community space. [Ballooon Soft Play & Cafe](/soft-play/london/ballooon-soft-play-cafe) in North Finchley is for children aged 5 and under.",
          "Further west, [Full of Beans Soft Play & Cafe](/soft-play/london/full-of-beans-soft-play-cafe) in Wembley and [Rumble Tumble Harrow Ltd](/soft-play/london/rumble-tumble-harrow-ltd-london) in Harrow are both for younger children, up to age 10. In Edmonton, [Funlord](/soft-play/london/funlord-kids-birthday-parties-soft-play-adventures) sits inside Edmonton Green Shopping Centre, with separate zones for babies, toddlers and older children. In Kilburn, [Mel's Soft play](/soft-play/london/mel-s-soft-play-london) is a weekly community-hall session for babies and toddlers, and in Kentish Town, [Under the Canopy Play Cafe](/soft-play/london/under-the-canopy-play-cafe) is a café upstairs with a sensory play area downstairs for ages 0–5. [Kids Station Play Center](/soft-play/london/kids-station-play-center) in Stoke Newington is also listed for this area; we could not verify its prices or opening hours, so check with the venue before visiting. In Islington, [Sobell Leisure Centre](/soft-play/london/sobell-leisure-centre-london) is a leisure centre, not a dedicated soft play centre: its Active Play is a four-storey soft play for children up to 10, with a go-kart area, climbable mangrove tree, playhouse games room, rope bridge and sensory area.",
          "We do not name [Parents Paradise Children's Play Centre](/soft-play/london/parents-paradise-children-s-play-centre-london) as a North London venue: it is in Bushey, Hertfordshire.",
        ],
      },
      {
        heading: 'Prices: what soft play costs in North London',
        paragraphs: [
          "North London is dearer than most of the country, and adults usually pay too. The cheapest published child prices are at the play cafés: [Harmony Coffee House & Soft Play](/soft-play/london/harmony-coffee-house-soft-play) charges £4 per child on weekdays (£6 at weekends and holidays, under-18-months free, adults £2) and [Kids n'Joy Play Cafe](/soft-play/london/kids-n-joy-play-cafe) charges £4 per child, with a £2 charge for an extra adult who orders nothing. [Full of Beans Soft Play & Cafe](/soft-play/london/full-of-beans-soft-play-cafe) charges £3.99 for under-1s and £6.99 for ages 1–10 for a 90-minute session. [Ladybird Softplay & Cafe](/soft-play/london/ladybird-softplay-and-cafe) charges £9.50 for one child and one adult together, with additional siblings at £6.25 and extra adults at £2.25, for a 1-hour session.",
          "Of the bigger centres, [Rainbow Soft Play & Cafe](/soft-play/london/rainbow-soft-play-cafe-london) charges £9.50 per child aged 5 months to 11 years (under-5-months free, adults £3) for a 2-hour session, and [Rumble Tumble Harrow Ltd](/soft-play/london/rumble-tumble-harrow-ltd-london) charges £8 per child aged 6 months to 10 years (under-6-months free, adults £3) for a 90-minute session. [N20 KidsClub](/soft-play/london/n20-kidsclub) charges £3 for under-1s, £10 for ages 1–12 and £3 per adult, for up to 2 hours, at the same price every day. [Red Stairs Soft Play](/soft-play/london/red-stairs-soft-play-london) charges £7 per child aged 6 months to 2 years and £9 per child aged 3–11, with adults at £3. [Clowntown](/soft-play/london/clowntown) prices from £4 for adults and under-1s, £7.50 for ages 1–2 and £10.50 for ages 3–12 off-peak, for a 1-hour-45-minute session, and [Topsy Turvy World](/soft-play/london/topsy-turvy-world-london) the same off-peak: £3 for babies 6–11 months, £7.50 for ages 1–2, £10.50 for ages 3–11 and £3 for adults, rising at peak times. [Funlord](/soft-play/london/funlord-kids-birthday-parties-soft-play-adventures) charges £11.50 per child on weekdays and £13.50 at weekends for an hour of soft play for under-12s, with extra adults at £3.50. [Appletown London](/soft-play/london/appletown-london-indoor-kids-soft-play-family-venue) is the most expensive in the area at £17 per child aged 2–12 and £6 per adult for 2 hours, with under-2s free. [Mel's Soft play](/soft-play/london/mel-s-soft-play-london) charges £7.50 per session. Prices as published by each venue on 3 December 2026; check before you go.",
        ],
      },
      {
        heading: 'Toddlers and babies',
        paragraphs: [
          "North London is well served for under-5s, and several venues are for little ones only. [Ballooon Soft Play & Cafe](/soft-play/london/ballooon-soft-play-cafe) is for children aged 5 and under, with 2-hour sessions. [Ladybird Softplay & Cafe](/soft-play/london/ladybird-softplay-and-cafe) is for ages 0–5, with older siblings welcome, and describes its soft play as small and cosy, with children in full view from the café. [Kids n'Joy Play Cafe](/soft-play/london/kids-n-joy-play-cafe) runs play sessions for ages 0–6. [Under the Canopy Play Cafe](/soft-play/london/under-the-canopy-play-cafe) is designed for ages 0–5, with a ball pit, interactive projector and dark sensory room downstairs. [Mel's Soft play](/soft-play/london/mel-s-soft-play-london) is for ages 6 months to 3-and-a-half years, with a ball pit, trampoline, slides, ride-ons and giant foam shapes.",
          "The bigger centres all have separate toddler provision. [Appletown London](/soft-play/london/appletown-london-indoor-kids-soft-play-family-venue) has a toddler corner inside the main play area and lets under-2s in free. [Clowntown](/soft-play/london/clowntown) has toddler areas, a baby play area and a sensory room, and runs toddler parties for ages 1–4. [Topsy Turvy World](/soft-play/london/topsy-turvy-world-london) has a dedicated under-2s area. [Rainbow Soft Play & Cafe](/soft-play/london/rainbow-soft-play-cafe-london) has a toddler area for ages 0–2 and a baby sensory zone, with babies under 5 months free. [N20 KidsClub](/soft-play/london/n20-kidsclub) has a separate area for babies and toddlers alongside its multi-level frame. [Rumble Tumble Harrow Ltd](/soft-play/london/rumble-tumble-harrow-ltd-london) has a separate area for under-3s. [Funlord](/soft-play/london/funlord-kids-birthday-parties-soft-play-adventures) has a dedicated baby play area for 0–11 months, and [Sobell Leisure Centre](/soft-play/london/sobell-leisure-centre-london) has a baby sensory area within its Active Play.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Most North London venues take party bookings, and several publish their prices. [Clowntown](/soft-play/london/clowntown) has a party from £15 per child (toddler parties from £10), for 10–25 children aged 1–11, with a private party tent, food, a dedicated host and 2 hours of play. [Topsy Turvy World](/soft-play/london/topsy-turvy-world-london) has parties from £15 per child self-catered and £16 catered, for 10–35 children aged 1–9, with a private party room, food and a dedicated host, plus make-a-bear and slime-making parties. [N20 KidsClub](/soft-play/london/n20-kidsclub) charges £25 per child for all of its party packages, including 2 hours of soft play, decorations, helium balloons, a party meal and dessert, and party bags, with adults free; it can run three parties at once. [Red Stairs Soft Play](/soft-play/london/red-stairs-soft-play-london) charges £20 per child Monday to Thursday and £26 per child Friday to Sunday and in school holidays, for 12–16 children, including venue, food and decoration, and a VIP party at £800 for up to 30 children. [Rainbow Soft Play & Cafe](/soft-play/london/rainbow-soft-play-cafe-london) has party bundles from £28 per child for 8–28 children, including a party meal, ice cream and party bags, and exclusive venue hire from £1,783 for 30 children. [Appletown London](/soft-play/london/appletown-london-indoor-kids-soft-play-family-venue) charges £20 per child for weekday parties and £25 at weekends, with a minimum of 10 children. [Under the Canopy Play Cafe](/soft-play/london/under-the-canopy-play-cafe) offers full venue hire parties from £550, for around 15 children. [Ballooon Soft Play & Cafe](/soft-play/london/ballooon-soft-play-cafe), [Ladybird Softplay & Cafe](/soft-play/london/ladybird-softplay-and-cafe), [Kids n'Joy Play Cafe](/soft-play/london/kids-n-joy-play-cafe), [Funlord](/soft-play/london/funlord-kids-birthday-parties-soft-play-adventures) and [Rumble Tumble Harrow Ltd](/soft-play/london/rumble-tumble-harrow-ltd-london) all offer parties too; ask each venue for current packages and prices.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "Only two venues in this area publish dedicated SEN sessions. [Appletown London](/soft-play/london/appletown-london-indoor-kids-soft-play-family-venue) runs a dedicated SEN session every Wednesday from 5pm to 7pm, open to children of any age, at £15 for one child and one carer, with extra adults at £6. [Sobell Leisure Centre](/soft-play/london/sobell-leisure-centre-london) runs SEND Active Play sessions on Tuesdays from 5pm to 6pm and Saturdays from 9am to 10am, with reduced capacity and no music. No other North London venue we checked publishes SEN sessions, so if you need a quieter session, ask the venue directly.",
        ],
      },
      {
        heading: 'Trampoline parks and bigger kids',
        paragraphs: [
          "There is no dedicated trampoline park in our North London list. The closest thing to bouncing is inside the soft play centres: [Appletown London](/soft-play/london/appletown-london-indoor-kids-soft-play-family-venue) has a mega trampoline for ages 3–12 as part of its play session, and [Topsy Turvy World](/soft-play/london/topsy-turvy-world-london) has drop slides at peak times. For older children, [Clowntown](/soft-play/london/clowntown) and [Topsy Turvy World](/soft-play/london/topsy-turvy-world-london) both go up to age 11 or 12, with ball pools, slides, arcades and sensory zones, and [Sobell Leisure Centre](/soft-play/london/sobell-leisure-centre-london) adds a go-kart area to its four-storey frame. [Funlord](/soft-play/london/funlord-kids-birthday-parties-soft-play-adventures) is for under-12s, with a height limit of 148 cm. Once children outgrow soft play, the play cafés and under-5s venues will feel too small — the big frames at Clowntown, Topsy Turvy World and Appletown are the ones that suit 8- to 11-year-olds best.",
        ],
      },
      {
        heading: 'Opening days and late opening',
        paragraphs: [
          "[Appletown London](/soft-play/london/appletown-london-indoor-kids-soft-play-family-venue) is open latest in the area: every day from 9am to 9pm. [Harmony Coffee House & Soft Play](/soft-play/london/harmony-coffee-house-soft-play) runs its soft play until 7pm every day. Most other venues close between 5pm and 6pm: [Clowntown](/soft-play/london/clowntown) closes at 5:45pm on weekdays and 6pm at weekends, [N20 KidsClub](/soft-play/london/n20-kidsclub) at 6pm every day, [Rainbow Soft Play & Cafe](/soft-play/london/rainbow-soft-play-cafe-london) at 6pm, [Funlord](/soft-play/london/funlord-kids-birthday-parties-soft-play-adventures) at 6pm and [Sobell Leisure Centre](/soft-play/london/sobell-leisure-centre-london) Active Play at 6pm (5pm on Tuesdays). Watch the closed days: [Ballooon Soft Play & Cafe](/soft-play/london/ballooon-soft-play-cafe) is closed on Mondays, [Full of Beans Soft Play & Cafe](/soft-play/london/full-of-beans-soft-play-cafe) is closed on Wednesdays, [Rumble Tumble Harrow Ltd](/soft-play/london/rumble-tumble-harrow-ltd-london) is closed on Mondays, [Kids n'Joy Play Cafe](/soft-play/london/kids-n-joy-play-cafe) is closed on Tuesdays, [Ladybird Softplay & Cafe](/soft-play/london/ladybird-softplay-and-cafe) is closed on Wednesdays and Sundays are private hire only, and [Mel's Soft play](/soft-play/london/mel-s-soft-play-london) runs only on Tuesday mornings. Hours as listed on 3 December 2026; they change in school holidays, so check before you go.",
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does soft play cost in North London?',
        answer: 'The cheapest published child prices are £4 at the play cafés — Harmony Coffee House & Soft Play on weekdays and Kids n\'Joy Play Cafe — and £3.99 for under-1s and £6.99 for ages 1–10 at Full of Beans in Wembley. The bigger centres charge £8–£10.50 per child off-peak: Rumble Tumble £8, Rainbow £9.50, N20 KidsClub £10, Clowntown and Topsy Turvy World from £10.50 for ages 3–11. Appletown is the dearest at £17 per child for 2 hours. Adults usually pay £2–£6 as well, except at Sobell, where the first adult goes free with a junior ticket.',
      },
      {
        question: 'Which soft play in North London is best for toddlers?',
        answer: 'For under-5s only, try Ballooon in North Finchley (ages 0–5), Ladybird in Whetstone (ages 0–5), Kids n\'Joy in Crouch End (ages 0–6), Under the Canopy in Kentish Town (ages 0–5) or Mel\'s Soft Play in Kilburn (6 months to 3-and-a-half years, Tuesday mornings only). In the bigger centres, Rainbow has a dedicated 0–2 toddler area and baby sensory zone, Clowntown has toddler areas, a baby area and a sensory room, and N20 KidsClub has a separate baby and toddler area.',
      },
      {
        question: 'Is there SEN-friendly soft play in North London?',
        answer: 'Yes, at two venues. Appletown in Burnt Oak runs a dedicated SEN session every Wednesday from 5pm to 7pm, at £15 for one child and one carer. Sobell Leisure Centre in Islington runs SEND Active Play sessions on Tuesdays 5–6pm and Saturdays 9–10am, with reduced capacity and no music.',
      },
      {
        question: 'Where can I have a kids party in North London?',
        answer: 'Clowntown (from £15 per child), Topsy Turvy World (from £15–£16 per child), N20 KidsClub (£25 per child, adults free), Red Stairs (£20 per child Monday–Thursday, £26 Friday–Sunday), Rainbow (from £28 per child) and Appletown (£20–£25 per child) all publish party prices. Ballooon, Ladybird, Kids n\'Joy, Funlord, Rumble Tumble and Under the Canopy (full venue hire from £550) also offer parties — ask each venue for current packages.',
      },
      {
        question: 'Is any soft play in North London open late?',
        answer: 'Appletown in Burnt Oak is open latest, every day from 9am to 9pm. Harmony in Muswell Hill runs soft play until 7pm daily. Most other venues close at 5pm–6pm, and several are closed one day a week, so check before you set off.',
      },
      {
        question: 'Are there trampoline parks in North London?',
        answer: 'Not one in our North London list. Appletown has a mega trampoline for ages 3–12 inside its soft play session, and Topsy Turvy World has drop slides at peak times. Sobell Leisure Centre adds a go-kart area to its four-storey soft play frame.',
      },
      {
        question: 'Do I need to book soft play in North London?',
        answer: 'It depends on the venue. Walk-ins are welcome at Appletown on weekdays, N20 KidsClub, Red Stairs and Ladybird, and no booking is needed at Funlord. Rainbow, Rumble Tumble and Ballooon run pre-booked timed sessions, so book ahead, especially at weekends and in school holidays. Clowntown and Topsy Turvy World recommend booking online: it guarantees a place and is cheaper than booking on the day.',
      },
    ],
  },
  'west-london': {
    kind: 'verified',
    verifiedOn: LONDON_AREA_VERIFIED_ON,
    contentUpdated: '2026-12-08',
    nearbyHubs: [],
    sections: [
      {
        heading: 'Soft play in West London: what is here',
        paragraphs: [
          "West London has seven soft play venues in our listings, and they are very different from each other — so it pays to pick by age rather than by postcode. The longest-standing big centre is [Snakes & Ladders](/soft-play/london/snakes-ladders-london) at Syon Park in Brentford, a large three-tier play frame with an outdoor play area. The other three are smaller play cafés: [Bella Boos](/soft-play/london/bella-boos), a Candy Land-themed ice cream parlour with soft play on Fulham Palace Road in Hammersmith; [Sammy's Soft Play](/soft-play/london/sammy-s-soft-play) on Beethoven Street in Queen's Park; and [Two Plus Cafe](/soft-play/london/two-plus-cafe) on Warple Way in Acton, on the border of Chiswick, Shepherds Bush and Acton.",
          "Three venues joined the listings in December 2026. [Jungle Monkeyz Shepherd's Bush](/soft-play/london/jungle-monkeyz-shepherds-bush) is an adventure soft play in the W12 Shopping Centre on Shepherd's Bush Green for children up to 10, with a baby zone (up to 1), a toddler area (ages 1–3) and an adventure zone; sessions are 2 hours on weekdays and 1 hour 45 minutes at weekends and in school holidays, when entry is by online booking only. It does not publish entry prices or opening hours on its website, so check before you go. [Finnegan's World](/soft-play/london/finnegans-world) on Broadway in West Ealing is a boutique soft play café for ages 2 to 7 (under 125cm), open Saturdays and Sundays 10am–5pm; play is booked by the hour at £9 per child, with one adult per child free. [Cheeky Chops Play Cafe](/soft-play/london/cheeky-chops-play-cafe) on York Street in Twickenham is a family-run play café for children aged 0 to 5, with three 90-minute sessions a day (mornings 9:30–11am, a midday open session 11:30am–3pm and afternoons 3:30–5pm); entry is free for under-6-months and adults, £5.50 for babies aged 7–11 months and £9 for children aged 1 and over.",
          'That spread means most of West London is a short trip from one of them — Hammersmith and Fulham in the south, Queen\'s Park and Acton in the middle, Brentford in the west — plus Shepherd\'s Bush, West Ealing and Twickenham — but there is no large soft play centre in Hounslow or Uxbridge in our listings, and nothing listed at all for Richmond. If you want a big frame and your children are over 5, Snakes & Ladders is the obvious choice; for babies and toddlers, the play cafés are the better fit.',
        ],
      },
      {
        heading: 'Prices: what soft play costs in West London',
        paragraphs: [
          'Snakes & Ladders is the most expensive and the most structured: timed two-hour sessions, with off-peak prices (term-time weekdays) of £10.75 for a 1-year-old, £12.15 for ages 2–4 and £13.50 for ages 5 and over, and peak prices (weekends, school holidays, bank holidays and inset days) of £13.45, £15.25 and £16.95. Adults pay £5.35 off-peak or £6.60 at peak, and children under 12 months go free. Booking online is recommended — walk-ins at peak times pay £1.30 more per person, and electric motorbikes cost £1.30.',
          '[Two Plus Cafe](/soft-play/london/two-plus-cafe) charges by the hour, with sessions starting on the hour: standard sessions are £7.90 for under-2s, £11.40 for ages 2–4 and £13.40 for ages 5–6, with two adults free per family and extra adults at £4.40. Off-peak sessions (Monday to Friday at 8am and 9am, bookable online only) are cheaper at £6.90, £9.40 and £11.40. It also sells 10-session packs from £60.40 for under-2s.',
          '[Sammy\'s Soft Play](/soft-play/london/sammy-s-soft-play) is the cheapest of the venues that publish prices for older children: babies up to 18 months are £4.50 drop-in (£4 if booked online) and juniors up to 8 years are £7 (£6.50 online). The first accompanying adult is free and additional adults are £3. A monthly membership is £55 (£50 online) for one adult and up to two children, covering six sessions.',
          '[Bella Boos](/soft-play/london/bella-boos) does not publish a walk-in entry price on its own website, so check before you go. Its party packages are published, starting at £250 (see below).',
          '[Cheeky Chops Play Cafe](/soft-play/london/cheeky-chops-play-cafe) in Twickenham charges £9 for children aged 1 and over and £5.50 for babies aged 7–11 months, with under-6-months and adults free, for 90-minute sessions. It also sells a 10-visit play pass for £81 (ages 1 and over) or £49.50 (7–11 months), ten visits for the price of nine.',
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "The four longer-listed venues all suit babies and toddlers, but in different ways. Sammy's has a separate play area for babies up to 18 months, alongside a climbing frame for children from 18 months to 8 years. Two Plus Cafe's soft play is in a separate room for ages 6 months to 6 years, with a trampoline, ball pit, slides and little role-play houses, and parents can watch from dedicated seating while the café serves barista coffee and brunch. Bella Boos is for ages 6 months to 10 years and has a two-tier frame with rollers, an LED slide, a soft roundabout, sensory floor tiles, a ball pond and an LED sensory mirror. Snakes & Ladders has a dedicated under-5s zone and a sensory zone alongside its main three-tier frame. [Cheeky Chops Play Cafe](/soft-play/london/cheeky-chops-play-cafe) in Twickenham is for children aged 0 to 5 only, with three 90-minute sessions a day and a café serving coffee and cakes for adults.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          'Bella Boos, Sammy\'s, Snakes & Ladders and Two Plus Cafe all do parties. Bella Boos publishes three packages, all with exclusive use of its Candy Land soft play: Sparkle from £250 (2 hours, 20 children), Magical from £450 (2.5 hours, 20 children, with sandwich platters) and Exclusive from £1,000 (3.5 hours, up to 30 children, including the whole café and ice cream parlour). Sammy\'s offers private hire for up to 25 children at weekends and from 4–6pm on weekdays: £350 on weekends, £300 on Fridays and £250 Monday to Thursday for two hours, with party food and drink available at £7 per child. Snakes & Ladders runs themed two-hour parties — 75 minutes on the play frame followed by 45 minutes in a themed party room (disco, circus, fire station or submarine, among others) — for a minimum of 10 children, with a £50 deposit. Two Plus Cafe closes its soft play from 12–3pm at weekends for private events; it does not publish party prices on its own website, so ask the café directly. Jungle Monkeyz Shepherd\'s Bush runs two-hour parties (75 minutes of play, then 45 minutes of food and cake in a party room) for 12 to 30 children, or private hire for 30 to 50 children with a £950 hire fee on top of food; its per-child food prices are not given in the page text. Finnegan\'s World also hosts parties — ask it for prices. [Cheeky Chops Play Cafe](/soft-play/london/cheeky-chops-play-cafe) in Twickenham hosts play parties and is available for private hire on Saturday afternoons and Sundays — ask it for prices.',
        ],
      },
      {
        heading: 'SEN-friendly sessions',
        paragraphs: [
          "[Snakes & Ladders](/soft-play/london/snakes-ladders-london) is the only West London venue we found with a dedicated SEN session. Its SEN/D sessions run every Wednesday from 4:15–6:15pm during term time (with selected dates in school holidays), for children aged 0–12 with special educational needs or disabilities, at £5.50 per child including one accompanying adult; a valid DLA letter must be shown on arrival. It also offers SEN/D parties during the Wednesday session. We could not find SEN sessions at Bella Boos, Sammy's, Two Plus Cafe, Jungle Monkeyz, Finnegan's World or Cheeky Chops; the smaller play cafés are calmer than a big frame by nature, so ask any of them whether a quieter time is available.",
        ],
      },
      {
        heading: 'Bigger kids and trampolines',
        paragraphs: [
          "Snakes & Ladders has the biggest frame for older children in West London. Alongside the three-tier play frame it has a Trailblazer climbing wall, a cardio wall, electric motorbikes and an outdoor area with a jumping pillow, pirate ship, zip line and football pitch. Children over 12 are classed as adults and are not allowed on the play equipment. The play cafés top out at age 5 (Cheeky Chops), 6 (Two Plus Cafe), 7 (Finnegan's World), 8 (Sammy's) and 10 (Bella Boos); Jungle Monkeyz in Shepherd's Bush is for children up to 10. We don't list a trampoline park in West London; for bouncing, Snakes & Ladders' outdoor area and climbing wall are the closest option in the area.",
        ],
      },
      {
        heading: 'Looking further afield',
        paragraphs: [
          "West London's seven venues are in Hammersmith, Queen's Park, Acton, Brentford, Shepherd's Bush, West Ealing and Twickenham. For more choice, see [soft play in North London](/soft-play/london/area/north-london), [soft play in East London](/soft-play/london/area/east-london) and [soft play in South London](/soft-play/london/area/south-london).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Which soft play in West London is best for toddlers?',
        answer: 'Two Plus Cafe in Acton is built for ages 6 months to 6 years, with its soft play in a separate room and parent seating overlooking it. Sammy\'s in Queen\'s Park has a separate baby area for up to 18 months and a frame for 18 months to 8 years. Snakes & Ladders in Brentford has a dedicated under-5s zone and a sensory zone, and Bella Boos in Hammersmith takes children from 6 months with sensory floor tiles and a ball pond. Cheeky Chops in Twickenham is for ages 0 to 5 only, with 90-minute sessions and a café for adults.',
      },
      {
        question: 'How much does soft play cost in West London?',
        answer: 'Sammy\'s is cheapest: £4.50 for babies up to 18 months and £7 for juniors up to 8 (£4 and £6.50 if booked online), with the first adult free. Two Plus Cafe charges £7.90–£13.40 per child for a one-hour session depending on age, with two adults free. Snakes & Ladders charges £10.75–£13.50 off-peak or £13.45–£16.95 at peak, plus £5.35–£6.60 per adult, with under-12-months free. Cheeky Chops in Twickenham charges £9 for children aged 1 and over and £5.50 for babies aged 7–11 months, with under-6-months and adults free. Bella Boos does not publish a walk-in price on its website. Prices as published on 3 December 2026; check before you travel.',
      },
      {
        question: 'Is there SEN-friendly soft play in West London?',
        answer: 'Yes — Snakes & Ladders at Syon Park runs a dedicated SEN/D session every Wednesday from 4:15–6:15pm during term time, £5.50 per child including one accompanying adult, for children aged 0–12 with special educational needs or disabilities. A valid DLA letter must be shown on arrival. We could not find SEN sessions at any of the other venues.',
      },
      {
        question: 'Where can I have a kids party in West London?',
        answer: 'Most do. Bella Boos has three published packages from £250 to £1,000 with exclusive use of its soft play. Sammy\'s offers two hours of private hire for up to 25 children (£250–£350 depending on the day). Snakes & Ladders runs two-hour themed parties for a minimum of 10 children. Two Plus Cafe hires out its soft play for private events at weekends (12–3pm) but does not publish prices — ask the café. Jungle Monkeyz Shepherd\'s Bush runs two-hour parties for 12 to 30 children, or private hire for 30 to 50. Cheeky Chops in Twickenham hosts play parties and private hire on Saturday afternoons and Sundays — ask it for prices.',
      },
      {
        question: 'Is any soft play in West London open late?',
        answer: 'None of the venues that publish hours stays open late. Finnegan\'s World opens weekends only, 10am–5pm. Snakes & Ladders runs its last session until 6:15pm, and Bella Boos and Two Plus Cafe both close at 6pm (Two Plus opens at 8am Monday to Saturday, 10am on Sundays). Sammy\'s is open from 9am daily. Hours change in school holidays, so check before you go.',
      },
      {
        question: 'Are there trampoline parks in West London?',
        answer: 'Not one we list. The nearest thing to bouncing in the area is Snakes & Ladders in Brentford, which has a climbing wall, electric motorbikes and an outdoor jumping pillow and zip line alongside its soft play frame.',
      },
    ],
  },
}
