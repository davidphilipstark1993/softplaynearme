/**
 * Editorial guides for hubs that have one (Brighton, Worthing). Everything here
 * was read from a venue's own website or from Google Places on `VERIFIED_ON`;
 * nothing is estimated. Where a fact could not be confirmed (parking, floor
 * area, most prices) it is left out rather than hedged. Re-check against the
 * venues' sites before changing `VERIFIED_ON`.
 *
 * Text may contain `[label](/path)` links; components/location/HubGuide.tsx renders them.
 */
import type { Faq } from './cityContent'
import { rankTopRated, MIN_REVIEWS_FOR_TOP_RATED, type StatsVenue } from './cityStats'
import { getLondonAreaSlug, LONDON_AREAS } from './londonAreas'

export const VERIFIED_ON = '25 October 2026'

export interface GuideSection {
  heading: string
  paragraphs: string[]
}

export interface HubGuide {
  /**
   * 'verified' (default): hand-written from each venue's own website on VERIFIED_ON (Worthing, Brighton).
   * 'listings': built at render time from the hub's own listing data (see buildDataGuide) — no claim of
   * having read venue websites, and it is always as current as the listings.
   */
  kind?: 'verified' | 'listings'
  /** When the guide's facts were checked (shown under the guide). Defaults to VERIFIED_ON. */
  verifiedOn?: string
  /**
   * ISO date the guide's text last changed. The sitemap uses it as the hub's lastmod when it is
   * later than the newest venue change, so Google sees rewritten hub copy as an update.
   */
  contentUpdated?: string
  /**
   * Keep the hub's generated/override title instead of switching to buildGuideTitle. Set on hubs
   * that got a guide while their title was part of the 12 Nov 2026 title comparison (benchmark
   * vs "near me" override hubs), so adding content does not also change the title being measured.
   */
  keepGeneratedTitle?: boolean
  /** The name the hub's title, H1 and FAQ use when it differs from the city name ("Brighton & Hove"). */
  areaName?: string
  /**
   * Which of the generic data FAQs (lib/cityContent.ts buildCityFaqs) to keep, matched on the question.
   * Unset: the generic FAQ fills whatever room the guide's own FAQs leave (up to MAX_FAQS).
   */
  keepGenericFaqs?: RegExp[]
  sections: GuideSection[]
  /** Appended to the data-driven FAQ (capped at MAX_FAQS in total by the page). */
  faqs: Faq[]
  /** Hubs shown in the "Nearby" block, in order. */
  nearbyHubs: { slug: string; label: string }[]
  /**
   * Towns people search for that have no soft play of their own and no hub page. The hub gets a
   * "Soft play near <town>" section listing the closest real venues by distance (approximate
   * town-centre coordinates), instead of thin or invented town pages.
   */
  nearTowns?: { name: string; lat: number; lng: number }[]
}

/**
 * Max FAQs on a hub page. 9 fits the largest guides: 7 of the guide's own questions
 * plus the 2 generic questions it keeps ("How many…", "best rated"). Was 7, which
 * silently dropped the guide's last 1–2 questions on 19 hubs (Dec 2026).
 */
export const MAX_FAQS = 9

/** Prices quoted below were read from each venue's own website on this date. */
export const PRICES_ON = '27 October 2026'
/** Opening hours quoted in the FAQs below are as listed on the venue pages on this date. */
export const HOURS_ON = '16 November 2026'

const GUIDES: Record<string, HubGuide> = {
  worthing: {
    contentUpdated: '2026-12-03',
    keepGenericFaqs: [/^How many soft play/],
    nearbyHubs: [
      { slug: 'brighton', label: 'Brighton & Hove' },
      { slug: 'bognor-regis', label: 'Bognor Regis' },
    ],
    sections: [
      {
        heading: 'Soft play in Worthing: what is here',
        paragraphs: [
          "Worthing's soft play is independent and community-run rather than big chains, and it is spread along the coast rather than in the town centre. In Worthing itself we list [Hope Hive](/soft-play/worthing/hope-hive) on St Dunstan's Road and [The Lighthouse](/soft-play/worthing/the-lighthouse-soft-play-and-cafe) on South Farm Road; [Space Station](/soft-play/worthing/space-station-soft-play-ltd) is a few minutes east in Lancing, and [The Little Play Village](/soft-play/worthing/the-little-play-village), a ticketed role-play village, is in Goring-by-Sea.",
          "The two biggest venues are just outside the town and are listed under nearby towns below: [Out of Bounds](/soft-play/worthing/out-of-bounds) in Angmering and [Harbour Park](/soft-play/worthing/harbour-park-indoor-soft-play) in Littlehampton. [Flying Fortress](/soft-play/bognor-regis/flying-fortress) at Ford, further west, is listed under [soft play in Bognor Regis](/soft-play/bognor-regis).",
        ],
      },
      {
        heading: 'Prices: the cheapest soft play in Worthing',
        paragraphs: [
          `The cheapest is [The Lighthouse](/soft-play/worthing/the-lighthouse-soft-play-and-cafe) in Worthing itself: £1 for 0–9 months, £2 for 9 months to 2 years and £5 for 3–10 years. [Space Station](/soft-play/worthing/space-station-soft-play-ltd) in Lancing charges by age — £3.95 for 0–6 months (free with a paying sibling), £4.95 for 7–11 months, £7.95 for 1–3 years and £8.95 for 4–12 years, with adults £1.50 — for sessions of 1 hour 45 minutes. [Harbour Park](/soft-play/worthing/harbour-park-indoor-soft-play) in Littlehampton charges £2 for its baby soft play (0–18 months), £5 for Toddler Town (19 months–4 years) and £6.75 for its Under the Sea soft play (5–9 years). Out of Bounds in Angmering does not publish a standalone soft play price; its Indoor Day Ticket is £30 per person (ages 4+) and includes soft play entry. We could not find published prices for Hope Hive or The Little Play Village, so check with them directly. Prices as published by each venue on 3 December 2026; check before you travel.`,
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Space Station in Lancing describes its play centre as for ages 0–12 and runs timed sessions; it takes walk-ins but can't guarantee a space when full, so ring ahead. Harbour Park in Littlehampton has a separate baby soft play for 0–18 months and says you can pay on arrival without booking. Out of Bounds in Angmering runs a pre-school Climb 'n' Soft Play session. The Lighthouse lists entry prices for babies from birth.",
        ],
      },
      {
        heading: 'Older children',
        paragraphs: [
          "Out of Bounds combines soft play with ten-pin bowling, laser tag, high ropes and adventure golf, so it suits a mixed-age group. Harbour Park's soft play is for children up to 9. Flying Fortress at Ford prices children up to age 13.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Space Station has two party rooms and a private hire option. The Lighthouse lists party bookings on its site, and Out of Bounds and Harbour Park each publish party information. The Little Play Village in Goring also runs parties. Packages and prices change, so check the venue's own page before you book.",
        ],
      },
      {
        heading: 'Trampoline parks near Worthing',
        paragraphs: [
          "We don't list a trampoline park in Worthing. The nearest we list is [Flip Out Chichester](/soft-play/chichester/flip-out-chichester), about 17 miles west in a straight line. For bouncing closer to home, Out of Bounds in Angmering has high ropes and laser tag alongside its soft play.",
        ],
      },
      {
        heading: 'Rainy days and opening days',
        paragraphs: [
          "All of these are indoors. Opening days differ: The Lighthouse's website lists Wednesday to Friday only, and Hope Hive is open mornings to early afternoon. Check before you set off.",
          "Heading east? See [soft play in Brighton](/soft-play/brighton) and Hove.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Which soft play in Worthing is best for toddlers?',
        answer:
          "For babies, Harbour Park in Littlehampton has a separate baby soft play for 0–18 months, and The Lighthouse in Worthing lists entry prices from birth. Space Station in Lancing is for ages 0–12 and runs timed sessions, and Out of Bounds in Angmering runs a pre-school Climb 'n' Soft Play session.",
      },
      {
        question: 'How much does soft play cost in Worthing?',
        answer:
          "The Lighthouse in Worthing is cheapest: £1 for 0–9 months, £2 for 9 months to 2 years and £5 for 3–10 years. Space Station in Lancing charges £3.95–£8.95 by age (adults £1.50), and Harbour Park in Littlehampton £2 for babies, £5 for toddlers and £6.75 for 5–9 year olds. Out of Bounds does not publish a standalone soft play price. Prices as published by each venue on 3 December 2026.",
      },
      {
        question: 'Is any soft play near Worthing open late?',
        answer:
          `Out of Bounds in Angmering is the latest we list: until 8pm on Fridays and Saturdays (6pm other days, closed on Mondays in term time). Harbour Park in Littlehampton is open until 7pm on Mondays and 6pm the rest of the week. In Worthing and Lancing, Space Station closes at 5:15pm (3:15pm Monday to Wednesday), The Lighthouse at 5pm at the latest, and Hope Hive closes by 1:30pm. Hours as listed on ${HOURS_ON}; they change in school holidays, so check before you go.`,
      },
      {
        question: 'Is there SEN-friendly soft play in Worthing?',
        answer:
          "Hope Hive on St Dunstan's Road in Worthing is listed with SEN sessions. Ask the venue which sessions are quieter or SEN-only, and when.",
      },
      {
        question: 'Where can I have a kids party in Worthing?',
        answer:
          "Space Station in Lancing has two party rooms and a private hire option, and The Lighthouse in Worthing lists party bookings on its website. Out of Bounds (Angmering), Harbour Park (Littlehampton) and The Little Play Village (Goring) also publish party information, and Flying Fortress at Ford (listed under Bognor Regis) does too. Packages and prices are set by each venue, so check their pages for current details.",
      },
      {
        question: 'Are there trampoline parks in Worthing?',
        answer:
          "Not one we list. The nearest trampoline park we list is Flip Out Chichester, about 17 miles west. Out of Bounds in Angmering has high ropes, laser tag and bowling alongside soft play.",
      },
    ],
  },

  brighton: {
    contentUpdated: '2026-12-03',
    areaName: 'Brighton & Hove',
    keepGenericFaqs: [/^How many soft play/],
    nearTowns: [{ name: 'Peacehaven', lat: 50.7934, lng: -0.0045 }],
    nearbyHubs: [
      { slug: 'worthing', label: 'Worthing' },
      { slug: 'hastings', label: 'Hastings & Eastbourne' },
    ],
    sections: [
      {
        heading: 'Soft play in Brighton & Hove: what is here',
        paragraphs: [
          "Brighton & Hove has few big soft play centres, so it helps to know what is where. Inside the city we list three soft play centres: [Level Up](/soft-play/brighton/level-up-soft-play) at Withdean Sports Complex, [Funplex](/soft-play/brighton/funplex) on the Hyde Business Park off Auckland Drive (BN2), and [Palace Play](/soft-play/brighton/palace-play) on Brighton Palace Pier. Three community venues run weekly soft play sessions: [Hangleton Community Centre](/soft-play/brighton/hangleton-community-centre-soft-play) in Hove, [Old Boat Corner](/soft-play/brighton/old-boat-corner-soft-play) in Hollingbury and [King Alfred Leisure Centre](/soft-play/brighton/king-alfred-soft-play-sessions) on the Hove seafront.",
          "We don't list a soft play venue in Portslade or Shoreham-by-Sea; the nearest are [Two by Two](/soft-play/brighton/two-by-two-softplay) in Southwick and the Hove sessions. The larger venues families drive to are in Peacehaven, Lewes, Henfield, Burgess Hill and near Uckfield, listed under nearby towns below. Playcafé, a term-time toddler café at St Matthias Church, and FunPlay Leisure at Brighton Marina are listed under other family activities.",
        ],
      },
      {
        heading: 'Prices: the cheapest soft play in Brighton',
        paragraphs: [
          `The community sessions are the cheapest: Hangleton Community Centre lists soft play from 9:30am to 2pm, Monday to Friday, at £2 per family; Old Boat Corner lists Tuesday and Wednesday mornings (9:30am–12pm) at £3.50; and King Alfred Leisure Centre lists Tuesday (9am–12:30pm) and Friday sessions from £5.25 for one child. Of the centres, Palace Play charges £6.50 under 0.9m and £9 over 0.9m for all day (nobody over 1.5m), and Funplex charges £7.45 in term time and £9.95 at peak times (weekends, inset days and school holidays), plus £2.25 per adult. [Level Up](/soft-play/brighton/level-up-soft-play) at Withdean charges £1.20 for under-1s, £5.70 for 1–2 year olds and £6.70 for 3–12 year olds, with adults free. Other prices as published by each venue on ${PRICES_ON}; Level Up checked 3 December 2026; check before you travel.`,
        ],
      },
      {
        heading: 'Toddlers and babies',
        paragraphs: [
          "Level Up at Withdean has a main play frame and a sensory toddler zone for ages 0–3; sessions last 1 hour 30 minutes and socks must be worn. Funplex has multi-level play frames, three slides, a four-cannon ball area and a two-level toddler area. [Meridian Mayhem](/soft-play/peacehaven/meridian-mayhem) in Peacehaven has a baby and toddler zone for children aged 5 and under. [The Doves Play Barn](/soft-play/brighton/the-doves-play-barn) at Furner's Green, near Uckfield, describes a toddler-safe area alongside hidden spaces, rope bridges and slides, with a café, and says it is open seven days a week, 9am to 5pm.",
        ],
      },
      {
        heading: 'SEN-friendly sessions',
        paragraphs: [
          "Level Up runs SEN sessions, and Meridian Mayhem in Peacehaven runs SEND sessions. [Sharky's](/soft-play/brighton/sharkys), at Henfield Leisure Centre, lists SEN sessions on the first and third Thursday of each month and is a nut-free site with a café; its website says sessions are often fully booked, so book ahead.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Level Up has party rooms. Meridian Mayhem in Peacehaven publishes four party packages and has a first-floor café; it recommends booking online at weekends and in school holidays. [Monkey Bizness in Lewes](/soft-play/lewes/monkey-bizness-lewes) publishes three party packages (Funky Monkey, Mega Monkey and Pizza Party), each for a minimum of 12 children and 2 hours, with 90 minutes of play. Sharky's, The Doves Play Barn and [Jumpin Fun in Burgess Hill](/soft-play/brighton/jumpin-fun-inflatable-park-burgess-hill) also have party pages. Check the venue's site for current prices.",
        ],
      },
      {
        heading: 'Trampoline parks in Brighton',
        paragraphs: [
          "There is no open trampoline park in Brighton & Hove that we can confirm. Sky High Trampoline Park in Peacehaven is shown by Google as permanently closed; the indoor play centre Meridian Mayhem now operates in Peacehaven. The nearest venue with trampolines that we list is [Fun Abounds Trampoline & Gymnastics Centre](/soft-play/brighton/fun-abounds-trampoline-gymnastics-centre) in Uckfield, about 14 miles north-east in a straight line; check its website for which sessions are open to the public.",
          "For bouncing nearer the city, Jumpin Fun in Burgess Hill is a 25,000 sq ft inflatable park with a mega slide, ball pit and ninja course. It is an inflatable park, not a trampoline park.",
        ],
      },
      {
        heading: 'Looking west?',
        paragraphs: [
          "Several well-regarded centres are nearer Worthing than Brighton, in Lancing, Angmering and Littlehampton: see [soft play in Worthing](/soft-play/worthing).",
        ],
      },
    ],
    faqs: [
      {
        question: "What's the cheapest soft play in Brighton?",
        answer:
          `The weekly community sessions: Hangleton Community Centre in Hove at £2 per family (Monday to Friday, 9:30am–2pm), Old Boat Corner in Hollingbury at £3.50 (Tuesday and Wednesday mornings) and King Alfred Leisure Centre from £5.25 for one child. Of the soft play centres, Level Up at Withdean charges from £1.20 for under-1s, Palace Play starts at £6.50 for under-0.9m children and Funplex at £7.45 in term time. Prices as published on ${PRICES_ON}; Level Up checked 3 December 2026.`,
      },
      {
        question: 'Which soft play in Brighton is best for toddlers?',
        answer:
          "Level Up at Withdean has a sensory toddler zone for ages 0–3, and Funplex has a two-level toddler area. Just outside the city, Meridian Mayhem in Peacehaven has a baby and toddler zone for under-5s, and The Doves Play Barn near Uckfield describes a toddler-safe area with a café. Hangleton Community Centre's weekday sessions are an inexpensive option for little ones.",
      },
      {
        question: 'Is any soft play in Brighton open late?',
        answer:
          `Level Up at Withdean is open latest inside the city: 9am–7:30pm Monday to Friday and 9am–6pm on Saturday. Funplex is open 10am–6pm every day, and Palace Play 11am–5pm on weekdays and 10am–6pm at weekends. Nearby, Monkey Bizness in Lewes and Magic Castle at Peacehaven Leisure Centre are open until 6pm every day. Hours as listed on ${HOURS_ON}; they change in school holidays, so check before you go.`,
      },
      {
        question: 'Is there SEN-friendly soft play in Brighton?',
        answer:
          "Level Up at Withdean runs SEN sessions, and Meridian Mayhem in Peacehaven runs SEND sessions. Sharky's at Henfield Leisure Centre lists SEN sessions on the first and third Thursday of each month; they are often fully booked, so book ahead.",
      },
      {
        question: 'Where can I have a kids party in Brighton?',
        answer:
          "Level Up at Withdean has party rooms, and Funplex and Palace Play are both listed for parties. Meridian Mayhem in Peacehaven publishes four party packages, and Monkey Bizness in Lewes three (each for a minimum of 12 children). Sharky's in Henfield, The Doves Play Barn near Uckfield and Jumpin Fun in Burgess Hill also have party pages. Prices and availability are set by each venue.",
      },
      {
        question: 'Are there trampoline parks in Brighton?',
        answer:
          "Not one we can confirm as open. Sky High Trampoline Park in Peacehaven is shown by Google as permanently closed. The nearest venue with trampolines we list is Fun Abounds Trampoline & Gymnastics Centre in Uckfield, about 14 miles away; Jumpin Fun in Burgess Hill is an inflatable park, not a trampoline park.",
      },
    ],
  },

  hull: {
    // Prices re-verified 5 December 2026 from each venue's own website. Several Hull
    // venues only show prices inside their booking systems, so those prices are not
    // quoted here rather than repeated from older guides. Areas: our listings' postcodes.
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'beverley', label: 'Beverley' },
      { slug: 'bridlington', label: 'Bridlington' },
    ],
    sections: [
      {
        heading: 'Soft play in Hull: where it is',
        paragraphs: [
          "Hull's soft play is spread across the city rather than in one retail park. In west Hull (HU5) there are [Big Fun](/soft-play/hull/big-fun-hull) and [Adventure Play Town](/soft-play/hull/adventure-play-town-hull), an imagination town for younger children. North Hull (HU6) has [Ping Pong Tots](/soft-play/hull/ping-pong-tots) on Clough Road and [Little Monkeys at Active+](/soft-play/hull/little-monkeys-active-plus). Bransholme and Kingswood (HU7) have [Monkey Bizness](/soft-play/hull/monkey-bizness) and [Simsory Sensory](/soft-play/hull/simsory-sensory-hull). East Hull (HU9) has [East Coast Crazy Kids](/soft-play/hull/crazy-kids-hull), [Let's Play Hull](/soft-play/hull/let-s-play), a fantasy role-play village, and [the Freedom Centre](/soft-play/hull/the-freedom-centre-hull) on Preston Road.",
          "In and around the city centre are [Little Astronauts](/soft-play/hull/little-astronauts-hull), [Rock Up](/soft-play/hull/rock-up) at St Stephen's, which offers soft play alongside climbing, and the Crazy Club soft play at [Superbowl UK](/soft-play/hull/superbowl-uk) in Princes Quay. Bowling, trampoline and arcade venues such as Gravity Active, Funstation and Hollywood Bowl are listed under other family activities rather than as soft play.",
        ],
      },
      {
        heading: 'What soft play costs in Hull',
        paragraphs: [
          "Only a few Hull venues publish entry prices on their own websites, so this is what we could verify on 5 December 2026. [Ping Pong Tots](/soft-play/hull/ping-pong-tots) charges £10 per child with adults free for its midweek walk-in sessions. [Little Astronauts](/soft-play/hull/little-astronauts-hull) charges from £8.95: over-2s £9.95 off-peak or £11.95 at peak times, under-2s £8.95 or £10.75, under-12-months £3.00 or £3.75, under-6-months free, and adults £2.50 or £3.75, for at least two hours. [Kingstown Wacky Warehouse](/soft-play/hull/kingstown-wacky-warehouse-hull) in Hedon charges £5.00 per child for general admission. [Our Imagination Station](/soft-play/hull/our-imagination-station-hull) in Hessle charges £7.95 for children aged 2 and over, £5.95 for ages 1 to 2 and £1.50 per adult, with under-1s free. [William's Den](/soft-play/hull/william-s-den-hull) near North Cave charges from £7.70 for all-day admission in term time, with toddler play on Fridays from £5.70. [Gravity Active](/soft-play/hull/gravity-active) at St Stephen's charges £15.00 for one hour of open jump.",
          "Adventure Play Town, Let's Play Hull, Crazy Club at Superbowl, Blue Kangaroo, Big Fun, Monkey Bizness, Little Monkeys at Active+ and The Secret Village do not publish entry prices on their own websites — prices appear only when you book — so check with the venue before you go rather than relying on older prices quoted elsewhere. Prices as published by each venue on 5 December 2026; check before you travel.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Let's Play Hull has a baby soft play area within its fantasy village, and Adventure Play Town is a role-play town aimed at younger children. [Little Astronauts](/soft-play/hull/little-astronauts-hull) has separate zones for under-4s and over-4s, plus a Baby Social on Wednesday mornings at £6 for a parent and baby. [Ping Pong Tots](/soft-play/hull/ping-pong-tots) is for ages 0 to 8 and mixes soft play with role play. In Cottingham, [Blue Kangaroo](/soft-play/hull/blue-kangaroo-hull) is for children up to about 8, with a separate under-3s area. [Kingstown Wacky Warehouse](/soft-play/hull/kingstown-wacky-warehouse-hull) in Hedon has a tots area, and [Our Imagination Station](/soft-play/hull/our-imagination-station-hull) in Hessle is aimed at ages 1 to 7. [The Secret Village](/soft-play/hull/the-secret-village-hull) in Anlaby runs 90-minute role-play sessions.",
        ],
      },
      {
        heading: 'SEN and sensory play',
        paragraphs: [
          "Little Astronauts runs SEND sessions on Tuesdays from 4pm to 6pm, and Ping Pong Tots describes its play as SEN-inclusive. Let's Play Hull is listed with SEN sessions, and Simsory Sensory in Bransholme is a sensory play venue. Gravity Active and Rock Up both run SEN sessions or tickets, and William's Den near North Cave describes itself as SEND-friendly. Session times change through the year, so check with the venue before you go, and ask whether a quieter session is available.",
        ],
      },
      {
        heading: 'Older children',
        paragraphs: [
          "Once a frame stops being a challenge, Rock Up Hull adds climbing walls to its soft play, and [Inflata Nation](/soft-play/hull/inflata-nation-inflatable-theme-park) is an inflatable park; both price by booking, so book online for current prices. Gravity Active Hull charges £15.00 for one hour of open jump. [William's Den](/soft-play/hull/william-s-den-hull) near North Cave is an adventure play barn and says on its own site that it is not soft play.",
        ],
      },
      {
        heading: 'Just outside Hull',
        paragraphs: [
          "Venues in the surrounding towns are listed separately below the Hull list: [Our Imagination Station](/soft-play/hull/our-imagination-station-hull) in Hessle, Blue Kangaroo in Cottingham, [The Secret Village](/soft-play/hull/the-secret-village-hull) role-play centre in Anlaby, Kingstown Wacky Warehouse in Hedon, and [Beach Cove](/soft-play/hull/beach-cove-adventure-play-area-hull) at Hornsea Village, which has indoor and outdoor play. For Beverley and Bridlington, see [soft play in Beverley](/soft-play/beverley) and [soft play in Bridlington](/soft-play/bridlington).",
          "More Hull guides: [cheap soft play in Hull](/blog/cheap-soft-play-in-hull), [toddler soft play in Hull](/blog/best-toddler-soft-play-in-hull) and [rainy day ideas in Hull](/blog/rainy-day-activities-hull).",
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does soft play cost in Hull?',
        answer:
          "The prices we could verify on 5 December 2026: [Kingstown Wacky Warehouse](/soft-play/hull/kingstown-wacky-warehouse-hull) in Hedon £5.00 per child; [Our Imagination Station](/soft-play/hull/our-imagination-station-hull) in Hessle £7.95 for ages 2 and over; [Ping Pong Tots](/soft-play/hull/ping-pong-tots) £10 per child with adults free; [Little Astronauts](/soft-play/hull/little-astronauts-hull) from £8.95; [William's Den](/soft-play/hull/william-s-den-hull) from £7.70. Adventure Play Town, Let's Play Hull, Crazy Club, Blue Kangaroo and several others do not publish entry prices on their own websites — prices appear only when you book. Check before you go.",
      },
      {
        question: 'Which soft play in Hull is best for babies and toddlers?',
        answer:
          "Let's Play Hull has a baby soft play area, [Little Astronauts](/soft-play/hull/little-astronauts-hull) has a separate under-4s zone and a Wednesday Baby Social at £6, and [Ping Pong Tots](/soft-play/hull/ping-pong-tots) is for ages 0 to 8. Just outside the city, Blue Kangaroo in Cottingham is for children up to about 8, with an under-3s area, and [Our Imagination Station](/soft-play/hull/our-imagination-station-hull) in Hessle is aimed at ages 1 to 7.",
      },
      {
        question: 'Where is soft play in east and west Hull?',
        answer:
          "In east Hull (HU9): East Coast Crazy Kids, Let's Play Hull and the Freedom Centre on Preston Road. In west Hull (HU5): Big Fun and Adventure Play Town. North Hull and Bransholme have Ping Pong Tots, Little Monkeys at Active+ and Monkey Bizness, and the city centre has Little Astronauts, Rock Up and Crazy Club at Princes Quay.",
      },
      {
        question: 'Is there SEN-friendly or sensory soft play in Hull?',
        answer:
          "Little Astronauts runs SEND sessions on Tuesday afternoons, [Ping Pong Tots](/soft-play/hull/ping-pong-tots) describes its play as SEN-inclusive, and Let's Play Hull is listed with SEN sessions. Simsory Sensory in Bransholme is a sensory play venue, and [William's Den](/soft-play/hull/william-s-den-hull) near North Cave describes itself as SEND-friendly. Session times change, so ask the venue which sessions are quieter or SEN-only.",
      },
      {
        question: 'What is there for older children in Hull?',
        answer:
          "Rock Up Hull combines soft play with climbing walls, Inflata Nation is an inflatable park and Gravity Active Hull charges £15 for one hour of open jump; Rock Up and Inflata Nation price by online booking. [William's Den](/soft-play/hull/william-s-den-hull) near North Cave is an adventure play barn rather than soft play.",
      },
      {
        question: 'Which soft play in Hull is open latest?',
        answer:
          "Rock Up at St Stephen's is open until 7.30pm in term time (8pm in the holidays), and Gravity Active there until 8pm. Most dedicated soft play centres close earlier — Little Astronauts until 6pm Monday to Saturday, Adventure Play Town until 5pm at weekends. Superbowl UK and Funstation stay open much later, but they are bowling and arcade venues with soft play alongside rather than soft play centres.",
      },
      {
        question: 'Is there soft play near Hull city centre?',
        answer:
          "Yes — Little Astronauts is on the top floor of the Prospect Centre, and St Stephen's has Rock Up, Gravity Active and Funstation together. Crazy Club is at Superbowl UK in Princes Quay on the marina. Big Fun and Adventure Play Town are a short drive west in HU5, on National Avenue and Clough Road.",
      },
    ],
  },


  nottingham: {
    // Verified guide 5 December 2026, replacing the listings guide: prices read from each
    // venue's own website. Venues that only show prices when you book are named as not
    // publishing prices. Hucknall, Long Eaton, Mansfield and Ashfield venues are named
    // in their real towns, as in the Swansea guide.
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'derby', label: 'Derby' },
      { slug: 'leicester', label: 'Leicester' },
      { slug: 'loughborough', label: 'Loughborough' },
    ],
    sections: [
      {
        heading: 'Soft play in Nottingham: where it is',
        paragraphs: [
          "In the city centre, [Planet Bounce](/soft-play/nottingham/planet-bounce-inflatable-park) on Huntingdon Street is an inflatable park, and [Devastation Station](/soft-play/nottingham/devastation-station-play-cafe) is a play café. To the north, [Pirates Play, Party & Laser Centre](/soft-play/nottingham/pirates-play-party-laser-centre-nottingham) (NG5) and [Tumble Town](/soft-play/nottingham/tumble-town-play-centre-ltd-nottingham) in Arnold. West of the centre, [Tiny Town Adventures](/soft-play/nottingham/tiny-town-adventures-role-play-centre-nottingham) on Radford Road and [Robyn's World](/soft-play/nottingham/robyn-s-world-nottingham) are role-play centres, and [Kidz Kaboom](/soft-play/nottingham/kidz-kaboom-nursery-and-soft-play-centre-nottingham) is a nursery with a soft play centre. [Meadows Play Centre](/soft-play/nottingham/meadows-play-centre-soft-play-nottingham) is just south of the centre, and [Fun Valley](/soft-play/nottingham/fun-valley) is east, in Carlton.",
          "Beeston and Stapleford have [Hocus Pocus](/soft-play/nottingham/hocus-pocus-soft-play-and-party-venue-nottingham), [Little Foxes Play Town](/soft-play/nottingham/little-foxes-play-town-nottingham) on Chilwell Road, [The Square Play Cafe](/soft-play/nottingham/the-square-play-cafe-nottingham) and [Mighty Monsters](/soft-play/nottingham/mighty-monsters-nottingham). Hucknall has [Squiggles Playden](/soft-play/nottingham/squiggles-playden-nottingham), [Oceans of Fun](/soft-play/nottingham/oceans-of-fun-nottingham) and [My Little World](/soft-play/nottingham/my-little-world-play-centre).",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Nottingham',
        paragraphs: [
          "The cheapest published prices we found are at [Plank & Leggit Wacky Warehouse](/soft-play/nottingham/plank-leggit-wacky-warehouse-nottingham) in Sawley, which charges £6.00 per child for general admission. [Pirates Play](/soft-play/nottingham/pirates-play-party-laser-centre-nottingham) in Sherwood charges £6.00 online for ages 6 months to 3 years and £7.00 online for ages 4 to 11, with adults £1.00 and under-6-month-olds £1.00. [Little Foxes Play Town](/soft-play/nottingham/little-foxes-play-town-nottingham) in Beeston charges £7.95 on weekdays or £8.95 at weekends for a child aged 1 or over plus one free adult, with non-walkers £4.00 or £5.00. [Devastation Station](/soft-play/nottingham/devastation-station-play-cafe) in the city centre charges £7.00 for children aged 12 months and over, £4.00 for ages 6 to 12 months, with under-6-month-olds free — and play is free with lunch. [Fun Valley](/soft-play/nottingham/fun-valley) in Colwick charges £9.40 for ages 0 to 4 and £11.90 for ages 5 and over, with under-12-month-olds £3.00 and adults £2.50; members pay £7.50 and £9.50. [Ed & Molly's Playbarn](/soft-play/nottingham/ed-molly-s-playbarn-nottingham) in East Bridgford charges £9.50 for ages 3 and over, £7.50 for ages 12 to 36 months, £4.50 for ages 6 to 11 months and £1.50 per adult.",
          "Tumble Town, Tiny Town Adventures, Robyn's World, Kidz Kaboom, Meadows Play Centre, Planet Bounce, Hocus Pocus, Mighty Monsters, The Square Play Cafe, Squiggles Playden, Oceans of Fun, Cyril's Fun House, Treetops, Supernova, Playmania, i FUN, Jimmy Beans and Bizzy Beans do not publish entry prices on their own websites — prices appear only when you book — so check with the venue before you go. Prices as published by each venue on 5 December 2026; check before you travel.",
        ],
      },
      {
        heading: 'Role play, inflatables and play cafés',
        paragraphs: [
          "Not every Nottingham venue is a climbing frame. Tiny Town Adventures, Robyn's World and Little Foxes Play Town are built around role play, which suits imaginative younger children. Planet Bounce is an inflatable park and Pirates adds laser games to its soft play, which suit older children. The Square Play Cafe in Beeston and Devastation Station in the city centre are play cafés, smaller and calmer than the big frames.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Fun Valley charges £14 per child off-peak or £17 at peak times, for 105 minutes including food. Mighty Monsters in Stapleford charges from £235 for a Mini Monsters party for up to 20 children, or £355 for exclusive use. The Square Play Cafe in Beeston charges £225 for its Silver party or £300 for Gold, both for 90 minutes of exclusive hire. Ed & Molly's Playbarn in East Bridgford charges £275 for 15 children. Hocus Pocus in Beeston, Pirates Play, Tumble Town, Squiggles Playden, Oceans of Fun, Cyril's Fun House, Playmania and Jimmy Beans all run parties too, but none publishes a party price on its own website — ask the venue for a quote.",
        ],
      },
      {
        heading: 'Trampoline parks near Nottingham',
        paragraphs: [
          "We don't list a trampoline park inside Nottingham. The nearest we list are [Freestyle Trampoline Park](/soft-play/nottingham/freestyle-trampoline-park-soft-play-and-inflatable-nottingham) in Kirkby-in-Ashfield, which also has soft play and inflatables — its open jump plus climbing wall bundle is £18.90 per person — and [i FUN Trampoline & Soft Play](/soft-play/nottingham/i-fun-trampoline-soft-play-mansfield) in Mansfield Woodhouse, which prices by booking. Planet Bounce in the city centre is an inflatable park and also prices by booking.",
        ],
      },
      {
        heading: 'Just outside Nottingham',
        paragraphs: [
          "Venues in nearby towns are listed separately below the Nottingham list. Long Eaton has [Cyril's Fun House](/soft-play/nottingham/cyrils-fun-house-nottingham), Cyril's Nut Hut and [Plank & Leggit Wacky Warehouse](/soft-play/nottingham/plank-leggit-wacky-warehouse-nottingham). Further out are [Treetops Activity Centre](/soft-play/nottingham/treetops-activity-centre-nottingham) in Riddings, near Alfreton, [Dinky Dino's](/soft-play/nottingham/dinky-dino-s-soft-play-nottingham) in Heanor, [Ed & Molly's Playbarn](/soft-play/nottingham/ed-molly-s-playbarn-nottingham) on the Fosse Way at East Bridgford, [Supernova Stay and Play](/soft-play/nottingham/supernova-stay-and-play-nottingham) in Southwell, and Jimmy Beans and Bizzy Beans around Sutton-in-Ashfield. For Derby, see [soft play in Derby](/soft-play/derby).",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Nottingham?',
        answer:
          "[Plank & Leggit Wacky Warehouse](/soft-play/nottingham/plank-leggit-wacky-warehouse-nottingham) in Sawley charges £6.00 per child. In Nottingham itself, [Pirates Play](/soft-play/nottingham/pirates-play-party-laser-centre-nottingham) charges £6.00 online for ages 6 months to 3 years, and [Devastation Station](/soft-play/nottingham/devastation-station-play-cafe) in the city centre charges £7.00 for children aged 12 months and over, with under-6-month-olds free.",
      },
      {
        question: 'Where is soft play in Nottingham city centre?',
        answer:
          "Planet Bounce, an inflatable park on Huntingdon Street, and Devastation Station, a play café, are in the city centre. Tiny Town Adventures and Robyn's World (role play) and Kidz Kaboom are just west of the centre, and Meadows Play Centre is just south.",
      },
      {
        question: 'Is there role-play soft play in Nottingham?',
        answer:
          "Yes. Tiny Town Adventures on Radford Road, Robyn's World and Little Foxes Play Town in Beeston are all built around themed role-play rather than a climbing frame, which suits imaginative younger children.",
      },
      {
        question: 'Are there trampoline parks near Nottingham?',
        answer:
          "Not inside the city in our listings. The nearest we list are Freestyle Trampoline Park in Kirkby-in-Ashfield, which also has soft play and inflatables — its open jump plus climbing wall bundle is £18.90 per person — and i FUN Trampoline & Soft Play in Mansfield Woodhouse, which prices by booking. Planet Bounce in the city centre is an inflatable park.",
      },
      {
        question: 'Is there SEN-friendly soft play in Nottingham?',
        answer:
          "Pirates Play runs a SEND session on the first Wednesday of each month from 4pm to 6pm, and Cyril's Fun House in Long Eaton runs SEN quiet sessions with a sensory room. The Square Play Cafe in Beeston is listed with SEN-friendly sessions. Smaller play cafés and role-play centres are often calmer than the big frames; ask any venue whether it runs a quieter session.",
      },
      {
        question: 'Where can I have a kids party in Nottingham?',
        answer:
          "Fun Valley charges £14 per child off-peak or £17 at peak times. Mighty Monsters in Stapleford charges from £235, The Square Play Cafe in Beeston from £225, and Ed & Molly's Playbarn in East Bridgford £275 for 15 children. Hocus Pocus in Beeston is a soft play and party venue, and Pirates Play adds laser games. Packages and prices are set by each venue, so ask them directly.",
      },
      {
        question: 'Which soft play in Nottingham is open latest?',
        answer:
          "[Plank & Leggit Wacky Warehouse](/soft-play/nottingham/plank-leggit-wacky-warehouse-nottingham) in Sawley is open until 8pm on Fridays and Saturdays. Freestyle Trampoline Park in Kirkby-in-Ashfield is open until 7pm Monday to Saturday, and Squiggles Playden and Playmania in Mansfield until 6.30pm on weekdays. Most soft play centres in Nottingham close at 6pm.",
      },
    ],
  },


  birmingham: {
    // Verified guide 5 December 2026, replacing the listings guide: prices read from each
    // venue's own website. Venues that only show prices when you book are named as not
    // publishing prices. Redditch, Smethwick and Willenhall venues are named in their
    // real towns, as in the Swansea guide.
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'solihull', label: 'Solihull' },
      { slug: 'walsall', label: 'Walsall' },
      { slug: 'dudley', label: 'Dudley' },
      { slug: 'coventry', label: 'Coventry' },
    ],
    sections: [
      {
        heading: 'Soft play in Birmingham: where it is',
        paragraphs: [
          "Near the city centre, [360 Play](/soft-play/birmingham/360-play-birmingham) and [Rock Up](/soft-play/birmingham/rock-up-birmingham), which combines climbing with soft play, share Broadway Plaza on Ladywood Middleway, and [Teenie Weenies](/soft-play/birmingham/teenie-weenies-softplay-and-nursery-birmingham) is on Park Street. East of the centre are [Monster Mayhem](/soft-play/birmingham/monster-mayhem-birmingham) at Star City, [Bounce Mania](/soft-play/birmingham/bounce-mania-birmingham), [The Play Station](/soft-play/birmingham/the-play-station-birmingham) in Saltley, [Inflata Nation](/soft-play/birmingham/inflata-nation-inflatable-theme-park) at Stechford Retail Park, [Tumble & Giggle](/soft-play/birmingham/tumble-giggle-birmingham) in Yardley and the Fuzzy Ed's at [St Bernards Grange](/soft-play/birmingham/fuzzy-eds-st-bernards-grange-sheldon) in Sheldon.",
          "South Birmingham has the most choice: [Air Nation](/soft-play/birmingham/air-nation-birmingham) and [Berzerk Active Play](/soft-play/birmingham/berzerk-active-play) in Kings Heath, [The Soft Play Café](/soft-play/birmingham/the-soft-play-caf-birmingham) in Stirchley, [Humpty Dumpty's](/soft-play/birmingham/humpty-dumpty-s-birmingham) in Selly Oak, [Little Tinkers](/soft-play/birmingham/little-tinkers-birmingham) in Weoley Castle, [Treasure Island](/soft-play/birmingham/treasure-island-play-ltd-birmingham) on the Bristol Road and [Little Dots Play Village](/soft-play/birmingham/little-dots-play-village-birmingham) near Maypole. Harborne has [The Little High Street](/soft-play/birmingham/the-little-high-street) and the [Old House At Home Wacky Warehouse](/soft-play/birmingham/old-house-at-home-wacky-warehouse-birmingham). In the north, Erdington has [Flamingoo](/soft-play/birmingham/flamingoo-soft-play-birmingham), [Neverland Fun House](/soft-play/birmingham/neverland-fun-house-under-new-management-birmingham) and [Party and Play](/soft-play/birmingham/party-and-play), and Great Barr has [Wibbly Wobbly World of Play](/soft-play/birmingham/wibbly-wobbly-world-of-play-birmingham) and [Grapevine](/soft-play/birmingham/grapevine-soft-play-great-barr).",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Birmingham',
        paragraphs: [
          "The cheapest published prices we found are at [Monster Mayhem](/soft-play/birmingham/monster-mayhem-redditch) in Redditch: £1.00 for under-1s and £4.50 off-peak for ages 1 to 3, or £5.50 at peak times, with ages 4 to 15 at £5.50 or £6.50. In Birmingham itself, [Bounce Mania](/soft-play/birmingham/bounce-mania-birmingham) in Bordesley Green charges £5.00 for under-4s and £5.00 per child for unlimited stay and play Monday to Thursday, or £7.00 for ages 4 and over, with adults £2.00. [Grapevine](/soft-play/birmingham/grapevine-soft-play-great-barr) in Great Barr charges £5.00 for ages 6 to 23 months, £7.80 for ages 2 to 13, £2.00 per adult and £4.00 for SEN sessions. [Rock Up](/soft-play/birmingham/rock-up-birmingham) on Ladywood Middleway charges £5.95 for its under-5s soft play, with under-11-month-olds and parents free. [Flamingoo](/soft-play/birmingham/flamingoo-soft-play-birmingham) in Erdington charges £6.95 for ages 1 to 3 and £8.95 for ages 3 to 10 on weekdays, or £8.95 and £9.95 at weekends, with two parents free.",
          "The dearest is [360 Play](/soft-play/birmingham/360-play-birmingham) on Ladywood Middleway, which charges £14.95 off-peak or £16.95 at peak times for ages 4 to 12, with adults £6.95 or £7.95 — though it has no time limit, so children can stay all day. It is cheaper after 3pm on term-time weekdays: £8.95 for ages 1 to 3 and £9.95 for ages 4 to 12. [AirHop](/soft-play/birmingham/airhop-adventure-trampoline-park-birmingham-formerly-rush-birmingham) in Kings Norton charges from £15.95 for 60 minutes of open jump.",
          "Berzerk in Kings Heath, Monster Mayhem at Star City, Teenie Weenies in the city centre, Treasure Island in Northfield, Inflata Nation in Stechford, Gravity Active at Star City, Humpty Dumpty's, Little Tinkers, The Soft Play Café, Tumble & Giggle, Wibbly Wobbly, Neverland, Party and Play, The Play Station and the Fuzzy Ed's sites do not publish entry prices on their own websites — prices appear only when you book — so check with the venue before you go. Prices as published by each venue on 5 December 2026; check before you travel.",
        ],
      },
      {
        heading: 'Inflatable parks, trampolines and climbing',
        paragraphs: [
          "For older children, Inflata Nation in Stechford and Air Nation in Kings Heath are inflatable parks, and Rock Up adds climbing walls to its soft play. AirHop in Kings Norton charges from £15.95 for 60 minutes of open jump, with After Dark sessions on Friday and Saturday evenings at £19.95. Gravity Active at Star City prices by booking. Rock Up's soft play is £5.95 for under-5s, with toddler climbing at £12.95 on weekday mornings.",
        ],
      },
      {
        heading: 'Toddlers, SEN and play cafés',
        paragraphs: [
          "The Soft Play Café in Stirchley, Little Latte Land in Quinton and The Little High Street in Harborne are smaller, café-style venues that suit toddlers. Little Tinkers in Weoley Castle is for birth to 4 years only. Flamingoo in Erdington is for ages 1 to 10, with a separate toddler price. Bounce Mania has a dedicated toddler area, and Grapevine has a SEN price of £4.00. Monster Mayhem at Star City and Rock Up are listed with SEN sessions; Berzerk runs dedicated SEND sessions, Gravity Active and Inflata Nation list SEN-friendly sessions, and Imagination Street in Redditch lists a SEN session in its booking options. Ask any venue for current times.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "[Bounce Mania](/soft-play/birmingham/bounce-mania-birmingham) runs parties at £10.99 per child, with 90 minutes of play, a hot buffet, a private room and a host. [The Play Station](/soft-play/birmingham/the-play-station-birmingham) in Saltley charges £12.00 per child, and [Neverland Fun House](/soft-play/birmingham/neverland-fun-house-under-new-management-birmingham) in Erdington also charges £12.00 per child. [Imagination Street](/soft-play/birmingham/imagination-street-redditch) in Redditch charges £16.95 per child for soft play parties, £13.45 for inflatable park parties and £17.95 for a combination. [Monster Mayhem](/soft-play/birmingham/monster-mayhem-redditch) in Redditch charges £11.00 off-peak or £12.00 at peak times per child. [Flamingoo](/soft-play/birmingham/flamingoo-soft-play-birmingham) runs exclusive-hire parties from £450. 360 Play, Rock Up, Party and Play, Little Tinkers, Grapevine, Teenie Weenies and Treasure Island all run parties too, but none publishes a party price on its own website — ask the venue for a quote.",
        ],
      },
      {
        heading: 'Just outside Birmingham',
        paragraphs: [
          "Venues in nearby towns are listed separately below the Birmingham list: [Pippatopia](/soft-play/birmingham/pippatopia-smethwick) in Smethwick (ages 0–7), [360 Play](/soft-play/birmingham/360-play-redditch) and [Monster Mayhem](/soft-play/birmingham/monster-mayhem-redditch) in Redditch, [Imagination Street](/soft-play/birmingham/imagination-street-redditch) at Astwood Bank and the [Wacky Warehouse at The Broadway](/soft-play/birmingham/wacky-warehouse-broadway-willenhall) in Willenhall. See also [soft play in Solihull](/soft-play/solihull) and [soft play in Walsall](/soft-play/walsall).",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Birmingham?',
        answer:
          "[Monster Mayhem](/soft-play/birmingham/monster-mayhem-redditch) in Redditch charges £1.00 for under-1s and £4.50 off-peak for ages 1 to 3. In Birmingham itself, [Bounce Mania](/soft-play/birmingham/bounce-mania-birmingham) charges £5.00 for under-4s and for unlimited stay and play Monday to Thursday, [Grapevine](/soft-play/birmingham/grapevine-soft-play-great-barr) charges £5.00 for ages 6 to 23 months, and Rock Up's soft play is £5.95 for under-5s.",
      },
      {
        question: 'Where is soft play in south Birmingham?',
        answer:
          "South Birmingham has the most choice: Air Nation and Berzerk Active Play in Kings Heath, The Soft Play Café in Stirchley, Humpty Dumpty's in Selly Oak, Little Tinkers in Weoley Castle, Treasure Island on the Bristol Road and Little Dots Play Village near Maypole. AirHop trampoline park is in Kings Norton.",
      },
      {
        question: 'Where is soft play in north Birmingham and Erdington?',
        answer:
          "Erdington has Flamingoo, Neverland Fun House and Party and Play, and Great Barr has Wibbly Wobbly World of Play and Grapevine. Fuzzy Ed's at the Hare & Hounds is at Minworth, near Sutton Coldfield.",
      },
      {
        question: 'Are there trampoline and inflatable parks in Birmingham?',
        answer:
          "Yes. AirHop in Kings Norton charges from £15.95 for 60 minutes of open jump, and Gravity Active at Star City prices by booking. Inflata Nation in Stechford and Air Nation in Kings Heath are inflatable parks. Rock Up on Ladywood Middleway combines climbing walls with soft play.",
      },
      {
        question: 'Is there SEN-friendly soft play in Birmingham?',
        answer:
          "[Grapevine](/soft-play/birmingham/grapevine-soft-play-great-barr) in Great Barr charges £4.00 for SEN sessions. Berzerk in Kings Heath runs dedicated SEND sessions, and Rock Up, Gravity Active and Inflata Nation all list SEN sessions or SEN-friendly sessions. Monster Mayhem at Star City is listed with SEN sessions. Session times change, so ask the venue which sessions are quieter or SEN-only.",
      },
      {
        question: 'Where can I have a kids party in Birmingham?',
        answer:
          "[Bounce Mania](/soft-play/birmingham/bounce-mania-birmingham) charges £10.99 per child, The Play Station and Neverland Fun House both charge £12.00 per child, and [Monster Mayhem](/soft-play/birmingham/monster-mayhem-redditch) in Redditch charges £11.00 off-peak or £12.00 at peak times. [Imagination Street](/soft-play/birmingham/imagination-street-redditch) in Redditch charges £16.95 per child for soft play parties. 360 Play, Rock Up, Party and Play, Little Tinkers and Grapevine also run parties — ask them for a quote.",
      },
      {
        question: 'Which soft play in Birmingham is open latest?',
        answer:
          "Gravity Active at Star City lists closing at 10pm on Fridays, Saturdays and Sundays. AirHop in Kings Norton lists closing at 9pm on Fridays and Saturdays. Among the dedicated soft play centres, Rock Up is open until 7.30pm in term time (8pm in the holidays), and [Monster Mayhem](/soft-play/birmingham/monster-mayhem-redditch) in Redditch and Bounce Mania both close at 8pm on Fridays and Saturdays. Most soft play centres close by 6pm or 6.30pm.",
      },
    ],
  },


  liverpool: {
    // Liverpool verified guide, rewritten 7 December 2026 from each venue's own website.
    // Cirq d-Play is NOT presented as a soft play centre: it closed and is now Cirq D Play
    // Nursery Ltd (Ofsted registered 23 Jan 2026; Liverpool FISD confirms the conversion;
    // a recent review reports a "permanently closed" sign). [VERIFY] retire the row — its
    // data postcode (L5 5HA) is also wrong (real: L5 3LQ).
    // Prices verified from own sites 7 Dec 2026: Slimeville, Imagine That!, Crazy Town,
    // Jungle Fun, Frankie + Lola's, Fun Time, Speckled Frogs, Little Legend's, Flip Out
    // Liverpool, Flip Out Aintree, Ninja Warrior, Sector 8, Bubbles' World of Play,
    // Otterspool, Monkey Town. Amaisleys and Happy Dayz publish no entry price (Facebook
    // only) — both list the same Townsend Lane address, [VERIFY] whether they are the
    // same venue. Volair publishes no entry price; its parties page says £170
    // non-exclusive / £235 exclusive, another page says £225 [VERIFY]. Play Away prices
    // are from third-party listings summarising its site [VERIFY against own site].
    // Time Out prices are from an undated third-party listing [VERIFY]. Manu's Wonderland
    // publishes no prices found. Spaceworld's own prices page would not load
    // (JS-rendered): figures are Kidzdays' transcription of its admission board
    // (£8.95/£10.50); Kidify shows older £7.95/£9.25 [VERIFY]. Monkey Town Liverpool
    // (Brunswick Business Park, L3 4BE) is NOT in the data yet — advertised opening
    // 26 Oct 2026, own site still says "opening soon" on one page [VERIFY open status];
    // its Kirkby centre (132 Cherryfield Drive, L32 8RX) is also missing. Also missing
    // from the data: Little Liverpool Play Village (Speke), So Curious Play Cafe
    // (Smithdown Road), The Storybarn (Calderstones Road), Jump Inc by AirHop
    // (Hunts Cross). Jump Inc, Bounce House and Yellow Sub are shown by Google as
    // permanently closed. Data postcode [VERIFY]s: Speckled Frogs L23 7YX vs own site
    // L23 7XY; Frankie + Lola's L24 9GB vs own site L24 9WA; Flip Out Aintree L9 5AT
    // vs own site L9 5AL. No Liverpool blog post exists, so none is linked.
    verifiedOn: '7 December 2026',
    contentUpdated: '2026-12-07',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'manchester', label: 'Manchester' },
      { slug: 'chester', label: 'Chester' },
    ],
    sections: [
      { heading: 'Soft play in Liverpool: where it is', paragraphs: [
        "In the city centre, [Slimeville](/soft-play/liverpool/slimeville-kids-playground-liverpool) is on Duke Street, rated 4.5 from 136 Google reviews, and [Flip Out Liverpool](/soft-play/liverpool/flip-out) is in Clayton Square. North Liverpool has [Sector 8](/soft-play/liverpool/sector-8-inflatable-theme-park), an inflatable park in Norris Green, and [Amaisleys](/soft-play/liverpool/amaisleys-liverpool) and [Happy Dayz](/soft-play/liverpool/happy-dayz-liverpool) in Clubmoor, with [Imagine That!](/soft-play/liverpool/imagine-that-liverpool) nearby on Faraday Road. One city-centre name to ignore: Cirq d-Play on Great Homer Street has closed as a soft play centre and is now a day nursery, so it is not listed as a play venue below.",
        "Around Aintree and Bootle are [Crazy Town Aintree](/soft-play/liverpool/crazy-town-aintree-liverpool), [Play Away](/soft-play/liverpool/play-away-liverpool), [Time Out](/soft-play/liverpool/time-out-liverpool) and [Manu's Wonderland](/soft-play/liverpool/manu-s-wonderland-play-centre-liverpool), and [Speckled Frogs](/soft-play/liverpool/speckled-frogs-playcentre-liverpool) is in Crosby. South Liverpool has [Jungle Fun](/soft-play/liverpool/jungle-fun-children-s-activity-centre-liverpool) in Belle Vale, [Frankie + Lola's](/soft-play/liverpool/frankie-lola-s) in Hunts Cross, [Volair Adventure Cove](/soft-play/liverpool/volair-adventure-cove-soft-play-liverpool) in Halewood and [Otterspool adventure Liverpool](/soft-play/liverpool/otterspool-adventure), an adventure park with indoor soft play on Otterspool Drive. To the east are [Fun Time](/soft-play/liverpool/fun-time-soft-play-centre-liverpool) in Kirkby, [Kids Adventure Cabin](/soft-play/liverpool/kids-adventure-cabin-liverpool) in Huyton, and [Spaceworld](/soft-play/liverpool/spaceworld-soft-play-liverpool) and [Little Legend's Playhouse](/soft-play/liverpool/little-legend-s-playhouse-liverpool) in Prescot.",
        "There is also a new name in the city centre: Monkey Town Liverpool, at Atlantic Way on Brunswick Business Park, is a large soft play centre for under-12s with a dedicated under-4s area. It was advertised as opening in late October 2026 and is not listed on this page yet — check it is open before you go. Venues across the Mersey and in nearby towns are listed separately below the Liverpool list. On the Wirral: [Adventureland](/soft-play/liverpool/adventureland-liverpool) and [Bubbles' World of Play](/soft-play/liverpool/bubbles-world-of-play-liverpool) at New Brighton, [Monkey House](/soft-play/liverpool/monkey-house-liverpool) in Wallasey, [Little Edenville](/soft-play/liverpool/little-edenville-liverpool) and [Rascalz](/soft-play/liverpool/rascalz-play-centre-liverpool) in Birkenhead, [The Madhouse](/soft-play/liverpool/the-madhouse-liverpool) in Bebington and [Cub and Calf](/soft-play/liverpool/cub-and-calf-parent-hub-limited-liverpool) in West Kirby. North of the city: [The Fun Factor](/soft-play/liverpool/the-fun-factor-liverpool) and [KidzCove](/soft-play/liverpool/kidzcove-play-party-centre-liverpool) in Maghull, [Jungle Play](/soft-play/liverpool/jungle-play-formby-liverpool) in Formby, [JJ's Jungle](/soft-play/liverpool/jj-s-jungle-liverpool) in Ormskirk and [The Jungle](/soft-play/liverpool/the-jungle-skelmersdale-liverpool) in Skelmersdale. East: [Air Nation](/soft-play/liverpool/air-nation-liverpool) in St Helens and [Jellybeans](/soft-play/liverpool/jellybeans-play-centre-liverpool) and [The Hive](/soft-play/liverpool/the-hive-leisure-park-liverpool) in Widnes.",
      ] },
      { heading: 'Prices: what soft play costs in Liverpool', paragraphs: [
        "The cheapest soft play in Liverpool is [Fun Time](/soft-play/liverpool/fun-time-soft-play-centre-liverpool) in Kirkby: £6.50 for children aged 1 to 12, £2.50 for babies aged 6 to 12 months, free for babies under 6 months, and parents and carers go free — with unlimited play during opening hours. [Speckled Frogs](/soft-play/liverpool/speckled-frogs-playcentre-liverpool) in Crosby is the same headline price, £6.50 per 2-hour session, with young babies and adults free. Prices below are as published on each venue's own website on 7 December 2026, except where noted; check before you travel.",
        "In the city centre, [Slimeville](/soft-play/liverpool/slimeville-kids-playground-liverpool) charges by the package rather than per child: a starter package of 1 child and 1 adult is £23.90 for a 90-minute session, with extra children £17.95 and extra adults £5.95. It is for ages 3 to 12, open Tuesday to Sunday 10am to 5.30pm and closed on Mondays, and you book online. [Imagine That!](/soft-play/liverpool/imagine-that-liverpool) on Faraday Road is £19.95 per child at weekends and in school holidays, £8.95 per adult, £15.95 for under-3s, with babies under 12 months free with a paying sibling — and 20% off if you book early. It is pre-booking only. [Crazy Town Aintree](/soft-play/liverpool/crazy-town-aintree-liverpool) runs toddler sessions on term-time weekdays at £8.95 for 6 to 11 month olds and £9.95 for 12 months and over, with a Teddy Bear's Picnic session at £11.95; at weekends and in school holidays it is £11.95 for 6 to 11 month olds and £13.95 for 12 months and over. Babies aged 0 to 5 months go free, adults are £1 on term-time weekdays and £2 at weekends and in holidays, and all sessions must be booked online.",
        "[Jungle Fun](/soft-play/liverpool/jungle-fun-children-s-activity-centre-liverpool) in Belle Vale charges £8.50 off-peak and £10 at peak for over-1s, £5.50 and £6 for under-1s, with under-6-month-olds free with a fully paid child; the first adult is £1.50 and additional adults £2. Sessions are 1 hour 45 minutes and it is open 7 days, 10am to 5.45pm. [Frankie + Lola's](/soft-play/liverpool/frankie-lola-s) in Hunts Cross charges £1.99 for babies aged 0 to 12 months and £6.99 off-peak or £9.95 at peak for toddlers and older children, with adults free; peak is Fridays from 12pm, weekends and school holidays. It is walk-up only and open daily 10am to 6pm. [Little Legend's Playhouse](/soft-play/liverpool/little-legend-s-playhouse-liverpool) in Prescot is for ages 0 to 5 only: £3.50 for 0 to 5 month olds, £5 for 6 to 11 month olds, £9 for ages 1 to 5 and £1 per adult, with no time limit and no need to pre-book. It is open Monday to Saturday 9.15am to 4pm and closed on Sundays.",
        "[Spaceworld](/soft-play/liverpool/spaceworld-soft-play-liverpool) in Prescot charges £8.95 off-peak and £10.50 at peak for over-1s, £3.95 and £4.50 for under-1s, with adults £1 and a Play & Eat ticket at £14.25 off-peak and £15.50 at peak. Its own prices page would not load when we checked, so these figures are a third-party transcription of its admission board — check before you go. [Kids Adventure Cabin](/soft-play/liverpool/kids-adventure-cabin-liverpool) in Huyton does not publish entry prices on its own site; third-party listings put a 2-hour session for one child and one adult at £10.50. It is for ages 0 to 6, open Tuesday to Friday 9.30am to 4pm and Saturday 10am to 4pm, closed Sunday and Monday. [Amaisleys](/soft-play/liverpool/amaisleys-liverpool) and [Happy Dayz](/soft-play/liverpool/happy-dayz-liverpool) in Clubmoor, [Volair Adventure Cove](/soft-play/liverpool/volair-adventure-cove-soft-play-liverpool) in Halewood, [Time Out](/soft-play/liverpool/time-out-liverpool) and [Manu's Wonderland](/soft-play/liverpool/manu-s-wonderland-play-centre-liverpool) in Aintree publish no entry price, so ask them directly or check their Facebook pages before travelling. Monkey Town Liverpool charges £4.95 for under-2s and £9.95 for over-2s, with adults free, and is open Monday to Thursday 9am to 6pm and Friday to Sunday 9am to 8pm.",
        "For the trampoline and inflatable parks, [Flip Out Liverpool](/soft-play/liverpool/flip-out) in the city centre charges £16.95 for a 2-hour standard session at weekends and in holidays (£13.95 for under-1.2m, £16.95 for adults) and £13 off-peak (£9.95 for under-1.2m and adults); a 3-hour session is £21.95 and a family pass for 4 is £51.95 for 2 hours. [Flip Out Aintree](/soft-play/liverpool/flip-out-aintree-liverpool) charges £15 per person for 90 minutes Tuesday to Thursday and £20 Friday to Sunday, with a family pass of £70 for four. [Ninja Warrior UK Adventure Park](/soft-play/liverpool/ninja-warrior-uk-adventure-park) at Speke charges £14.95 for 1 hour and £21.95 for 2 hours, for ages 4 and over, with grip socks £2.95. [Sector 8](/soft-play/liverpool/sector-8-inflatable-theme-park) in Norris Green charges £15 for a 2-hour bounce session, £12.95 for adults, and a family pass of £32 for three or £42 for four. Across the Mersey, [Bubbles' World of Play](/soft-play/liverpool/bubbles-world-of-play-liverpool) at New Brighton charges £8.50 for ages 3 to 11 on term-time weekdays, when you can stay all day, and £14.50 for a 2-hour session at weekends and in holidays; toddlers aged 1 to 2 are £6.50 off-peak and £12 at peak, adults £2.50 and £3.50, and free membership saves 50p a ticket. [Otterspool adventure Liverpool](/soft-play/liverpool/otterspool-adventure) charges £9 per child off-peak and £19 at peak, £4.50 and £9.50 per adult, with under-1s free.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Little Legend's Playhouse](/soft-play/liverpool/little-legend-s-playhouse-liverpool) in Prescot is built entirely for the under-5s: ages 0 to 5 only, no time limit on your session, and sensory messy play on Tuesdays, crafts on Thursdays and messy play and crafts on Saturdays included in the play price. [Kids Adventure Cabin](/soft-play/liverpool/kids-adventure-cabin-liverpool) in Huyton is for ages 0 to 6, with soft play, a sensory room and a craft room, in 2-hour sessions.",
        "[Imagine That!](/soft-play/liverpool/imagine-that-liverpool) runs a midweek Toddler Hangout in term time (September to May): a toddler under 4 is £12.95, an adult £5.95 and a child over 4 £15.95, and babies under 12 months go free with a paying sibling. [Crazy Town Aintree](/soft-play/liverpool/crazy-town-aintree-liverpool) runs dedicated toddler sessions on term-time weekday mornings, plus a Teddy Bear's Picnic session. [Jungle Fun](/soft-play/liverpool/jungle-fun-children-s-activity-centre-liverpool) has a toddler area for under-4s, and [Frankie + Lola's](/soft-play/liverpool/frankie-lola-s) charges just £1.99 for babies aged 0 to 12 months. Monkey Town Liverpool has a dedicated under-4s area, and [Flip Out Aintree](/soft-play/liverpool/flip-out-aintree-liverpool) runs Toddler Takeover sessions for ages 5 and under on Wednesdays and Fridays in term time, 10am to 2.30pm, at £8.50 for a parent and toddler. [Slimeville](/soft-play/liverpool/slimeville-kids-playground-liverpool) is not a toddler venue — it is for ages 3 to 12 — and [Ninja Warrior UK Adventure Park](/soft-play/liverpool/ninja-warrior-uk-adventure-park) is for ages 4 and over, with a separate Mini Ninjas soft play area for 0 to 3s.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Imagine That!](/soft-play/liverpool/imagine-that-liverpool) runs a party package at £495 for up to 20 children, with additional children at £19.95 up to a maximum of 30. [Jungle Fun](/soft-play/liverpool/jungle-fun-children-s-activity-centre-liverpool) runs Bronze parties at £16 off-peak or £18 at peak per person, Silver at £18 or £20 and Gold at £23 or £25. [Frankie + Lola's](/soft-play/liverpool/frankie-lola-s) runs standard parties from £13.95 per person for 90 minutes, with a minimum of 10 children.",
        "[Play Away](/soft-play/liverpool/play-away-liverpool) runs parties from £10.95 per child off-peak and £12.95 at weekends, and [Fun Time](/soft-play/liverpool/fun-time-soft-play-centre-liverpool) runs two-hour parties from £12.95 per child — both figures are from third-party listings, so check with the venue before booking. [Speckled Frogs](/soft-play/liverpool/speckled-frogs-playcentre-liverpool) runs themed parties from £215 for 10 children, and [Spaceworld](/soft-play/liverpool/spaceworld-soft-play-liverpool) runs parties from £22 per child, again from third-party listings. [Volair Adventure Cove](/soft-play/liverpool/volair-adventure-cove-soft-play-liverpool) lists soft play parties at £170 for non-exclusive use and £235 for exclusive use, for up to 20 children with extra children at £5.50 each — though another page on its site says £225, so confirm the price when you book.",
        "For older children, [Flip Out Liverpool](/soft-play/liverpool/flip-out) runs standard parties at £19 per person and awesome parties at £25, and [Ninja Warrior UK Adventure Park](/soft-play/liverpool/ninja-warrior-uk-adventure-park) runs a Warrior package at £22 per guest. [Sector 8](/soft-play/liverpool/sector-8-inflatable-theme-park) runs party rooms at £19.95 per person with a minimum of 10, for a 1-hour bounce plus 30 minutes in the party room. [Otterspool adventure Liverpool](/soft-play/liverpool/otterspool-adventure) runs all-in parties at £24.50 per child, with a maximum of 32 children. Most soft play centres take party bookings, so ask any venue directly if it does not publish a package.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "Several Liverpool venues run bookable quiet sessions. [Slimeville](/soft-play/liverpool/slimeville-kids-playground-liverpool) runs SEN sessions on Wednesdays at 12pm and Thursdays at 4pm. [Flip Out Liverpool](/soft-play/liverpool/flip-out) runs a SEND session on Sundays from 10am, from £10, with parents and carers free. [Flip Out Aintree](/soft-play/liverpool/flip-out-aintree-liverpool) runs ASD sessions on Tuesdays at 5.30pm and Sundays at 10am, at £14 per person, with the lights and music turned down. [Spaceworld](/soft-play/liverpool/spaceworld-soft-play-liverpool) runs SEN sessions at £7 for over-1s and £2.95 for under-1s, with adults £1, and booking is essential.",
        "None of the dedicated soft play centres in Liverpool is currently marked as SEN-friendly on this site, and none publishes a regular SEN session time beyond those above. Parent reviews mention an autism-friendly hour at [Amaisleys](/soft-play/liverpool/amaisleys-liverpool) in Clubmoor — check with the venue, as it is not on its own site. As everywhere, term-time weekday mornings are generally the quietest time to visit, and several venues run quieter provision without advertising it, so ask before you go.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Liverpool has plenty for older children, but check what each venue actually is before you go. [Flip Out Liverpool](/soft-play/liverpool/flip-out) in the city centre has no trampolines despite the name: it is three floors of toddler soft play, a ninja playground, a ball pit, Floor Is Fire, interactive football, a battle cannon arena, bumper cars, laser quest (closed Monday to Friday), a roller rink and a diner. [Flip Out Aintree](/soft-play/liverpool/flip-out-aintree-liverpool) is the trampoline park of the two, with trampolines, an airbag, drop slides, a donut slide, ninja tag, a climbing tower and a toddler soft play area.",
        "[Ninja Warrior UK Adventure Park](/soft-play/liverpool/ninja-warrior-uk-adventure-park) at Speke is for ages 4 and over, with a Mini Ninjas soft play area for 0 to 3s booked separately, and [Sector 8](/soft-play/liverpool/sector-8-inflatable-theme-park) in Norris Green is an inflatable theme park with a dedicated under-4s arena and an indoor football pitch. Across the Mersey, [Bubbles' World of Play](/soft-play/liverpool/bubbles-world-of-play-liverpool) at New Brighton has one of the largest soft play frames in the UK, according to its own site, plus unlimited ride-ons included in admission. [Otterspool adventure Liverpool](/soft-play/liverpool/otterspool-adventure) is a full adventure park — playground, adventure golf, adventure farm, go karts and indoor soft play — rather than a soft play centre on its own. Jump Inc in Hunts Cross, Bounce House and Yellow Sub are shown by Google as permanently closed, so they are not listed.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Liverpool?',
        answer:
          "The cheapest is [Fun Time](/soft-play/liverpool/fun-time-soft-play-centre-liverpool) in Kirkby, at £6.50 for children aged 1 to 12, with babies 6 to 12 months at £2.50, under-6-month-olds free, adults free and unlimited play during opening hours. [Speckled Frogs](/soft-play/liverpool/speckled-frogs-playcentre-liverpool) in Crosby is the same headline price, £6.50 per 2-hour session with adults free. [Frankie + Lola's](/soft-play/liverpool/frankie-lola-s) in Hunts Cross is £6.99 off-peak, and Monkey Town Liverpool charges £4.95 for under-2s (over-2s £9.95, adults free).",
      },
      {
        question: 'Where is the best soft play for toddlers in Liverpool?',
        answer:
          "[Little Legend's Playhouse](/soft-play/liverpool/little-legend-s-playhouse-liverpool) in Prescot is built entirely for ages 0 to 5, at £9 for ages 1 to 5, with no time limit. [Kids Adventure Cabin](/soft-play/liverpool/kids-adventure-cabin-liverpool) in Huyton is for ages 0 to 6, with a sensory room and a craft room. [Imagine That!](/soft-play/liverpool/imagine-that-liverpool) runs a midweek Toddler Hangout in term time, [Crazy Town Aintree](/soft-play/liverpool/crazy-town-aintree-liverpool) runs dedicated toddler sessions on term-time weekday mornings, and [Flip Out Aintree](/soft-play/liverpool/flip-out-aintree-liverpool) runs Toddler Takeover sessions for ages 5 and under on Wednesdays and Fridays.",
      },
      {
        question: 'Can I book a birthday party at soft play in Liverpool?',
        answer:
          "Yes. [Imagine That!](/soft-play/liverpool/imagine-that-liverpool) charges £495 for up to 20 children. [Jungle Fun](/soft-play/liverpool/jungle-fun-children-s-activity-centre-liverpool) runs parties from £16 per person, [Frankie + Lola's](/soft-play/liverpool/frankie-lola-s) from £13.95 per person, and [Volair Adventure Cove](/soft-play/liverpool/volair-adventure-cove-soft-play-liverpool) lists soft play parties at £170 for non-exclusive use. For older children, [Flip Out Liverpool](/soft-play/liverpool/flip-out) runs parties from £19 per person and [Ninja Warrior UK Adventure Park](/soft-play/liverpool/ninja-warrior-uk-adventure-park) from £22 per guest. [Otterspool adventure Liverpool](/soft-play/liverpool/otterspool-adventure) runs all-in parties at £24.50 per child.",
      },
      {
        question: 'Is there SEN-friendly soft play in Liverpool?',
        answer:
          "[Slimeville](/soft-play/liverpool/slimeville-kids-playground-liverpool) runs SEN sessions on Wednesdays at 12pm and Thursdays at 4pm. [Flip Out Liverpool](/soft-play/liverpool/flip-out) runs a SEND session on Sundays from 10am, from £10 with parents and carers free, and [Flip Out Aintree](/soft-play/liverpool/flip-out-aintree-liverpool) runs ASD sessions on Tuesdays at 5.30pm and Sundays at 10am at £14 per person. [Spaceworld](/soft-play/liverpool/spaceworld-soft-play-liverpool) runs SEN sessions at £7 for over-1s, with booking essential. Parent reviews also mention an autism-friendly hour at [Amaisleys](/soft-play/liverpool/amaisleys-liverpool) — check with the venue.",
      },
      {
        question: 'Is there a trampoline park in Liverpool?',
        answer:
          "Yes. [Flip Out Aintree](/soft-play/liverpool/flip-out-aintree-liverpool) is the trampoline park, with trampolines, an airbag, drop slides and a toddler soft play area — £15 per person for 90 minutes Tuesday to Thursday and £20 Friday to Sunday. [Ninja Warrior UK Adventure Park](/soft-play/liverpool/ninja-warrior-uk-adventure-park) at Speke and [Sector 8](/soft-play/liverpool/sector-8-inflatable-theme-park) in Norris Green also suit older children. Note that [Flip Out Liverpool](/soft-play/liverpool/flip-out) in the city centre has no trampolines despite the name — it is a ninja playground, ball pit, laser quest and roller rink.",
      },
      {
        question: 'What soft play in Liverpool is open latest?',
        answer:
          "Monkey Town Liverpool stays open until 8pm on Fridays, Saturdays and Sundays — though its Brunswick Business Park centre was advertised as opening in late October 2026, so check it is open before you go. Among the established venues, [Ninja Warrior UK Adventure Park](/soft-play/liverpool/ninja-warrior-uk-adventure-park) at Speke is open until 7pm Monday to Saturday and 6pm on Sundays. [Bubbles' World of Play](/soft-play/liverpool/bubbles-world-of-play-liverpool) at New Brighton is open until 6pm Tuesday to Sunday in term time, and [Jungle Fun](/soft-play/liverpool/jungle-fun-children-s-activity-centre-liverpool) in Belle Vale is open until 5.45pm, 7 days a week.",
      },
      {
        question: 'Is there soft play near Liverpool city centre?',
        answer:
          "Yes. [Slimeville](/soft-play/liverpool/slimeville-kids-playground-liverpool) is on Duke Street in the city centre, for ages 3 to 12, and [Flip Out Liverpool](/soft-play/liverpool/flip-out) is in Clayton Square. Monkey Town Liverpool is at Atlantic Way on Brunswick Business Park, a short drive from the centre — check it is open before you go, as it was advertised as opening in late October 2026. Slimeville is closed on Mondays and you book online, so check times before setting off.",
      },
    ],
  },

  hastings: {
    // Hastings verified guide, written 7 December 2026 from each venue's own website.
    // Prices verified from own sites 7 Dec 2026: Clambers, Let's Go Play. My Tiny Town
    // publishes no per-session price (only passes: monthly £26 for 8 sessions).
    // Sensory Soft Play is a SEND charity, not a public soft play centre — listed as
    // SEND provision only. St Leonards Family Hub is NOT a soft play centre (free Stay
    // and Play groups only). Summerfields has no permanent soft play room — Tumbletime
    // Tuesdays and holiday Giggle & Tumble only. Jumbos Soft Play at Bexhill Leisure
    // Centre is CLOSED for refurbishment (own-site banner, live 7 Dec 2026) and publishes
    // no entry price.
    // Wrong-town filings named in their real towns: Amazon Adventure (Tunbridge Wells,
    // TN3), Tenpin Eastbourne and Treasure Island (Eastbourne, BN22), Knockhatch and
    // MissionFIIT (Hailsham, BN27), Sharnfold Farm (Stone Cross, Pevensey, BN24), Urban
    // Jump (Heathfield, TN21 — now rebranded "Go Wild!" [VERIFY]), Crowhurst Park
    // (Battle, TN33 — guests-only holiday park, not a public venue), Glow Baby and
    // Bexhill Leisure Centre (Bexhill, TN39), Daisy's Café (Rye, TN31 — owner announced
    // sale 15 Sep 2026 [VERIFY still trading]).
    // Missing from the data: PLAY. (play café, under-4s, St Andrews Mews, Hastings TN34)
    // — third-party prices £4 per child [VERIFY]. Blog post best-soft-play-in-hastings
    // removed; 301 added to /soft-play/hastings.
    // [VERIFY] Clambers closing time (own site says from 10am only; third parties say
    // 10am–5pm) and Premier Party price conflict (£11.95/£12.95 vs £12.95/£13.95 on
    // different own-site pages). Let's Go Play "Walker"/"Crawler" definitions not stated.
    // My Tiny Town hours (Tue closed) are from Google, not its own site; per-session
    // price unknown. Sensory Soft Play address conflict (Clements Hall TN34 3JE vs 7–9
    // Langham Road TN34 2JE). Summerfields Tumbletime £4 vs £3 per family in the same
    // council listing. Glow Baby Open Play £11 vs £5–£7 single sessions are different
    // products — do not merge. Daisy's postcode TN31 7NA vs 7AN. Crowhurst postcode
    // TN33 0SL vs 0SJ in the data.
    verifiedOn: '7 December 2026',
    contentUpdated: '2026-12-07',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'eastbourne', label: 'Eastbourne' },
      { slug: 'brighton', label: 'Brighton' },
    ],
    sections: [
      { heading: 'Soft play in Hastings: where it is', paragraphs: [
        "Hastings itself has two dedicated soft play centres. [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) is at White Rock Gardens (TN34 1LD), a short walk from the seafront, and [Let's Go Play](/soft-play/hastings/lets-go-play) is at 2 Haywood Way, off The Ridge (TN35 4PL). [My tiny town](/soft-play/hastings/my-tiny-town) is a role-play play café at 31 Kings Road in St Leonards-on-Sea (TN37 6DU), and [Summerfields Leisure Centre](/soft-play/hastings/summerfields-leisure-centre-hastings) on Bohemia Road (TN34 1ET) runs soft play sessions rather than a permanent soft play room. There is also PLAY., a play café for under-4s on St Andrews Mews in the town centre, which is not listed on this page yet — third-party listings put its sessions at £4 per child, but check with the venue.",
        "Two listings on this page are not soft play centres at all. [Sensory Soft Play](/soft-play/hastings/sensory-soft-play-hastings) is a SEND charity running Saturday respite sessions, a Monday drop-in and sensory room hire for SEND families — see the SEN section below. [St Leonards Family Hub](/soft-play/hastings/st-leonards-family-hub) on Clyde Road (TN38 0QE) is a council family hub whose only play provision is free term-time Stay and Play groups for ages 0 to 5 on Thursday mornings.",
        "Most of the other venues filed under Hastings are in nearby towns. In Bexhill-on-Sea are [Glow Baby Play Centre](/soft-play/hastings/glow-baby-play-centre) and [Bexhill Leisure Centre](/soft-play/hastings/bexhill-leisure-centre-hastings), whose Jumbos soft play is currently closed for refurbishment. [Daisy's Café & Soft Play](/soft-play/hastings/daisys-caf-and-soft-play) is in Rye. Further out are [Amazon Adventure Soft Play (previously MinorMania)](/soft-play/hastings/amazon-adventure-soft-play-previously-minormania) in Tunbridge Wells, [Tenpin Eastbourne](/soft-play/hastings/tenpin-eastbourne) and [Treasure Island Adventure Park](/soft-play/hastings/treasure-island-adventure-park-hastings) in Eastbourne, [Knockhatch Adventure Park](/soft-play/hastings/knockhatch-adventure-park-hastings) and [MissionFIIT Activity Hub](/soft-play/hastings/kidzone-at-missionfiit-hailsham) in Hailsham, [Sharnfold Farm](/soft-play/hastings/sharnfold-farm-hastings) at Stone Cross near Pevensey, [Urban Jump Trampoline Park](/soft-play/hastings/urban-jump-trampoline-park) in Heathfield and [Crowhurst Park](/soft-play/hastings/crowhurst-park-holidays-lodges-leisure-hastings) near Battle, which is a holiday park for guests rather than a public soft play centre. For the wider choice see [soft play in Eastbourne](/soft-play/eastbourne) and [soft play in Brighton](/soft-play/brighton).",
      ] },
      { heading: 'Prices: what soft play costs in Hastings', paragraphs: [
        "The cheapest soft play in Hastings is [Let's Go Play](/soft-play/hastings/lets-go-play) on a weekday: £5 for a Walker and £3 for a Crawler, with adults free — a weekday meal deal is £7.50 for a Walker and £5.50 for a Crawler. At weekends it is £8 for a Walker and £5 for a Crawler, again with adults free, and an online booking fee applies. Prices below are as published on each venue's own website on 7 December 2026; check before you travel.",
        "[Clambers Playcentre](/soft-play/hastings/clambers-playcentre) charges £8.50 for ages 18 months to 12 years, £5.50 for up to 17 months, free for up to 6 months and £2 per adult; members pay £6.50 and £4.50. Membership is £25 a year for one child or £45 for two. It is open 7 days a week from 10am and closed on Christmas Day, Boxing Day and New Year's Day — its own site does not state a closing time, though third-party listings say 10am to 5pm. There is no session-length limit on general play, and you can turn up and play.",
        "[Let's Go Play](/soft-play/hastings/lets-go-play) runs timed sessions only: in term time, weekdays 9.15–11.45am, 12–2.30pm and 3.45–6pm, and weekends 10am–12pm, 12.15–2.15pm and 2.30–4.30pm. Online booking is recommended, as spaces book up quickly. [My tiny town](/soft-play/hastings/my-tiny-town) runs 90-minute sessions, three a day, bookable through Bookwhen, with walk-ins welcome on weekdays — but it publishes no per-session entry price. Its passes are £26 a month for 8 sessions for one child, £45 for two children, and £250 a year for unlimited play for one named child. [Summerfields Leisure Centre](/soft-play/hastings/summerfields-leisure-centre-hastings) runs Tumbletime soft play on Tuesday mornings, 10–11.30am, for preschoolers, with booking essential — the council listing gives both £3 and £4 per family, so check the price when you book. Its holiday Giggle & Tumble sessions are £4.50, from a third-party listing of the October half-term programme.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Let's Go Play](/soft-play/hastings/lets-go-play) is the best set up for the youngest children: it has an under-5s-only beach and baby area, and its Crawler price (£3 on weekdays, £5 at weekends) covers the smallest visitors. [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) has an under-5s area alongside its main frame, and charges £5.50 for up to 17 month olds and nothing for up to 6 month olds. [My tiny town](/soft-play/hastings/my-tiny-town) is built entirely around younger children — a role-play play café for ages 0 to 8, in 90-minute sessions.",
        "For babies and toddlers in the wider area, [Glow Baby Play Centre](/soft-play/hastings/glow-baby-play-centre) in Bexhill-on-Sea is for ages 0 to 6, with a sensory barn, a soft play zone, a role-play zone and a baby zone, and babies aged 3 months and under go free with a paying sibling. [Summerfields Leisure Centre](/soft-play/hastings/summerfields-leisure-centre-hastings) runs Tumbletime for preschoolers on Tuesday mornings, 10–11.30am, and its holiday Giggle & Tumble has a Little Giggles zone for 0 to 2s. [St Leonards Family Hub](/soft-play/hastings/st-leonards-family-hub) runs a free Stay and Play group for ages 0 to 5 on Thursday mornings, 10–11.30am, in term time.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Clambers Playcentre](/soft-play/hastings/clambers-playcentre) runs several party types, all booked online: a Toddler Party from £9.95 per toddler in term time, Monday to Friday, for ages 0 to 4; a Premier Party from £11.95 per child on weekdays and £12.95 at weekends; a Self-Catering party from £9.50 on weekdays and £10.50 at weekends; and a Deluxe Themed party from £16.50 per child. Its own site gives different Premier Party prices on different pages, so confirm the price when you book. It also runs a Battlezone party for 9 to 16 year olds from £20 per person.",
        "[Let's Go Play](/soft-play/hastings/lets-go-play) runs weekday parties from £5.50 per child, or £8 with hot or cold food, and weekend parties from £8.50 per child, with an exclusive party at £280 flat for up to 35 children and a minimum of 5 children. [My tiny town](/soft-play/hastings/my-tiny-town) offers exclusive venue hire with a dedicated host, but publishes no price. [Summerfields Leisure Centre](/soft-play/hastings/summerfields-leisure-centre-hastings) runs a First Birthday Party at £75 for an exclusive private soft play room on Saturday mornings, 10–11.30am, and Dryside inflatable and soft play parties from £155. [Bexhill Leisure Centre](/soft-play/hastings/bexhill-leisure-centre-hastings) lists Jumbos weekend parties at £124.99, but Jumbos is currently closed for refurbishment, so check before you book anything there.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "The dedicated SEN provision in Hastings is [Sensory Soft Play](/soft-play/hastings/sensory-soft-play-hastings), a charity supporting parent carers of children and young people with SEND. It runs Saturday respite sessions, a Monday drop-in and an after-school club, plus sensory room hire at £12 an hour for up to 4 adults and 4 children. Sessions are for SEND families and need approval and forms completed first — it is not a general-admission soft play centre, and it publishes no general entry price. Its address is given as both Clements Hall on Priory Road and 7–9 Langham Road, so check which site your session is at before you go.",
        "[Clambers Playcentre](/soft-play/hastings/clambers-playcentre) offers members' prices to i-go cardholders, but runs no dedicated SEN session on its own site, and its listing notes the centre can be loud with characters in costume. [St Leonards Family Hub](/soft-play/hastings/st-leonards-family-hub) runs Bright Stars, a SEN playgroup for ages 0 to 5, on Thursday afternoons, 12.30–2pm, in term time — though one council page lists it at this hub and another at East Hastings Family Hub, so check the location. As everywhere, term-time weekday mornings are generally the quietest time to visit.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Hastings itself has no trampoline park. The nearest is [Urban Jump Trampoline Park](/soft-play/hastings/urban-jump-trampoline-park) in Heathfield, a trampoline park with soft play for under-5s — it has recently rebranded as Go Wild!, so check the name before you set off. [Knockhatch Adventure Park](/soft-play/hastings/knockhatch-adventure-park-hastings) in Hailsham and [Amazon Adventure Soft Play (previously MinorMania)](/soft-play/hastings/amazon-adventure-soft-play-previously-minormania) in Tunbridge Wells are the bigger days out in the area, and [Tenpin Eastbourne](/soft-play/hastings/tenpin-eastbourne) and [Treasure Island Adventure Park](/soft-play/hastings/treasure-island-adventure-park-hastings) are in Eastbourne.",
        "For older children in Hastings itself, [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) takes children up to 12, with an outdoor area with a paddling pool, sand pit and pirate ship in the season, and runs a Battlezone party for 9 to 16 year olds. [Let's Go Play](/soft-play/hastings/lets-go-play) takes children up to 12 years and under 4 feet 10 inches tall. [Crowhurst Park](/soft-play/hastings/crowhurst-park-holidays-lodges-leisure-hastings) near Battle has a small soft play area, but it is a holiday park for guests, not a public venue.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Hastings?',
        answer:
          "The cheapest is [Let's Go Play](/soft-play/hastings/lets-go-play) on a weekday: £5 for a Walker and £3 for a Crawler, with adults free. [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) is £8.50 for ages 18 months to 12 (£6.50 for members), with under-6-month-olds free and adults £2. [Summerfields Leisure Centre](/soft-play/hastings/summerfields-leisure-centre-hastings) runs Tuesday Tumbletime for preschoolers at £3 to £4 per family — the council listing gives both figures, so check when you book. [My tiny town](/soft-play/hastings/my-tiny-town) publishes no per-session price.",
      },
      {
        question: 'Where is the best soft play for toddlers in Hastings?',
        answer:
          "[Let's Go Play](/soft-play/hastings/lets-go-play) has an under-5s-only beach and baby area, with Crawler sessions at £3 on weekdays. [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) has an under-5s area and charges £5.50 for up to 17 month olds, free for up to 6 month olds. [My tiny town](/soft-play/hastings/my-tiny-town) in St Leonards-on-Sea is a role-play play café for ages 0 to 8, in 90-minute sessions. [St Leonards Family Hub](/soft-play/hastings/st-leonards-family-hub) runs a free Stay and Play group for ages 0 to 5 on Thursday mornings.",
      },
      {
        question: 'Can I book a birthday party at soft play in Hastings?',
        answer:
          "Yes. [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) runs parties from £9.50 per child for a self-catering party and £9.95 per toddler for a term-time toddler party, with Premier parties from £11.95 on weekdays. [Let's Go Play](/soft-play/hastings/lets-go-play) runs weekday parties from £5.50 per child and weekend parties from £8.50, with exclusive hire at £280. [Summerfields Leisure Centre](/soft-play/hastings/summerfields-leisure-centre-hastings) runs a First Birthday Party at £75 for an exclusive soft play room. [My tiny town](/soft-play/hastings/my-tiny-town) offers exclusive venue hire — ask them for a price.",
      },
      {
        question: 'Is there SEN-friendly soft play in Hastings?',
        answer:
          "Yes — [Sensory Soft Play](/soft-play/hastings/sensory-soft-play-hastings) is a charity running Saturday respite sessions, a Monday drop-in and sensory room hire at £12 an hour for SEND families; sessions need approval first, as it is not a general-admission centre. [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) offers members' prices to i-go cardholders but runs no dedicated SEN session. [St Leonards Family Hub](/soft-play/hastings/st-leonards-family-hub) runs Bright Stars, a SEN playgroup for ages 0 to 5, on Thursday afternoons in term time — check the location, as council pages disagree on which hub hosts it.",
      },
      {
        question: 'Is there a trampoline park in Hastings?',
        answer:
          "No — Hastings itself has no trampoline park. The nearest is [Urban Jump Trampoline Park](/soft-play/hastings/urban-jump-trampoline-park) in Heathfield, a trampoline park with soft play for under-5s, which has recently rebranded as Go Wild!. [Knockhatch Adventure Park](/soft-play/hastings/knockhatch-adventure-park-hastings) in Hailsham is another bigger day out nearby. In Hastings itself, [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) takes children up to 12 and runs a Battlezone party for 9 to 16 year olds.",
      },
      {
        question: 'What soft play in Hastings is open latest?',
        answer:
          "The latest confirmed closing time is at [Let's Go Play](/soft-play/hastings/lets-go-play), whose last term-time weekday session ends at 6pm; weekend sessions end at 4.30pm. [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) opens at 10am 7 days a week but does not state a closing time on its own website — third-party listings say 10am to 5pm. [My tiny town](/soft-play/hastings/my-tiny-town) closes at 2.30pm, and [Summerfields Leisure Centre](/soft-play/hastings/summerfields-leisure-centre-hastings) runs its Tumbletime soft play on Tuesday mornings only, 10–11.30am.",
      },
      {
        question: 'Is there soft play near Hastings town centre?',
        answer:
          "Yes. [Clambers Playcentre](/soft-play/hastings/clambers-playcentre) is at White Rock Gardens, a short walk from the seafront and the town centre, and [Summerfields Leisure Centre](/soft-play/hastings/summerfields-leisure-centre-hastings) is on Bohemia Road, close to the town centre. PLAY., a play café for under-4s on St Andrews Mews, is in the town centre but is not listed on this page yet. [Let's Go Play](/soft-play/hastings/lets-go-play) is further out, off The Ridge, and [My tiny town](/soft-play/hastings/my-tiny-town) is in St Leonards-on-Sea.",
      },
    ],
  },

  york: {
    // York verified guide, written 7 December 2026 from each venue's own website.
    // Prices verified from own sites 7 Dec 2026: Oxygen, Agility, Flip Out York,
    // The Web Adventure Park, Tenpin York, Energise Leisure Centre, Burnholme (price
    // conflict — see below). York Leisure Centre publishes no soft play price (third
    // party says from £5.20 [VERIFY]). Laughing Llama is a café with a play area, not
    // a dedicated soft play centre, and publishes no prices. Flying Legends (Wacky
    // Warehouse) is named as the most-reviewed venue without prices — not verified
    // this pass.
    // Soft4Tots is NOT a York venue: it is a Leeds-based soft play hire business
    // (Rawdon, Leeds) with no York venue and no drop-in sessions. [VERIFY] remove its
    // row from the York listing. Energise Leisure Centre, The Web Adventure Park and
    // Tenpin York are all in the generated data already and are linked below.
    // Wrong-town filings named in their real towns: Lollipop Lane (Selby, YO8),
    // Mini Monsterz (Whitby, YO21), Temple Fun (Northallerton, DL7), Twiggy's Play
    // (Thirsk, YO7), GO Bounce (Boroughbridge, YO51). Blog post best-soft-play-in-york
    // removed; 301 added to /soft-play/york.
    // [VERIFY] Burnholme Toddlers World £3.50 (soft-play page) vs £3.75 (prices page),
    // both on Better's own site. York Leisure Centre age range "6 months to 8 years"
    // vs "6 months to 10 years" on the same Better page. Oxygen Open Play prices differ
    // between its own pages (£14.95/60 min on the main page vs £14.00 on the climbing
    // page). Flip Out York hours are not on its own readable pages (third-party
    // consensus used). Energise age wording "5 and under" vs "0–4 years". Web Adventure
    // Park weekend prices £17.95/£12.95 on its prices page vs £18.50/£13.50 on its
    // booking site. Laughing Llama hours and phone conflict (own site 01904 863431 vs
    // 01904 863461 elsewhere). GO Bounce Boroughbridge has no own website and no prices
    // or hours anywhere — [VERIFY] it is a genuine drop-in centre at all.
    verifiedOn: '7 December 2026',
    contentUpdated: '2026-12-07',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'leeds', label: 'Leeds' },
      { slug: 'beverley', label: 'Beverley' },
    ],
    sections: [
      { heading: 'Soft play in York: where it is', paragraphs: [
        "York's soft play is spread around the edge of the city rather than in the centre. At Clifton Moor are [Oxygen York](/soft-play/york/oxygen), a trampoline park with a soft play area for ages 1 to 5, and [Tenpin York](/soft-play/york/tenpin), whose soft play area opened in August 2026. [Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) is on Rose Avenue, and [Agility](/soft-play/york/agility-york) is a ninja obstacle park with soft play for under-5s at Nether Poppleton. [The Web Adventure Park](/soft-play/york/the-web-adventure-park-york) is on Wigginton Road, just off the A1237, with a large indoor soft play plus an outdoor adventure park.",
        "In Acomb are [Energise Leisure Centre](/soft-play/york/energise-leisure-centre-york) on Cornlands Road, whose two-storey soft play area opened in February 2026, and [Laughing Llama](/soft-play/york/laughing-llama-york), a café with a play area for 5s and under rather than a dedicated soft play centre. East of the city are [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) on Mossdale Avenue, which runs Toddlers World soft play sessions, and [York Leisure Centre](/soft-play/york/york-leisure-centre-york) at Monks Cross, which runs Toddlers World and Jungle Run drop-in sessions. [Flying Legends](/soft-play/york/flying-legends-york) is the most-reviewed venue on this page, with 1,408 Google reviews.",
        "Several venues filed under York are in other towns. [Lollipop Lane](/soft-play/york/lollipop-lane) is in Selby, [Mini Monsterz](/soft-play/york/mini-monsterz-york) is in Whitby, [Temple fun](/soft-play/york/temple-fun-york) is in Northallerton, [Twiggy's Play](/soft-play/york/twiggy-s-play-york) is in Thirsk and [GO Bounce](/soft-play/york/go-bounce-york) is in Boroughbridge. Soft4Tots, also listed under York, is not a York venue at all — it is a soft play hire business based in Rawdon, Leeds, with no drop-in sessions. For the wider choice see [soft play in Leeds](/soft-play/leeds) and [soft play in Beverley](/soft-play/beverley).",
      ] },
      { heading: 'Prices: what soft play costs in York', paragraphs: [
        "The cheapest soft play in York is [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york), where Toddlers World is £3.50 per child — though Better's own prices page says £3.75, so check before you go. [Tenpin York](/soft-play/york/tenpin) is £3.50 off-peak for toddlers aged 1 to 2 and £4.50 for juniors aged 3 to 12, rising to £5.75 and £7.50 at peak, with babies aged 0 to 12 months free, in 2-hour sessions. [Energise Leisure Centre](/soft-play/york/energise-leisure-centre-york) is £4.50 per child for 60-minute sessions, with adults included and additional adults £1. Prices below are as published on each venue's own website on 7 December 2026, except where noted; check before you travel.",
        "[Oxygen York](/soft-play/york/oxygen) charges £3 per toddler for its soft play area (ages 1 to 5, 60 minutes), with parents free to supervise. Its Toddler Play sessions for ages 0 to 5 are £12.45 for a parent and toddler in term-time weekday mornings, and £12.95 at weekends and in school holidays. Open Play for ages 4 and over is £14.95 for 60 minutes and £21.95 for 120 minutes, and a family ticket for ages 1 to 12 on Saturday and Sunday mornings is £12.95 for a parent and toddler. Book online for the lowest price — there is a £1.50 booking fee and walk-in prices are slightly higher. [Agility](/soft-play/york/agility-york) charges £7.95 for Preschool Play on term-time weekday mornings for under-5s, £13.95 per child and £9.95 per adult for Family Ninja on Saturday and Sunday mornings, and ninja sessions for ages 4 and over from £9.95. Grip socks are compulsory at £2.95 a pair.",
        "[Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) charges £14.95 for 1 hour (£9.95 for under-5s and supervising adults) and £19.95 for 2 hours (£14.95 for under-5s and adults), with a family pass for four at £48 for 1 hour and £68 for 2 hours. Its Toddler Time for ages 1 to 5 on term-time weekdays is £8 per toddler and £3 per adult. Jump socks are compulsory at £3. [The Web Adventure Park](/soft-play/york/the-web-adventure-park-york) charges £9.25 per child aged 1 to 15, £4 per adult and £3.50 for under-1s on term-time weekdays, and £17.95 per child and £12.95 per adult at weekends; booking online saves £1 per ticket. [York Leisure Centre](/soft-play/york/york-leisure-centre-york) publishes no soft play price — third-party listings say from £5.20 — and [Laughing Llama](/soft-play/york/laughing-llama-york) publishes no prices at all; its play area appears free with a café visit.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Energise Leisure Centre](/soft-play/york/energise-leisure-centre-york) is built for the youngest children: a two-storey soft play area with a sensory room, for ages 0 to 4 (its own site also says 5 and under), at £4.50 per child for 60 minutes. [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) runs Toddlers World for ages 6 months to 5 years, in 1-hour sessions on Tuesday and Thursday mornings in term time. [York Leisure Centre](/soft-play/york/york-leisure-centre-york) runs Toddlers World and the inflatable Jungle Run, and a Pop Up Play soft play baby club for pre-walkers every Friday, 12.30–2pm.",
        "[Oxygen York](/soft-play/york/oxygen) has a dedicated soft play area for ages 1 to 5 at £3 for 60 minutes, and Toddler Play sessions for ages 0 to 5 with structured games. [Agility](/soft-play/york/agility-york) has Agility Mini soft play for up to age 3 and a Baby Play Area for under-2s, with Preschool Play for under-5s on term-time weekday mornings. [Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) runs Toddler Time for ages 1 to 5 on term-time weekdays. [The Web Adventure Park](/soft-play/york/the-web-adventure-park-york) has an under-5s area and a sensory area inside its indoor play, and [Laughing Llama](/soft-play/york/laughing-llama-york) in Acomb is a café with a first-floor play area mainly for 5s and under.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Oxygen York](/soft-play/york/oxygen) runs hosted parties from £22.95 per child for its Classic package, £24.95 for Jump-Up and £29.95 for BIG-TIME, with a minimum of 10 guests, 60 minutes of play and 45 minutes in a VIP party area with a host, food, squash and socks. [Agility](/soft-play/york/agility-york) runs Ninja Warrior parties at £17.95 off-peak and £19.95 at peak per child, Laser parties at £19.95 and £22.95, and Toddler parties at £13.95, with a minimum of 10 guests for 1 hour 45 minutes including a coached course and party room with food.",
        "[Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) runs Jump parties at £21 per person at weekends and Toddler parties at £18 per person, for 60 minutes of bounce plus socks and 30 minutes in a private party room. [The Web Adventure Park](/soft-play/york/the-web-adventure-park-york) runs parties from £11.50 on term-time weekdays and £17.95 to £28.95 at weekends and in holidays. [Tenpin York](/soft-play/york/tenpin) runs soft play parties at £12.50 per child for ages 4 to 12, for 60 minutes of soft play. [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) runs an exclusive Toddlers World party at £156 for up to 15 children aged 5 and under, and a bouncy castle party at £135 for up to 12 — bring your own food and cake, as neither includes food or a host. [York Leisure Centre](/soft-play/york/york-leisure-centre-york) runs a Jungle Soft Play package at £122.77 for an exclusive hour in the sports hall plus 30 minutes in a party room, on Fridays 4–6pm only.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "Two York venues run bookable quiet sessions. [Oxygen York](/soft-play/york/oxygen) runs Peaceful Play on Wednesdays and Sundays, 5–7pm, for 120 minutes at £8.95 including entry for a carer — music down, strobe lighting off, reduced numbers. [Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) runs a Friendly Session on Thursdays, 6–7pm, at £10, with one carer free.",
        "None of the dedicated soft play centres in York is currently marked as SEN-friendly on this site beyond those sessions, and [Agility](/soft-play/york/agility-york) publishes no SEN or quiet session on its site. [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) offers SEN parties on request. As everywhere, term-time weekday mornings are generally the quietest time to visit, and several venues run quieter provision without advertising it, so ask before you go.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "York has no dedicated soft play centre for older children — its big venues are trampoline and ninja parks with soft play for the youngest. [Oxygen York](/soft-play/york/oxygen) is a trampoline park with a climb zone as well as its soft play area for ages 1 to 5, and [Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) is a trampoline and adventure park with a toddler soft play area, a ninja zone, a foam pit and inflatables. [Agility](/soft-play/york/agility-york) is a ninja warrior obstacle park with 30-plus obstacles and a 120-metre course, plus soft play for under-5s.",
        "For older children who want climbing rather than bouncing, Clip N' Climb in York has a café and party facilities, and is listed on this page. [The Web Adventure Park](/soft-play/york/the-web-adventure-park-york) suits older children best of the soft play venues, with giant slides, climbing frames, ball cannons and an outdoor adventure park alongside its indoor play. The dedicated soft play centres all top out young: [Energise Leisure Centre](/soft-play/york/energise-leisure-centre-york) is for ages 0 to 4, [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) is for ages 6 months to 5 years, and [Laughing Llama](/soft-play/york/laughing-llama-york) is mainly for 5s and under.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in York?',
        answer:
          "The cheapest is [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york), where Toddlers World is £3.50 per child — though Better's own prices page says £3.75, so check before you go. [Tenpin York](/soft-play/york/tenpin) is £3.50 off-peak for toddlers aged 1 to 2, with babies under 12 months free, and [Energise Leisure Centre](/soft-play/york/energise-leisure-centre-york) is £4.50 per child for a 60-minute session. [Oxygen York](/soft-play/york/oxygen) charges £3 per toddler for its soft play area for ages 1 to 5, with parents free to supervise.",
      },
      {
        question: 'Where is the best soft play for toddlers in York?',
        answer:
          "[Energise Leisure Centre](/soft-play/york/energise-leisure-centre-york) is built for ages 0 to 4, with a two-storey soft play area and a sensory room, at £4.50 per child. [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) runs Toddlers World for ages 6 months to 5 years, and [York Leisure Centre](/soft-play/york/york-leisure-centre-york) runs Toddlers World and the Jungle Run, plus a Friday baby club for pre-walkers. [Oxygen York](/soft-play/york/oxygen) has a soft play area for ages 1 to 5 at £3, and [Agility](/soft-play/york/agility-york) has Agility Mini soft play for up to age 3 and a Baby Play Area for under-2s.",
      },
      {
        question: 'Can I book a birthday party at soft play in York?',
        answer:
          "Yes. [The Web Adventure Park](/soft-play/york/the-web-adventure-park-york) runs parties from £11.50 on term-time weekdays, and [Tenpin York](/soft-play/york/tenpin) runs soft play parties at £12.50 per child. [Agility](/soft-play/york/agility-york) runs Toddler parties at £13.95 per child and Ninja Warrior parties from £17.95, [Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) runs Toddler parties at £18 per person, and [Oxygen York](/soft-play/york/oxygen) runs hosted parties from £22.95 per child. [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) runs an exclusive Toddlers World party at £156 for up to 15 children.",
      },
      {
        question: 'Is there SEN-friendly soft play in York?',
        answer:
          "[Oxygen York](/soft-play/york/oxygen) runs Peaceful Play on Wednesdays and Sundays, 5–7pm, at £8.95 including entry for a carer, with the music down, strobe lighting off and reduced numbers. [Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) runs a Friendly Session on Thursdays, 6–7pm, at £10 with one carer free. [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) offers SEN parties on request. None of the dedicated soft play centres is marked as SEN-friendly on this site beyond those sessions.",
      },
      {
        question: 'Is there a trampoline park in York?',
        answer:
          "Yes, two. [Oxygen York](/soft-play/york/oxygen) at Clifton Moor is a trampoline park with a climb zone and a soft play area for ages 1 to 5 — Open Play is £14.95 for 60 minutes. [Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) on Rose Avenue is a trampoline and adventure park with a toddler soft play area, a ninja zone, a foam pit and inflatables — £14.95 for 1 hour. [Agility](/soft-play/york/agility-york) at Nether Poppleton is a ninja obstacle park rather than a trampoline park, with soft play for under-5s.",
      },
      {
        question: 'What soft play in York is open latest?',
        answer:
          "[Oxygen York](/soft-play/york/oxygen) and [Agility](/soft-play/york/agility-york) stay open latest, both until 7pm — Oxygen Monday to Friday 9.30am–1.30pm and 3.30–7pm in term time and 9am–7pm at weekends and in holidays, Agility Monday to Friday 9am–7pm, Saturday 9.45am–7pm and Sunday 9.45am–6pm. [The Web Adventure Park](/soft-play/york/the-web-adventure-park-york) is open until 6.30pm on term-time weekdays and 6pm at weekends. [Flip Out York (Previously Point Zero Trampoline Park York)](/soft-play/york/flip-out-york-previously-point-zero-trampoline-park) does not publish its hours on its own readable pages, so check its booking page before you go.",
      },
      {
        question: 'Is there soft play near York city centre?',
        answer:
          "None of York's dedicated soft play centres is in the city centre itself — they are all on the edge of the city, at Clifton Moor, Monks Cross, Acomb and Nether Poppleton. Closest are [Energise Leisure Centre](/soft-play/york/energise-leisure-centre-york) in Acomb and [Burnholme Sports Centre](/soft-play/york/burnholme-sports-centre-york) off Hull Road, both a short drive or bus ride from the centre. [Laughing Llama](/soft-play/york/laughing-llama-york), a café with a play area for 5s and under, is also in Acomb.",
      },
    ],
  },


  blackpool: {
    // From our listings (Google Places addresses, types and status, checked 17 November 2026).
    kind: 'listings',
    contentUpdated: '2026-11-17',
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'lancaster', label: 'Lancaster' }],
    sections: [
      {
        heading: 'Soft play in Blackpool and the Fylde coast',
        paragraphs: [
          "In Blackpool itself, [Bounce Play Centre](/soft-play/blackpool/bounce-play-centre-blackpool) is on Moor Park Avenue in Bispham and the [Air Balloon Wacky Warehouse](/soft-play/blackpool/air-balloon-wacky-warehouse-blackpool) is on Squires Gate Lane by the airport. Along the Fylde coast, [Funtastic Play](/soft-play/blackpool/funtastic-play-blackpool) and [Harry's Play Centre](/soft-play/blackpool/harry-s-play-centre-blackpool) are in Lytham St Annes, [Tea and Tumbles](/soft-play/blackpool/tea-and-tumbles-blackpool) is in Thornton-Cleveleys, [Thingamajigz](/soft-play/blackpool/thingamajigz-blackpool) is on Poulton Business Park, and [Play and Bee](/soft-play/blackpool/play-and-bee-role-play-centre-blackpool), a role-play centre, is at Hambleton.",
        ],
      },
      {
        heading: 'Trampolines and family attractions',
        paragraphs: [
          "[AirHop Blackpool](/soft-play/blackpool/airhop-adventure-trampoline-park) on Cornford Road is a trampoline and adventure park. The [Blackpool Zoo Playbarn](/soft-play/blackpool/blackpool-zoo-playbarn-blackpool) and [Coral Island](/soft-play/blackpool/coral-island-blackpool) on the Promenade are listed under other family activities, as is Funland, an arcade on the Promenade. Roarsome Roleplay in Lytham St Annes is shown by Google as permanently closed, so we no longer list it.",
        ],
      },
      {
        heading: 'Preston and Southport',
        paragraphs: [
          "Venues further afield are listed separately below the Blackpool list: [Little Beans Play Cafe](/soft-play/blackpool/little-beans-play-cafe-blackpool) and [The Kinder Hub](/soft-play/blackpool/the-kinder-hub-blackpool) in Cottam, both in Preston, and [Kinderworld Play Barn](/soft-play/blackpool/kinderworld-play-barn) in Southport. For Lancaster, see [soft play in Lancaster](/soft-play/lancaster).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Where is soft play in Blackpool?',
        answer:
          "In Blackpool, Bounce Play Centre is in Bispham and the Air Balloon Wacky Warehouse is on Squires Gate Lane. Along the Fylde coast there are Funtastic Play and Harry's Play Centre in Lytham St Annes, Tea and Tumbles in Thornton-Cleveleys, Thingamajigz in Poulton and Play and Bee at Hambleton.",
      },
      {
        question: 'Is there soft play in Lytham St Annes?',
        answer:
          "Yes: Funtastic Play on Snowdon Road and Harry's Play Centre at the YMCA on St Alban's Road. Roarsome Roleplay, which shared Snowdon Road, is shown by Google as permanently closed.",
      },
      {
        question: 'Is there a trampoline park in Blackpool?',
        answer:
          "Yes: AirHop Adventure & Trampoline Park on Cornford Road. Coral Island and the Blackpool Zoo Playbarn are other indoor options for a wet day, listed under family activities.",
      },
      {
        question: 'Is there role-play soft play near Blackpool?',
        answer:
          "Play and Bee Role Play Centre at Hambleton, near Poulton-le-Fylde, is built around role play. Most other Fylde coast venues are traditional soft play frames.",
      },
      {
        question: 'Is there soft play near Preston?',
        answer:
          "Little Beans Play Cafe on Fylde Road and The Kinder Hub at Cottam are both in Preston, and are listed separately on this page under nearby towns.",
      },
    ],
  },

  bristol: {
    // Bristol verified guide, rewritten 7 December 2026 from each venue's own website.
    // Prices verified from own sites 7 Dec 2026: Noah's Ark Play Centre, Out There
    // Indoors, Pickle Street, Boing! Inns Court, SPARC, Play Patch, Boing! Lawrence
    // Weston, Freedog, Wishing Well, Tiny Town, Mill House, Be Weird Be Wild Be
    // Wonderful, The Play Shed, Wild Things, Noah's Ark Zoo Farm (Wraxall, separate
    // business). Jump Bristol publishes no fixed prices (booking flow only) and Chaos
    // publishes no standard prices — both named without prices. Pop Up Play Village is
    // a mobile operator, not a fixed venue: sessions at Christ The King Church,
    // Bradley Stoke (BS32), Saturdays.
    // Noah's Ark Play Centre (Bath Road, Brislington) is a different business from
    // Noah's Ark Zoo Farm (Wraxall, BS48) — the guide keeps them apart. Wild Things
    // says itself "we are not a soft play" and is in Patchway, not Bristol; Jump Bristol
    // is a soft play centre, not a trampoline park, and is also in Patchway.
    // Chaos open status is unclear: Google flags it "temporarily closed", but it is
    // advertising a Polar Express event on 23 Dec 2026. [VERIFY] before relying on it.
    // Wrong-town filings named in their real towns: Ocean Adventurers (Cheddar, BS27),
    // Avon Valley (Keynsham, BS31), Strode Leisure Centre (Clevedon, BS21 — soft play
    // provision unverified, [VERIFY] it belongs in the directory at all), The Play Shed
    // (Yate, BS37), Be Weird Be Wild Be Wonderful (Longwell Green, BS30), Wild Things
    // and Jump Bristol (Patchway, BS34), Pop Up Play Village sessions (Bradley Stoke,
    // BS32). Missing from the data: Jumpin Fun Inflatable Park (Eastville, BS5) and
    // AirHop (Patchway, BS34) — both with own-site prices in the report; Coral Cove
    // (Kingswood) [VERIFY before adding]. No Bristol blog post exists, so none is linked.
    // [VERIFY] Wacky Warehouse Tots Club £4.50 (venue pages) vs £4.00 (Tots Club
    // sub-pages) at both Wishing Well and Mill House; Play Pass £16 vs £14. Wild Things
    // prices are labelled "SUMMER 2026" and party prices conflict (£14.95 vs £11.95
    // per head). SPARC babies free "under 9 months" (own site) vs "under 10 months"
    // (Bookwhen). Play Patch prices changed from the £2.50 flat rate still on this
    // site to tiered prices (£3 adult / £4 child 1–5 / £2 6–12 months); its SEND session
    // (1st Tuesday monthly) is listed as running on its own page but a third-party
    // round-up says it starts January 2027. Be Weird Sunday: homepage says open 7
    // days, contact page says closed. Out There Indoors Saturday times and £155 party
    // price are third-party only. Boing! Lawrence Weston party price £199 is from a
    // Facebook repost. Tiny Town sessions 85 minutes (Bookwhen) vs 1.5 hours (own site).
    // Noah's Ark Zoo Farm prices are dynamic (headline £24.77 adult / £20.75 child vs
    // booking-site ranges). The Play Shed party prices were not found.
    verifiedOn: '7 December 2026',
    contentUpdated: '2026-12-07',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'midsomer-norton', label: 'Midsomer Norton' },
      { slug: 'cardiff', label: 'Cardiff' },
    ],
    sections: [
      { heading: 'Soft play in Bristol: where it is', paragraphs: [
        "South Bristol has the most choice. [Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) is on Bath Road in Brislington — a long-running soft play centre with a four-level frame, and not the same business as Noah's Ark Zoo Farm (see below). [Chaos Inflatable Park](/soft-play/bristol/chaos-inflatable-park-bristol) is also in Brislington, on Flowers Hill, though its open status is unclear — see the prices section. [Out There Indoors](/soft-play/bristol/out-there-indoors-bristol) is a play café for ages 0 to 5 at the Paintworks, [Pickle Street](/soft-play/bristol/pickle-street-bristol) is a role-play village on East Street in Bedminster, [Boing! Inns Court](/soft-play/bristol/boing-inns-court-bristol) is a community soft play café for ages 0 to 5 in Knowle, and [SPARC](/soft-play/bristol/sparc-st-peter-s-activity-resource-centre-bristol) in Bishopsworth runs The Ark soft play with a two-storey frame and a toddler area. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) near Bedminster has trampolines and a three-storey soft play.",
        "In the north are [Play Patch](/soft-play/bristol/play-patch-community-soft-play), a community soft play in Lockleaze run by Lockleaze Neighbourhood Trust, [Boing! Lawrence Weston](/soft-play/bristol/boing-lawrence-weston-bristol), and, near Cribbs Causeway, [Wild Things](/soft-play/bristol/wild-things-play-project-bristol) and [Jump Bristol](/soft-play/bristol/jump) in Patchway. Wild Things is nature-themed indoor play rather than soft play, by its own description, and Jump Bristol is a large soft play centre, not a trampoline park as it was previously described. [Pop Up Play Village](/soft-play/bristol/pop-up-play-village-kid-s-role-play-in-north-of) is a mobile role-play village, not a fixed venue: its sessions run at Christ The King Church in Bradley Stoke on Saturdays.",
        "East Bristol has [Wishing Well Wacky Warehouse](/soft-play/bristol/wishing-well-wacky-warehouse-bristol) at Aspects Leisure Park in Kingswood, [Tiny Town Play Cafe](/soft-play/bristol/tiny-town-play-cafe-bristol) in the Kings Chase centre in Kingswood, [Mill House Wacky Warehouse](/soft-play/bristol/mill-house-wacky-warehouse-bristol) at Emersons Green and [Be Weird Be Wild Be Wonderful](/soft-play/bristol/be-weird-be-wild-be-wonderful-play-hub-bristol), a play café in Longwell Green. Venues further out are listed separately below the Bristol list: [The Play Shed](/soft-play/bristol/the-play-shed-soft-play-and-caf-bristol) in Yate and [Ocean Adventurers](/soft-play/bristol/ocean-adventurers-soft-play) in Cheddar. [Avon Valley Adventure Park](/soft-play/bristol/avon-valley-adventure-park-bristol) near Keynsham is an adventure park and farm, listed under other family activities, and [Strode Leisure Centre](/soft-play/bristol/strode-leisure-centre) is in Clevedon. Noah's Ark Zoo Farm is a separate business in Wraxall, outside Bristol, with soft play included in its zoo ticket — adult £24.77 and child £20.75 online, with under-2s free.",
      ] },
      { heading: 'Prices: what soft play costs in Bristol', paragraphs: [
        "The cheapest soft play in Bristol is [SPARC](/soft-play/bristol/sparc-st-peter-s-activity-resource-centre-bristol) in Bishopsworth: £4.95 per child and 50p per adult, with babies free if they come with a sibling, in sessions of 1 hour 40 minutes. [Play Patch](/soft-play/bristol/play-patch-community-soft-play) in Lockleaze is nearly as cheap: adults £3, children aged 1 to 5 £4, children aged 6 to 12 months £2, 0 to 5 months free, plus a 50p booking fee — note that the £2.50 flat rate still shown on this site is out of date. [Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) in Brislington is £3.90 for 1 year olds, £5.10 for 2 to 4 year olds and £6.25 for ages 5 and over on weekdays, with under-1s £1 (free with a paying sibling) and adults £1.85. Prices below are as published on each venue's own website on 7 December 2026, except where noted; check before you travel.",
        "The two Wacky Warehouses charge the same: [Wishing Well Wacky Warehouse](/soft-play/bristol/wishing-well-wacky-warehouse-bristol) in Kingswood and [Mill House Wacky Warehouse](/soft-play/bristol/mill-house-wacky-warehouse-bristol) at Emersons Green are £6 per child, with a Tots Club at £4.50 for under-5s, 9am to 3pm in term time — though the Tots Club pages say £4.00, so check before you go. Adults and babies under 12 months go free. The two Boing! community cafés charge by the table: [Boing! Inns Court](/soft-play/bristol/boing-inns-court-bristol) in Knowle and [Boing! Lawrence Weston](/soft-play/bristol/boing-lawrence-weston-bristol) are both £6 per table booked online, plus £1 per person on arrival, with under-1s free. Both are for ages 0 to 5 and run in term time only.",
        "[Out There Indoors](/soft-play/bristol/out-there-indoors-bristol) at the Paintworks charges £8.50 for 1 child and 1 adult for a 1.5-hour session, with a lunchtime session at £4.25, additional siblings £4.25 and additional adults £3. [Tiny Town Play Cafe](/soft-play/bristol/tiny-town-play-cafe-bristol) in Kingswood charges £8.95 for a child and 1 adult, with additional children £4.95 and additional adults £3. [Pickle Street](/soft-play/bristol/pickle-street-bristol) in Bedminster charges £12.95 per child and £7.95 per sibling, with adults free and non-walking babies free with a paid ticket, for 90-minute sessions. [Be Weird Be Wild Be Wonderful](/soft-play/bristol/be-weird-be-wild-be-wonderful-play-hub-bristol) in Longwell Green charges £6 per child, £3.50 per sibling and £2.50 per adult, with babies under 4 months free. [The Play Shed](/soft-play/bristol/the-play-shed-soft-play-and-caf-bristol) in Yate charges £4.95 for 6 to 23 month olds, £7.45 for 2 to 4 year olds, £8.45 for ages 5 and over and £1.75 per adult, with under-6-month-olds free. [Pop Up Play Village](/soft-play/bristol/pop-up-play-village-kid-s-role-play-in-north-of) charges £7.50 per session in Bradley Stoke, with siblings £6.",
        "[Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) charges £7.50 for its soft play for ages 2 to 7 and £3.50 for ages 0 to 1, with open bounce sessions at £17 (£16 if booked 12 or more hours ahead) and compulsory Freedog jump socks at £3.50. [Wild Things](/soft-play/bristol/wild-things-play-project-bristol) at Cribbs Causeway charges £3 for 3 to 6 month olds, £5.95 for 7 to 18 month olds, £7.50 for 18 months to 2 years, £9.50 for 3 to 4 year olds, £9.95 for ages 5 and over and £2.50 per adult — though its prices are labelled summer 2026, so check before you go. [Jump Bristol](/soft-play/bristol/jump) in Patchway publishes no fixed prices: prices vary by session and day and are shown only in its booking flow, so check there before you travel. [Chaos Inflatable Park](/soft-play/bristol/chaos-inflatable-park-bristol) publishes no standard session prices at all, and Google currently flags it as temporarily closed, though it is advertising a Christmas event on 23 December 2026 — check directly before you go.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "Bristol is strong on small venues for the youngest children. [Out There Indoors](/soft-play/bristol/out-there-indoors-bristol) at the Paintworks is for ages 0 to 5, in 1.5-hour sessions, with a lunchtime session at half price. [Boing! Inns Court](/soft-play/bristol/boing-inns-court-bristol) and [Boing! Lawrence Weston](/soft-play/bristol/boing-lawrence-weston-bristol) are both for ages 0 to 5, in term time only. [Play Patch](/soft-play/bristol/play-patch-community-soft-play) in Lockleaze is for ages 0 to 5, and [Tiny Town Play Cafe](/soft-play/bristol/tiny-town-play-cafe-bristol) in Kingswood is designed for under-5s, admitting up to age 7, with a Tiny Tots matted baby area. [Pickle Street](/soft-play/bristol/pickle-street-bristol) is a role-play village for walking age to 7, with a sensory space, and [Be Weird Be Wild Be Wonderful](/soft-play/bristol/be-weird-be-wild-be-wonderful-play-hub-bristol) in Longwell Green runs baby play for under-2s and preschool sessions for under-4s.",
        "[Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) has a dedicated toddler and baby area, and charges £1 for under-1s, free with a paying sibling. [SPARC](/soft-play/bristol/sparc-st-peter-s-activity-resource-centre-bristol) has a separate toddler area alongside its two-storey frame. [Jump Bristol](/soft-play/bristol/jump) in Patchway has a separate secure baby and toddler area, with baby and toddler sessions on term-time weekday mornings, 10am to 2.30pm. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) runs Puppy Play for ages 0 to 5 on Thursday and Friday mornings in term time, and its soft play is for ages 0 to 7. [Wild Things](/soft-play/bristol/wild-things-play-project-bristol) has a quiet room and a craft corner alongside its treehouse frame and giant sandpit.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[SPARC](/soft-play/bristol/sparc-st-peter-s-activity-resource-centre-bristol) in Bishopsworth runs parties at £280 for up to 25 children, extendable to 30 at £7.50 per child, for 1.5 hours of exclusive use with a buffet lunch and party bags included. [Boing! Inns Court](/soft-play/bristol/boing-inns-court-bristol) runs weekday parties at £150 and weekend parties at £199, for exclusive use of the soft play, toys, café and toilets. [Play Patch](/soft-play/bristol/play-patch-community-soft-play) in Lockleaze runs parties at £180 on Saturday and Sunday, for exclusive use. [Wishing Well Wacky Warehouse](/soft-play/bristol/wishing-well-wacky-warehouse-bristol) and [Mill House Wacky Warehouse](/soft-play/bristol/mill-house-wacky-warehouse-bristol) both run parties at £12 per child, for 1 hour of soft play and 30 minutes of food, with a dedicated host and party bags.",
        "[Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) runs parties at £13.45 per child, and a weekday term-time party at £8.95 per child from 4–6pm including hot food, squash and ice cream. [Jump Bristol](/soft-play/bristol/jump) runs parties from £12 per child, with the birthday child free. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) runs a Puppy Party at £20 per person and a Mega Dog Party at £23.50 per person, for 1 hour of trampolining and 30 minutes in a party room with pizza and drinks. [Tiny Town Play Cafe](/soft-play/bristol/tiny-town-play-cafe-bristol) runs a Picnic Lunchbox Party at £250 and a No Food Party at £200, both for 1.5 hours of exclusive hire. [Out There Indoors](/soft-play/bristol/out-there-indoors-bristol) lists parties at £155 for 2 hours of full hire, from a third-party listing — check before booking. [Chaos Inflatable Park](/soft-play/bristol/chaos-inflatable-park-bristol) lists a party package with a minimum of 12 participants, but publishes no price.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "[Play Patch](/soft-play/bristol/play-patch-community-soft-play) in Lockleaze runs a SEND session on the first Tuesday of every month, 9–11am, and a childminder session on the first Wednesday — though a third-party round-up says these were due to start in January 2027, so check before you go. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) offers 15% off open bounce for SEND participants, or a carer goes free — call or email to arrange. [Jump Bristol](/soft-play/bristol/jump) runs Peaceful Play sessions for SEN families, but publishes no times or prices on its site. [Chaos Inflatable Park](/soft-play/bristol/chaos-inflatable-park-bristol) lists SEN Chaos sessions of 55 minutes with limited numbers and the music turned down, but its open status is unclear.",
        "None of the dedicated soft play centres in Bristol is currently marked as SEN-friendly on this site beyond those sessions. [Tiny Town Play Cafe](/soft-play/bristol/tiny-town-play-cafe-bristol) was founded by a qualified Early Years TA with a Level 4 SEN qualification, but runs no dedicated SEN session. As everywhere, term-time weekday mornings are generally the quietest time to visit, and several venues run quieter provision without advertising it, so ask before you go.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "[Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) is Bristol's trampoline park with soft play: trampolines, a ninja course and a three-storey soft play, with open bounce from £17 and soft play at £7.50 for ages 2 to 7. [Chaos Inflatable Park](/soft-play/bristol/chaos-inflatable-park-bristol) is a giant indoor inflatable park rather than a soft play frame, but check its open status before you go — Google flags it as temporarily closed. Two trampoline and inflatable parks are not listed on this page yet: Jumpin Fun Inflatable Park in Eastville, with 1-hour bounce at £16 for ages 5 and over and a Toddler Time at £5, and AirHop in Patchway, with open jump from £15.95 off-peak, a Toddler Takeover for ages 1 to 6 and a SEN session at £12.45.",
        "[Jump Bristol](/soft-play/bristol/jump) in Patchway is a large soft play centre for ages 0 to 12, not a trampoline park, with frames, inflatables, indoor football and ball pools. [Wild Things](/soft-play/bristol/wild-things-play-project-bristol) at Cribbs Causeway is nature-themed indoor play for ages 7 and under — it says itself it is not a soft play — with wooden equipment, a treehouse frame, a giant sandpit and a quiet room. The dedicated soft play centres mostly top out young: [Out There Indoors](/soft-play/bristol/out-there-indoors-bristol), the two Boing! cafés and [Play Patch](/soft-play/bristol/play-patch-community-soft-play) are all for ages 0 to 5, [Tiny Town Play Cafe](/soft-play/bristol/tiny-town-play-cafe-bristol) is designed for under-5s, and [Pickle Street](/soft-play/bristol/pickle-street-bristol) is for walking age to 7. [Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) takes the widest age range of the dedicated centres, with its four-level frame.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Bristol?',
        answer:
          "The cheapest is [SPARC](/soft-play/bristol/sparc-st-peter-s-activity-resource-centre-bristol) in Bishopsworth, at £4.95 per child and 50p per adult, with babies free with a sibling. [Play Patch](/soft-play/bristol/play-patch-community-soft-play) in Lockleaze is £4 for children aged 1 to 5 and £3 per adult. [Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) is £3.90 for 1 year olds and £5.10 for 2 to 4 year olds on weekdays, with adults £1.85. The two Wacky Warehouses — [Wishing Well Wacky Warehouse](/soft-play/bristol/wishing-well-wacky-warehouse-bristol) and [Mill House Wacky Warehouse](/soft-play/bristol/mill-house-wacky-warehouse-bristol) — are £6 per child with adults free.",
      },
      {
        question: 'Where is the best soft play for toddlers in Bristol?',
        answer:
          "[Out There Indoors](/soft-play/bristol/out-there-indoors-bristol) at the Paintworks is for ages 0 to 5, at £8.50 for a child and an adult, with a half-price lunchtime session. [Boing! Inns Court](/soft-play/bristol/boing-inns-court-bristol) and [Boing! Lawrence Weston](/soft-play/bristol/boing-lawrence-weston-bristol) are both for ages 0 to 5, at £6 per table plus £1 per person. [Play Patch](/soft-play/bristol/play-patch-community-soft-play) in Lockleaze is for ages 0 to 5, and [Tiny Town Play Cafe](/soft-play/bristol/tiny-town-play-cafe-bristol) in Kingswood is designed for under-5s with a Tiny Tots baby area. [Jump Bristol](/soft-play/bristol/jump) in Patchway has a separate secure baby and toddler area with weekday morning sessions.",
      },
      {
        question: 'Can I book a birthday party at soft play in Bristol?',
        answer:
          "Yes. [Wishing Well Wacky Warehouse](/soft-play/bristol/wishing-well-wacky-warehouse-bristol) and [Mill House Wacky Warehouse](/soft-play/bristol/mill-house-wacky-warehouse-bristol) run parties at £12 per child, and [Jump Bristol](/soft-play/bristol/jump) runs parties from £12 per child. [Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) runs parties at £13.45 per child, or £8.95 per child for a weekday term-time party. [SPARC](/soft-play/bristol/sparc-st-peter-s-activity-resource-centre-bristol) runs parties at £280 for up to 25 children, [Boing! Inns Court](/soft-play/bristol/boing-inns-court-bristol) at £150 on weekdays and £199 at weekends, and [Play Patch](/soft-play/bristol/play-patch-community-soft-play) at £180. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) runs parties from £20 per person.",
      },
      {
        question: 'Is there SEN-friendly soft play in Bristol?',
        answer:
          "[Play Patch](/soft-play/bristol/play-patch-community-soft-play) in Lockleaze runs a SEND session on the first Tuesday of every month, 9–11am — check before you go, as one listing says these start in January 2027. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) offers 15% off open bounce for SEND participants, or a carer goes free. [Jump Bristol](/soft-play/bristol/jump) runs Peaceful Play sessions, and [Chaos Inflatable Park](/soft-play/bristol/chaos-inflatable-park-bristol) lists SEN Chaos sessions, but neither publishes times or prices — and Chaos's open status is unclear. None of the dedicated soft play centres is marked as SEN-friendly on this site beyond those sessions.",
      },
      {
        question: 'Is there a trampoline park in Bristol?',
        answer:
          "Yes. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) near Bedminster is a trampoline park with a three-storey soft play and a ninja course — open bounce is £17, or £16 booked 12 or more hours ahead. [Chaos Inflatable Park](/soft-play/bristol/chaos-inflatable-park-bristol) in Brislington is a giant inflatable park, but Google flags it as temporarily closed, so check before you go. Jumpin Fun Inflatable Park in Eastville and AirHop in Patchway are not listed on this page yet. Note that [Jump Bristol](/soft-play/bristol/jump) is a soft play centre, not a trampoline park, despite its old description.",
      },
      {
        question: 'What soft play in Bristol is open latest?',
        answer:
          "[Mill House Wacky Warehouse](/soft-play/bristol/mill-house-wacky-warehouse-bristol) at Emersons Green stays open latest, until 8pm on Fridays and Saturdays (9am–7pm Monday to Thursday and Sunday). [Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) is open until 6pm Monday to Saturday. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) runs an Adult Bounce until 8pm on Fridays, and its soft play is open until 5.30pm on weekdays and 4pm at weekends. The community cafés close earlier: the two Boing! venues and [Play Patch](/soft-play/bristol/play-patch-community-soft-play) run daytime sessions only and are parties-only at weekends.",
      },
      {
        question: 'Is there soft play near Bristol city centre?',
        answer:
          "Yes. [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) is on Mead Street, near Temple Meads, and [Out There Indoors](/soft-play/bristol/out-there-indoors-bristol) is at the Paintworks, both a short trip from the centre. [Pickle Street](/soft-play/bristol/pickle-street-bristol) is on East Street in Bedminster, just south of the centre. [Noah's Ark Play Centre](/soft-play/bristol/noah-s-ark-play-centre-bristol) is in Brislington, [SPARC](/soft-play/bristol/sparc-st-peter-s-activity-resource-centre-bristol) is in Bishopsworth, and [Play Patch](/soft-play/bristol/play-patch-community-soft-play) is in Lockleaze — all a short drive or bus ride from the centre.",
      },
    ],
  },

  london: {
    // From our listings (Google Places addresses, types and status, checked 17 November 2026).
    // London is split into area pages (lib/londonAreaHubs.ts) where an area has 4+ venues.
    kind: 'listings',
    contentUpdated: '2026-11-17',
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'dartford', label: 'Dartford' },
      { slug: 'southend', label: 'Southend-on-Sea' },
    ],
    sections: [
      {
        heading: 'Soft play in London, by area',
        paragraphs: [
          "London is too big to browse as one list, so each part of the city has its own page: [soft play in North London](/soft-play/london/area/north-london), [East London](/soft-play/london/area/east-london), [South London](/soft-play/london/area/south-london) and [West London](/soft-play/london/area/west-london).",
        ],
      },
      {
        heading: 'The big centres',
        paragraphs: [
          "The largest venues by number of reviews are [Clowntown](/soft-play/london/clowntown) in North Finchley and [Topsy Turvy World](/soft-play/london/topsy-turvy-world-london) in Hendon, [Gambado Chelsea](/soft-play/london/gambado-chelsea-indoor-softplay-london) in Fulham, [Kidspace Romford](/soft-play/london/kidspace-romford) and [Snakes & Ladders](/soft-play/london/snakes-ladders-london) in Brentford. [Sobell Leisure Centre](/soft-play/london/sobell-leisure-centre-london) in Islington has a large soft play as part of the leisure centre.",
        ],
      },
      {
        heading: 'Play cafés and role play',
        paragraphs: [
          "Much of London's soft play is in smaller play cafés, which suit babies and toddlers: [Ladybird](/soft-play/london/ladybird-softplay-and-cafe) and [Ballooon](/soft-play/london/ballooon-soft-play-cafe) in Barnet, [Kids n'Joy](/soft-play/london/kids-n-joy-play-cafe) in Crouch End, [Dreami Play Café](/soft-play/london/dreami-play-caf) in Bethnal Green, [It Takes a Village](/soft-play/london/it-takes-a-village-play-cafe) in Walthamstow, [Millie & Maisie](/soft-play/london/millie-maisie-play-caf) in Clapham, [Under the Canopy](/soft-play/london/under-the-canopy-play-cafe) in Kentish Town and [Ollie Polly](/soft-play/london/ollie-polly-play-cafe) in West Wickham. [Littleville](/soft-play/london/littleville-role-play-cafe) in Orpington is a role-play café.",
        ],
      },
      {
        heading: 'Just outside London',
        paragraphs: [
          "[Parents Paradise](/soft-play/london/parents-paradise-children-s-play-centre-london) in Bushey and [Rascals](/soft-play/london/rascals-softplay-epsom-london) in Epsom are just outside London and are listed under nearby towns. For Kent and Essex, see [soft play in Dartford](/soft-play/dartford) and [soft play in Southend-on-Sea](/soft-play/southend).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Where is soft play in north London?',
        answer:
          "Clowntown in North Finchley, Ladybird and Ballooon in Barnet, Red Stairs in High Barnet, Funlord at Edmonton Green, Kids n'Joy in Crouch End and Topsy Turvy World in Hendon are among the venues on our [North London page](/soft-play/london/area/north-london), and Sobell Leisure Centre is in Islington.",
      },
      {
        question: 'Where is soft play in east London?',
        answer:
          "Kidspace in Romford, Owls Play Centre in Ilford, Kinder Island in Bow, Rainforest Soft Play in Hackney, Safari Soft Play in Chingford, Dreami Play Café in Bethnal Green and It Takes a Village in Walthamstow are among the venues on our [East London page](/soft-play/london/area/east-london).",
      },
      {
        question: 'Where is soft play in south London?',
        answer:
          "Kubz Klub in Eltham, Globetrotters in Bexleyheath, Crazy Club in Sidcup, Macaroni Penguin in Kidbrooke, Littleville in Orpington and Discovery Planet in Surrey Quays are in the south-east, and Bertie and Boo in Balham, Gambado Chelsea in Fulham, Millie & Maisie in Clapham and Kiddistop in Sutton are in the south-west — all of them are on our [South London page](/soft-play/london/area/south-london).",
      },
      {
        question: 'Where is soft play in west London?',
        answer:
          "Snakes & Ladders in Brentford, Two Plus Cafe, Bella Boos in Hammersmith and Sammy's Soft Play are among the venues on our [West London page](/soft-play/london/area/west-london).",
      },
      {
        question: 'Are there play cafés for toddlers in London?',
        answer:
          "Yes, many: Ladybird and Ballooon in Barnet, Kids n'Joy in Crouch End, Dreami Play Café in Bethnal Green, It Takes a Village in Walthamstow, Millie & Maisie in Clapham, Under the Canopy in Kentish Town and Ollie Polly in West Wickham. They are smaller and calmer than the big centres.",
      },
      {
        question: 'What is the biggest soft play in London?',
        answer:
          "We don't hold floor areas, but by number of reviews the largest are Clowntown in North Finchley, Topsy Turvy World in Hendon, Gambado Chelsea in Fulham, Kidspace Romford and Snakes & Ladders in Brentford.",
      },
    ],
  },
  newcastle: {
    // Prices below are from each venue's own website, checked 2 December 2026.
    // Fun Shack, Round The Twist, Captain Ted's, Story Book Wacky Warehouse,
    // Acorn and Oak, Babyccinos, The Sensory Play Den, Inflata Nation,
    // InflateSpace, Jump 360, Jump Giants, Airbox and Newcastle Trampoline
    // Park (Better) all publish prices. No published prices were found for
    // CJ's Funhouse, Moobears or the smaller play cafes, so kind stays
    // 'listings' until those are verified.
    kind: 'listings',
    contentUpdated: '2026-12-02',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'sunderland', label: 'Sunderland' },
      { slug: 'durham', label: 'Durham' },
    ],
    sections: [
      {
        heading: 'Soft play in Newcastle and Tyneside: where it is',
        paragraphs: [
          "This page covers Tyneside, not only the city: Gateshead, North and South Tyneside, and Cramlington are all a short drive from each other. In Newcastle itself most soft play is in the east end. [Fun Shack](/soft-play/newcastle/fun-shack-newcastle) and the inflatable park [InflateSpace](/soft-play/newcastle/inflatespace) are next door to each other on Benfield Business Park (NE6), [New Adventurelands](/soft-play/newcastle/new-adventurelands-soft-play-newcastle) is on Benton Road (NE7) and [Walker Activity Dome](/soft-play/newcastle/walker-activity-dome) is in Walker. North-west of the centre, [Captain Ted's](/soft-play/newcastle/captain-ted-s-newcastle) is in Gosforth, [Kenton Park Sports Centre](/soft-play/newcastle/kenton-park-sports-centre) and [sport@kenton](/soft-play/newcastle/sport-kenton) are in Kenton, and [Lemon Tree Softplay Cafe](/soft-play/newcastle/lemon-tree-softplay-cafe) is on Wagonway Drive (NE13).",
          "North Tyneside has the most-reviewed indoor soft play we list on Tyneside, [Round The Twist](/soft-play/newcastle/round-the-twist-newcastle), on the North Tyne Industrial Estate at Forest Hall (NE12), with [Ace Playce](/soft-play/newcastle/ace-playce-newcastle) nearby in Killingworth. On the coast, Whitley Bay has [Acorn and Oak](/soft-play/newcastle/acorn-and-oak-soft-play-newcastle) and [Whitley Bay Treehouse](/soft-play/newcastle/whitley-bay-treehouse-soft-play-newcastle), North Shields has [Kiki's Kabin](/soft-play/newcastle/kiki-s-kabin-newcastle), and Royal Quays (NE29) has [Inflata Nation](/soft-play/newcastle/inflata-nation-inflatable-theme-park) and [brood Play Cafe](/soft-play/newcastle/brood-play-cafe-newcastle). [Babyccinos](/soft-play/newcastle/babyccinos-wallsend) is in Wallsend.",
          "South of the river, Gateshead has [Lilyput Lane](/soft-play/newcastle/lilyput-lane-newcastle) and [Kiddies Play Cafe](/soft-play/newcastle/kiddies-play-cafe) in Felling, [Dunston Activity Centre](/soft-play/newcastle/dunston-activity-centre), and [Le Petit Playhouse](/soft-play/newcastle/le-petit-playhouse-newcastle) and [Pineapple and Bears Play Hub](/soft-play/newcastle/pineapple-and-bears-play-hub-newcastle) around Blaydon (NE21). In South Tyneside, [Story Book Wacky Warehouse](/soft-play/newcastle/story-book-wacky-warehouse-newcastle) is at Boldon Leisure Park and [The Sensory Play Den](/soft-play/newcastle/the-sensory-play-den-newcastle) is in Hebburn. Further out, [CJ's Funhouse](/soft-play/newcastle/cj-s-funhouse-newcastle) is in Cramlington and [Moobears](/soft-play/newcastle/moobears-chester-le-street-newcastle) in Chester-le-Street; for Wearside, see [soft play in Sunderland](/soft-play/sunderland).",
        ],
      },
      {
        heading: 'What soft play costs in Newcastle',
        paragraphs: [
          "The big frames are the priciest. [Fun Shack](/soft-play/newcastle/fun-shack-newcastle) charges £8 for ages 1-2, £10 for ages 3-4 and £12 for ages 5-14 on term-time weekdays, rising to £9.50, £12.50 and £15 at weekends and in school holidays; adults pay £2 and under-1s are free with an older sibling or £4 without one. Admission buys 90 minutes. [Round The Twist](/soft-play/newcastle/round-the-twist-newcastle) charges £11 off-peak and £13 at peak times for ages 1-4 and 13-15, and £13 off-peak and £15 at peak for ages 5-12; under-1s are £6 (free with a paying sibling), adults and over-16s pay £2.50, and visits are limited to 2.5 hours.",
          "The cheaper end is good value. [Story Book Wacky Warehouse](/soft-play/newcastle/story-book-wacky-warehouse-newcastle) is £6 per child for general admission, with adults and under-1s free, and a term-time Tots Club at £4.50. [Captain Ted's](/soft-play/newcastle/captain-ted-s-newcastle) in Gosforth is £6.95 on term-time weekdays and £8.95 at weekends and in school holidays, with under-1s at £3.95, for children aged 0-10 in sessions of up to two hours. [Acorn and Oak](/soft-play/newcastle/acorn-and-oak-soft-play-newcastle) in Whitley Bay is £7.75 for children 12 months and over and £4.75 for under-12-months, with adults free and sessions lasting 1 hour 45 minutes, for ages 0-8. Its party packages are £13 per child for a shared party (minimum 8 children) or £330 for exclusive use.",
          "For babies and toddlers, [Babyccinos](/soft-play/newcastle/babyccinos-wallsend) in Wallsend is £4.50 per child aged 3 months to 5 years for a 90-minute session, with under-3-months and grown-ups free; it runs three sessions a day (9:30am, 11:30am and 1:30pm), Monday to Friday only. [The Sensory Play Den](/soft-play/newcastle/the-sensory-play-den-newcastle) in Hebburn charges £4.50 for a 90-minute sensory room session and £7.50 for role play, with a SEN-only session at £9. Prices change with the school calendar, so check the venue's own site before you go.",
        ],
      },
      {
        heading: 'Babies, toddlers and sensory play',
        paragraphs: [
          "Babyccinos in Wallsend is listed with both a toddler area and a baby area, and its own site prices a 90-minute session at £4.50 per child aged 3 months to 5 years, with under-3-months free. The Sensory Play Den in Hebburn is a sensory venue for children under 8, listed with a baby area and SEN sessions: its SEN-only session is £9 for 90 minutes of access to both the sensory and role-play areas, with numbers limited and music kept quiet. [Acorn and Oak](/soft-play/newcastle/acorn-and-oak-soft-play-newcastle) also has a bookable sensory room for children up to age 2 at £15 per hour. For a smaller, quieter visit than the big frames, Lemon Tree Softplay Cafe, brood Play Cafe and Kiddies Play Cafe are play cafés. Age limits differ from venue to venue, so check before you go if you have a baby and an older child with you.",
        ],
      },
      {
        heading: 'Trampolines and inflatables for older children',
        paragraphs: [
          "Once a soft play frame stops being a challenge, the trampoline parks we list are [Jump 360](/soft-play/newcastle/jump-360-newcastle-trampoline-park) at Forest Hall, [Newcastle Trampoline Park, Soft Play and Gym](/soft-play/newcastle/newcastle-trampoline-park-soft-play-and-gym-newcastle) on West Road (NE4), [Jump Giants](/soft-play/newcastle/jump-giants-newcastle-trampoline-park-softplay) in Gateshead (NE8), which also has soft play, and [Airbox Bounce](/soft-play/newcastle/airbox-bounce-trampoline-park-newcastle) in Cramlington. InflateSpace at Benfield and Inflata Nation at Royal Quays are inflatable parks.",
          "Jump 360 charges £13.50 off-peak and £15.50 at peak for a one-hour jump (ages 4+), with toddler and family sessions at £9.50 per person and grip socks at £3 a pair. [InflateSpace](/soft-play/newcastle/inflatespace) is £13.50 off-peak and £16.50 at peak for an hour (ages 4+), with grip socks included. [Inflata Nation](/soft-play/newcastle/inflata-nation-inflatable-theme-park) is £11.99 per hour for ages 4-15 and adults, and £6.99 for under-4s, with spectators free. [Jump Giants](/soft-play/newcastle/jump-giants-newcastle-trampoline-park-softplay) charges £16.95 for 60 minutes of open jump or £22.50 for 90 minutes, with its under-5s soft play at £4 per child and support sessions at £9.50. [Airbox Bounce](/soft-play/newcastle/airbox-bounce-trampoline-park-newcastle) charges £10 for open jump, £7.50 for toddler jump (under-4s, extra adult £5) and £5 on weekdays or £6 at weekends for soft play (ages 12 and under), and runs SEN sessions on Tuesday afternoons and Sunday mornings. [Newcastle Trampoline Park, Soft Play and Gym](/soft-play/newcastle/newcastle-trampoline-park-soft-play-and-gym-newcastle) charges £11.50 at peak and £8.50 off-peak for general jump sessions, with soft play from £3.50 for an adult and one child under 2.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there soft play in Newcastle city centre?',
        answer:
          "Not in the city centre itself in our listings. The nearest are Captain Ted's in Gosforth, Walker Activity Dome in Walker, and Fun Shack, InflateSpace and New Adventurelands in the east end. Newcastle Trampoline Park on West Road also has soft play.",
      },
      {
        question: 'Where is soft play near Whitley Bay, Tynemouth and North Shields?',
        answer:
          "Whitley Bay has Acorn and Oak and Whitley Bay Treehouse, North Shields has Kiki's Kabin, and Royal Quays has Inflata Nation, an inflatable park, and brood Play Cafe. Round The Twist and Ace Playce are a short drive inland at Forest Hall and Killingworth.",
      },
      {
        question: 'Is there soft play in Gateshead?',
        answer:
          "Yes. Lilyput Lane and Kiddies Play Cafe are in Felling, Dunston Activity Centre is in Dunston, and Le Petit Playhouse and Pineapple and Bears Play Hub are around Blaydon. Jump Giants in Gateshead is a trampoline park with soft play.",
      },
      {
        question: 'How much does soft play cost in Newcastle?',
        answer:
          "The cheapest published prices are Babyccinos in Wallsend and the Sensory Play Den's sensory room, both £4.50, and Story Book Wacky Warehouse at £6 per child with adults free. Captain Ted's is £6.95 on term-time weekdays and £8.95 at weekends, Acorn and Oak is £7.75 for children 12 months and over, Fun Shack is £8 to £12 on term-time weekdays depending on age, and Round The Twist is £11 to £13 off-peak. Trampoline parks cost more: Airbox open jump is £10, Jump 360 is £13.50 off-peak or £15.50 at peak for an hour, and Jump Giants open jump is £16.95 for 60 minutes.",
      },
      {
        question: 'Where can I go soft play late in the evening near Newcastle?',
        answer:
          "Round The Twist is open until 7:30pm on Fridays and Saturdays, and Jump Giants in Gateshead is open until 7:30pm. Jump 360 and InflateSpace stay open until 8pm in term time, and Airbox is open until 7pm on Fridays. Most of the play cafes close much earlier: Babyccinos closes at 3pm and only opens Monday to Friday, and The Sensory Play Den closes at 3pm Monday to Thursday and Saturday, and 5pm on Fridays.",
      },
      {
        question: 'Is there sensory or SEN-friendly soft play near Newcastle?',
        answer:
          "The Sensory Play Den in Hebburn is a sensory play venue for children under 8 and runs SEN-only sessions at £9 for 90 minutes, with both the sensory and role-play areas open, limited numbers and quiet music. Its sensory room is £4.50 and role play £7.50. Acorn and Oak in Whitley Bay has a bookable sensory room for children up to age 2 at £15 per hour. Airbox Bounce in Cramlington runs SEN sessions on Tuesday afternoons and Sunday mornings, and Jump Giants runs support sessions at £9.50. Play cafés are usually smaller and calmer than the big frames; ask any venue whether it runs a quieter session and when.",
      },
      {
        question: 'Where are the trampoline parks near Newcastle?',
        answer:
          "Jump 360 at Forest Hall (£13.50 off-peak, £15.50 peak for an hour), Newcastle Trampoline Park on West Road (£11.50 peak, £8.50 off-peak), Jump Giants in Gateshead (£16.95 for 60 minutes, with soft play for under-5s at £4) and Airbox Bounce in Cramlington (£10 open jump). InflateSpace at Benfield (£13.50 off-peak, £16.50 peak) and Inflata Nation at Royal Quays (£11.99 per hour) are inflatable parks.",
      },
    ],
  },
  portsmouth: {
    // Prices, hours, ages and sessions checked against each venue's own website
    // on 2 December 2026. Southsea Play Cafe and Buckland Park publish no admission
    // price, so none is quoted for them. Title kept: Portsmouth is a benchmark hub
    // in the 12 Nov title comparison.
    verifiedOn: '2 December 2026',
    contentUpdated: '2026-12-02',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'southampton', label: 'Southampton' },
      { slug: 'chichester', label: 'Chichester' },
    ],
    sections: [
      {
        heading: 'Soft play in Portsmouth: where it is',
        paragraphs: [
          "On Portsea Island, Southsea has [Exploria](/soft-play/portsmouth/exploria) in the Pyramids Centre on the seafront and [Southsea Play Cafe](/soft-play/portsmouth/southsea-play-cafe-ltd) on Osborne Road. North of the city centre are [Sovereigns Wacky Warehouse](/soft-play/portsmouth/sovereigns-wacky-warehouse) on Kingston Crescent and [Buckland Park Play Centre](/soft-play/portsmouth/buckland-park-play-centre) (PO2), and [Farmhouse Wacky Warehouse](/soft-play/portsmouth/farmhouse-wacky-warehouse) is in Baffins (PO3). [PlayZone](/soft-play/portsmouth/playzone) at Cosham (PO6) is the most-reviewed soft play in our Portsmouth listings.",
          "This page also covers the towns around the harbour. Gosport has [Monkey Bizness Gosport](/soft-play/portsmouth/monkey-bizness-gosport) and [Wild Wonderland](/soft-play/portsmouth/wild-wonderland-gosport) in Bridgemary and [PlayDaze](/soft-play/portsmouth/playdaze-indoor-play-centre) in Elson. Fareham has [Wonder](/soft-play/portsmouth/wonder) and [Sweet Peas Role Play Cafe](/soft-play/portsmouth/sweet-peas-role-play-cafe-craft-and-party-venue), with [Little Big Village](/soft-play/portsmouth/little-big-village-childrens-role-play-and-cafe) at Locks Heath and [Little Giggle Street](/soft-play/portsmouth/little-giggle-street) in Whiteley Shopping Centre. To the north, [Cubano Beach Club](/soft-play/portsmouth/cubano-beach-club-waterlooville) in Waterlooville is a preschool play centre for ages 1–4, and [Play Planet](/soft-play/portsmouth/play-planet-horndean) is in Horndean.",
        ],
      },
      {
        heading: 'Prices: what soft play costs around Portsmouth',
        paragraphs: [
          "The cheapest big-frame play is at the Wacky Warehouses: [Farmhouse Wacky Warehouse](/soft-play/portsmouth/farmhouse-wacky-warehouse) is £5 per child and [Sovereigns Wacky Warehouse](/soft-play/portsmouth/sovereigns-wacky-warehouse) is £6 per child, with adults and babies under 12 months free at both. [Exploria](/soft-play/portsmouth/exploria) charges from £4 for play, from £6 for bounce and from £6.95 for play and bounce (ages 5+), with a family ticket for up to four people from £30; supervising adults go free, but Exploria grip socks cost £2 extra per pair.",
          "[PlayZone](/soft-play/portsmouth/playzone) runs 1.5-hour sessions for ages 0–14: under-1s £1, children 3 and under £8.75 on weekday term-time sessions (£9.95 at weekends and in holidays), children 4–14 £10.50 (£11.50 at weekends and in holidays), and accompanying adults £2.80. In Gosport, [Monkey Bizness Gosport](/soft-play/portsmouth/monkey-bizness-gosport) charges off-peak £7.95 for ages 1–3 and £8.95 for ages 4+, rising to £10.95 and £11.95 at peak times (weekends, school holidays, bank holidays and teacher training days); under-9-month-olds go free and adults pay £2.50. [Wild Wonderland](/soft-play/portsmouth/wild-wonderland-gosport) is for ages 0–9: off-peak £7.45 for ages 1–3 and £8.45 for ages 4–9, peak £8.35 and £9.55, with adults £1.60. [PlayDaze](/soft-play/portsmouth/playdaze-indoor-play-centre) in Elson charges £6.75 for ages 1–3 and £7.75 for ages 4+, with adults £1.25.",
          "Cubano Beach Club's preschool sessions are £5 per child, with adults and babies in arms free. Prices change, so confirm with the venue before travelling.",
        ],
      },
      {
        heading: 'Role play and play cafés',
        paragraphs: [
          "Not every venue here is a climbing frame. Sweet Peas in Fareham and Little Big Village at Locks Heath are role-play cafés, which suit imaginative younger children, and Southsea Play Cafe is a play café. [Sweet Peas](/soft-play/portsmouth/sweet-peas-role-play-cafe-craft-and-party-venue) charges £5.75 per child, £3 for adults and £1.50 for non-walkers, with no sessions and no time limit — you can stay all day. [Little Big Village](/soft-play/portsmouth/little-big-village-childrens-role-play-and-cafe) runs 90-minute sessions at £7.25 per walking child, with the first adult free, additional adults £2.50 and pre-walkers £3.50. [Little Giggle Street](/soft-play/portsmouth/little-giggle-street) in Whiteley runs pre-booked 90-minute sessions at £11.75 per toddler or child, including one adult and a baby in arms. [Wonder](/soft-play/portsmouth/wonder) in Fareham Shopping Centre is priced from £12.50 for one adult and one child, with additional children from £7.50 and babies under 1 free; it is for children up to 8 years old.",
          "Southsea Play Cafe runs 2-hour sessions and recommends booking, as it can close for private bookings — check its booking page before travelling, especially at weekends. Its admission price is not published on its website.",
        ],
      },
      {
        heading: 'Toddler mornings and SEN sessions',
        paragraphs: [
          "[PlayZone](/soft-play/portsmouth/playzone) runs a dedicated SEND session every Tuesday morning in term time, 9:30–11am, at £8.50 per person with carers free. [Wild Wonderland](/soft-play/portsmouth/wild-wonderland-gosport) runs SEN after-school sensory sessions, and [Southsea Play Cafe](/soft-play/portsmouth/southsea-play-cafe-ltd) runs SEN sessions — one of its directors has four years' experience in SEN education with a focus on sensory support. Both Wacky Warehouses run a Tots Club for under-5s only on term-time mornings (Farmhouse £3.50 per child), and [Monkey Bizness Gosport](/soft-play/portsmouth/monkey-bizness-gosport) runs toddler activity mornings in term time. [PlayDaze](/soft-play/portsmouth/playdaze-indoor-play-centre) has a sensory room as well as a trampoline track.",
        ],
      },
      {
        heading: 'Days out nearby',
        paragraphs: [
          "For a longer day, [Staunton Farm](/soft-play/portsmouth/staunton-farm) at Leigh Park, Havant, is a play farm open daily from 10am (closing 5pm April–October, 4pm November–March): adults £13, children aged 3–15 £11, a family ticket £45, under-3s free and essential carers free. [Rock Up Whiteley](/soft-play/portsmouth/rock-up-whiteley) is a climbing and activity centre also in Whiteley Shopping Centre: soft play is £7.95 for ages 7 and under (0–11 months free), Toddler Climb is £12.95 for under-5s, and climbing starts from age 4.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there soft play in Southsea?',
        answer:
          "Yes. Exploria is in the Pyramids Centre on the seafront and Southsea Play Cafe is on Osborne Road. Sovereigns Wacky Warehouse and Buckland Park Play Centre are a short drive north, in PO2.",
      },
      {
        question: 'Is there soft play in Gosport and Fareham?',
        answer:
          "Gosport has Monkey Bizness Gosport and Wild Wonderland in Bridgemary and PlayDaze in Elson. Fareham has Wonder and Sweet Peas Role Play Cafe, and Little Big Village is at Locks Heath.",
      },
      {
        question: 'Is there role-play soft play near Portsmouth?',
        answer:
          "Sweet Peas Role Play Cafe in Fareham and Little Big Village at Locks Heath are role-play cafés with a café on site. They suit younger children who prefer pretend play to a big frame. Sweet Peas is £5.75 per child with no time limit; Little Big Village is £7.25 per walking child for a 90-minute session.",
      },
      {
        question: 'Is there SEN-friendly soft play in Portsmouth?',
        answer:
          "Southsea Play Cafe and Wild Wonderland in Gosport are listed as SEN-friendly, and PlayZone runs a dedicated SEND session on Tuesday mornings in term time (9:30–11am, £8.50 per person, carers free). What each venue offers varies, so ask the venue what it runs and when.",
      },
      {
        question: 'Where can I have a soft play party in Portsmouth?',
        answer:
          "Farmhouse and Sovereigns Wacky Warehouse both charge £12 per child for parties. PlayZone parties start at £13.95 per child for a daytime party, Wild Wonderland charges £14.95 per child, Play Planet parties start at £12.95 per child, and Wonder's shared-session parties start at £16.50 per child. Sweet Peas in Fareham also takes party bookings.",
      },
      {
        question: 'Which soft play near Portsmouth opens latest?',
        answer:
          "The Wacky Warehouses stay open until 8pm on Fridays and Saturdays (9am–7pm other days, last admission an hour before closing). Rock Up Whiteley is open until 8pm on Saturdays in term time and every day in school holidays. PlayZone runs an over-18s Adult Night on Fridays, 8–10pm, at £11.50 per person. Most other venues close between 3pm and 6pm, and Exploria is closed on Mondays and Tuesdays.",
      },
    ],
  },
  stoke: {
    // Prices, hours, ages, toddler/SEN/party details read from each venue's own
    // website on 2 December 2026 (see verification notes). No prices could be
    // found for Apple Tree Town (Newcastle site), Butterflies Wonderland or
    // The Fun Factory, so none are quoted for them.
    verifiedOn: '2 December 2026',
    contentUpdated: '2026-12-02',
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'crewe', label: 'Crewe' },
      { slug: 'stafford', label: 'Stafford' },
    ],
    sections: [
      {
        heading: 'Soft play in Stoke-on-Trent: where it is',
        paragraphs: [
          "Stoke-on-Trent is six towns, and its soft play is split between two clusters. In Hanley, at Festival Park, [Adventure Mini Village](/soft-play/stoke/adventure-mini-village-stoke) sits inside Waterworld Leisure Resort and [Just Kidding](/soft-play/stoke/just-kidding-stoke) is a short walk away on Etruria Road. In Newcastle-under-Lyme, [Butterflies Wonderland](/soft-play/stoke/butterflies-wonderland-stoke) is on Hassell Street, [Cheeky Monkeys](/soft-play/stoke/cheeky-monkeys-stoke) is in Brampton Park, [Jumbo Fun & Play](/soft-play/stoke/jumbo-fun-play-stoke) is on Liverpool Road, [Lymelight Boulevard](/soft-play/stoke/lymelight-boulevard-stoke) is on the High Street, and [Apple Tree Town](/soft-play/stoke/apple-tree-town-stoke) is on the Loomer Road Industrial Estate at Chesterton.",
          "South of the city, [The Fun Factory](/soft-play/stoke/the-fun-factory-stoke) is on King Street in Fenton and [New Florence Wacky Warehouse](/soft-play/stoke/new-florence-wacky-warehouse-stoke) is at the New Florence pub on Lightwood Road in Longton. [Castaway Play](/soft-play/stoke/castaway-play-stoke), listed here, is just over the border in Congleton, Cheshire. The highest-rated venue we list is Butterflies Wonderland at 4.9 from 66 reviews, followed by Adventure Mini Village at 4.7 from 61 and Apple Tree Town at 4.6 from 295; the most-reviewed are Castaway Play (4.4 from 885 reviews) and Just Kidding (4.2 from 834).",
        ],
      },
      {
        heading: 'Prices: what a session costs',
        paragraphs: [
          "The cheapest soft play we found is Go Wild at Lymelight Boulevard: £1 for under-12-months, £2.70 for 1–2 year olds, £3.20 for 3–4s and £3.70 for 5–12s. [Cheeky Monkeys](/soft-play/stoke/cheeky-monkeys-stoke) charges £5.50 per child for unlimited play with adults free, and [Jumbo Fun & Play](/soft-play/stoke/jumbo-fun-play-stoke) charges £1 for under-11-months, £5.50 for 11 months to 3 years and £8.50 for 4 and over. [New Florence Wacky Warehouse](/soft-play/stoke/new-florence-wacky-warehouse-stoke) is £6 per child, with adults and under-12-months free and a £4.50 Tots Club in term time.",
          "[Just Kidding](/soft-play/stoke/just-kidding-stoke) charges £9.50 for play (£13 with a meal) off-peak on term-time weekdays and £12 (£15.50 with a meal) at peak times, for 18 months to 12 years; 4–17 month olds are £5 off-peak and £5.50 at peak, under-3-months are free, and one adult is free per booking. [Adventure Mini Village](/soft-play/stoke/adventure-mini-village-stoke) charges £9.50 per child booked online (£11.50 walk-in), adults £3.50 online (£4.50 walk-in) and £6 for an adult with a baby in arms. [Castaway Play](/soft-play/stoke/castaway-play-stoke) is the dearest: £14.95 at peak for 4–10 year olds, £11.95 off-peak before 2pm and £8.95 after 2pm, plus a £1.50 booking fee. Prices as published on each venue's own website on 2 December 2026; we could not find published prices for Apple Tree Town's Newcastle site, Butterflies Wonderland or The Fun Factory, so check with them directly.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "[Just Kidding](/soft-play/stoke/just-kidding-stoke) is for ages 0–12 and has separate baby, toddler and junior zones; its Tiny Big Town role-play village next door is booked separately. [Adventure Mini Village](/soft-play/stoke/adventure-mini-village-stoke) has a baby barge play area in the middle of the village, and says it is breastfeeding and bottle-feeding friendly, with high chairs and baby changing. [Apple Tree Town](/soft-play/stoke/apple-tree-town-stoke) is a role-play town for toddlers and young children, with a baby area; on term-time weekdays you can stay and play as long as you like, while weekends and school holidays are two-hour sessions.",
          "[Cheeky Monkeys](/soft-play/stoke/cheeky-monkeys-stoke) has two play frames and a dedicated under-twos area, and [Jumbo Fun & Play](/soft-play/stoke/jumbo-fun-play-stoke) has a separate baby and toddler play area. [New Florence Wacky Warehouse](/soft-play/stoke/new-florence-wacky-warehouse-stoke) has a designated tots area and runs a Tots Club for under-5s on term-time weekdays. Just outside the city, [The Play Barn @ Round Meadows Farm](/soft-play/stoke/the-play-barn-round-meadows-farm-stoke) at Wetley Rocks has a dedicated soft play space for babies and toddlers and a baby room open on weekday term-time mornings.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "[Butterflies Wonderland](/soft-play/stoke/butterflies-wonderland-stoke) is the most party-focused venue we list: it has its own party rooms, and visitors mention crafts, build-a-bear and dancing. [Just Kidding](/soft-play/stoke/just-kidding-stoke) runs several packages — Gold from £190 for 10 children, Bear Builder from £295 for 10, and Diamond exclusive hire from £490 for 20 — and Tiny Big Town picnic parties start from £115 for 6 to 12 children. [Cheeky Monkeys](/soft-play/stoke/cheeky-monkeys-stoke) charges £9.95 per child (minimum 10) for a 1 hour 45 minute party with a host, hot food with dessert, a party bag and a visit from Cheeky Monkey.",
          "[Adventure Mini Village](/soft-play/stoke/adventure-mini-village-stoke) parties start from £18.50 per child including food, in a designated party area, and are booked by email or phone rather than online. [Castaway Play](/soft-play/stoke/castaway-play-stoke) offers Gold at £270 for 10 children and Platinum at £320 for 10, both two-hour parties in themed party rooms with a host, food and a return-play voucher for the birthday child. [New Florence Wacky Warehouse](/soft-play/stoke/new-florence-wacky-warehouse-stoke) charges £12 per child for one hour of play plus 30 minutes for food, in a party area for up to 15 children. [Jumbo Fun & Play](/soft-play/stoke/jumbo-fun-play-stoke) and [The Play Barn @ Round Meadows Farm](/soft-play/stoke/the-play-barn-round-meadows-farm-stoke) also run parties; the Play Barn charges £15 per child on weekdays and £17.50 at weekends and holidays, for 10 to 16 children.",
        ],
      },
      {
        heading: 'SEN-friendly sessions',
        paragraphs: [
          "[Just Kidding](/soft-play/stoke/just-kidding-stoke) runs SEN sessions every Wednesday morning from 9:15am to 11:30am and every other Thursday from 3pm to 5pm in off-peak times, with relaxed rules, lower music and free use of its sensory room (ask a member of staff for access; maximum 6 people at a time). [Apple Tree Town](/soft-play/stoke/apple-tree-town-stoke) runs SEND sessions about once a month, with fewer visitors and quieter surroundings, priced as a normal ticket, and offers exclusive hire for SEND groups.",
          "[The Play Barn @ Round Meadows Farm](/soft-play/stoke/the-play-barn-round-meadows-farm-stoke) holds regular SEN sessions with exclusive access to the whole Play Barn, softer music and reduced capacity. The inflatable park Inflato at Festival Park runs SEN sessions on Wednesdays in term time from 4pm to 5pm, with reduced capacity and one carer bouncing free. None of the 10 Stoke venues is marked SEN-friendly in our listings, so these sessions are worth booking ahead — ask any venue what it offers and when.",
        ],
      },
      {
        heading: 'Older children: trampolines, inflatables and ninja courses',
        paragraphs: [
          "There is no trampoline park among the 10 soft play venues we list in Stoke-on-Trent, and most of the soft play frames top out at age 10 or 12 — Castaway Play is aimed at birth to 10, the Wacky Warehouse at 6 months to 10 years (and under 4ft 9in), and Just Kidding at 0 to 12. For older children, head to Festival Park in Hanley: Ninja Warrior UK Stoke on Sun Street is for ages 4 and over, with a Warped Wall, obstacles and an inflatable, at £13.50 for a 60-minute session or £18.50 for two hours booked online.",
          "Next door, Inflato at Festival Park is an inflatable park for ages 2 to 12, at £13.50 for one hour or £19.99 for two hours (under-4s £9.50 and £14.99), with toddler sessions for under-4s. [Lymelight Boulevard](/soft-play/stoke/lymelight-boulevard-stoke) in Newcastle-under-Lyme suits a mixed-age group too: alongside Go Wild soft play it has Laser Quest (ages 7 and over, from £5 off-peak per person), bowling, escape rooms and a cinema. [Jumbo Fun & Play](/soft-play/stoke/jumbo-fun-play-stoke) has go-karts at £1 a ride alongside its large play frame.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Which soft play in Stoke-on-Trent is best for toddlers?',
        answer:
          "Cheeky Monkeys has a dedicated under-twos area alongside two play frames, and Jumbo Fun & Play has a separate baby and toddler area. New Florence Wacky Warehouse has a tots area and a term-time Tots Club for under-5s, and Apple Tree Town is a role-play town built for toddlers and young children, with a baby area. Just Kidding has separate baby, toddler and junior zones, and Adventure Mini Village has a baby barge area in the middle of its role-play village.",
      },
      {
        question: 'How much does soft play cost in Stoke-on-Trent?',
        answer:
          "The cheapest we found is Go Wild soft play at Lymelight Boulevard, from £1 for under-12-months. Cheeky Monkeys is £5.50 per child for unlimited play with adults free, Jumbo Fun & Play is £5.50 for 11 months to 3 years and £8.50 for 4 and over, and New Florence Wacky Warehouse is £6 per child with adults free. Just Kidding is £9.50 off-peak and £12 at peak for 18 months to 12 years, and Castaway Play in Congleton is the dearest at £14.95 at peak for 4–10 year olds. Prices as published on the venues' own websites on 2 December 2026.",
      },
      {
        question: 'Is there SEN-friendly soft play in Stoke-on-Trent?',
        answer:
          "Just Kidding runs SEN sessions every Wednesday morning (9:15am–11:30am) and every other Thursday afternoon (3pm–5pm) in off-peak times, with relaxed rules and a free sensory room. Apple Tree Town runs SEND sessions about once a month with fewer visitors and quieter surroundings. The Play Barn at Round Meadows Farm, just outside Stoke, holds regular SEN sessions with exclusive access to the whole venue, and Inflato at Festival Park runs SEN sessions on Wednesdays in term time (4pm–5pm) with one carer free.",
      },
      {
        question: 'Where can I have a kids party in Stoke-on-Trent?',
        answer:
          "Butterflies Wonderland has its own party rooms and is the highest-rated venue we list. Cheeky Monkeys charges £9.95 per child (minimum 10) for a 1 hour 45 minute party with food and a host, and New Florence Wacky Warehouse charges £12 per child. Just Kidding's Gold party starts from £190 for 10 children, Adventure Mini Village parties start from £18.50 per child including food, and Castaway Play's Gold package is £270 for 10 children. The Play Barn at Round Meadows Farm charges £15 per child on weekdays and £17.50 at weekends.",
      },
      {
        question: 'Is there a trampoline park in Stoke-on-Trent?',
        answer:
          "Not one we list among the soft play venues. For bouncing, Ninja Warrior UK Stoke on Sun Street in Hanley is an obstacle and inflatable course for ages 4 and over (£13.50 for 60 minutes, £18.50 for two hours booked online), and Inflato at Festival Park is an inflatable park for ages 2 to 12 (£13.50 for one hour). Lymelight Boulevard in Newcastle-under-Lyme has Laser Quest for ages 7 and over, bowling, escape rooms and a cinema alongside its Go Wild soft play.",
      },
    ],
  },
  sunderland: {
    // Hand-written from each venue's own website and our venue pages, checked 2 December 2026.
    // Prices and hours below are only those found on a venue's own site (or our venue page where
    // it cites the venue's site). Kosmic Kingdom (Hartlepool) and Jumbo Jim (South Shields) were
    // moved out of this hub on 2 Dec 2026 and are not named as Sunderland venues. The live page
    // counts 4 soft play centres in Sunderland and 7 more in nearby towns: the three other
    // venues filed under Sunderland (Super Tramp, Down At The Farm, Washington Leisure Centre)
    // are a trampoline park, a play farm and a leisure centre, so they sit outside that count
    // and are covered in their own sections below instead.
    // Title kept: Sunderland is a benchmark hub in the 12 Nov title comparison.
    contentUpdated: '2026-12-02',
    verifiedOn: '2 December 2026',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'newcastle', label: 'Newcastle' },
      { slug: 'durham', label: 'Durham' },
    ],
    sections: [
      {
        heading: 'Soft play in Sunderland: where it is',
        paragraphs: [
          "Sunderland itself has four soft play venues. The highest-rated is [The Play Café Sunderland](/soft-play/sunderland/the-play-caf) (4.6 from 141 reviews) on Station Road in Fulwell (SR6), a minute's walk from Seaburn Metro, followed by [Tumbles](/soft-play/sunderland/tumbles-sunderland) (4.3 from 220 reviews) on Hylton Road in Millfield (SR4), directly opposite Millfield Metro station, and [Fuzzy Ed's Fun House Ryhope](/soft-play/sunderland/fuzzy-ed-s-fun-house-ryhope-sunderland) (4.1 from 120 reviews) on Ryhope Road (SR2), inside the Ryhope Harvester. [Lynch Soft Play Ltd](/soft-play/sunderland/lynch-soft-play-ltd) is on High Street West in the city centre (SR1); we hold no hours, prices or facilities for it, so check with the venue before going.",
          "The other soft play on this page sits in the towns around the city. Washington has [The Fun Jungle](/soft-play/sunderland/the-fun-jungle-sunderland), [Millie's Magical Garden Soft Play](/soft-play/sunderland/millie-s-magical-garden-soft-play-sunderland) and [Rainbow Family Hub](/soft-play/sunderland/rainbow-family-hub); Seaham has [Fun Shack](/soft-play/sunderland/fun-shack-sunderland), [Rainbows Sensory Space ltd](/soft-play/sunderland/rainbows-sensory-space-ltd-sunderland) and [Playdates Baby and Toddler Lounge](/soft-play/sunderland/playdates-baby-and-toddler-lounge-sunderland); and Houghton-le-Spring has [Silly billys](/soft-play/sunderland/silly-billys-sunderland). [Super Tramp Sunderland Trampoline Park](/soft-play/sunderland/super-tramp-sunderland-trampoline-park-sunderland) (SR5) and [Washington Leisure Centre](/soft-play/sunderland/washington-leisure-centre) are also listed under Sunderland but, as a trampoline park and a leisure centre, they sit outside the 4 + 7 count. For Tyneside, see [soft play in Newcastle](/soft-play/newcastle), and for the county town see [soft play in Durham](/soft-play/durham).",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "The Play Café is built around the youngest children: its own booking page describes the play area as suitable from birth to pre-schoolers and beyond, and it runs bookable stay & play sessions, classes and sensory sessions. [Tumbles](/soft-play/sunderland/tumbles-sunderland) caters for babies and children aged 0–8. In Washington, [The Fun Jungle](/soft-play/sunderland/the-fun-jungle-sunderland) has separate play zones for babies, toddlers and juniors within its 0–12 age range, and [Millie's Magical Garden Soft Play](/soft-play/sunderland/millie-s-magical-garden-soft-play-sunderland) has a baby area and a toddler area with its own slide, plus a term-time Toddler Time on weekday mornings (9:30am–3pm, £4).",
          "In Seaham, [Playdates Baby and Toddler Lounge](/soft-play/sunderland/playdates-baby-and-toddler-lounge-sunderland) is an early-years activity centre for ages 0–6, with 90-minute sessions that mix a structured activity with free play and a sensory room, and [Fun Shack](/soft-play/sunderland/fun-shack-sunderland) has a Toddler Village for ages 0–3 plus a term-time Toddler Time (£7.50 for ages 1–4, including juice and biscuits, 10am–4pm, last admission 2pm). [Silly billys](/soft-play/sunderland/silly-billys-sunderland) in Houghton-le-Spring is aimed mainly at under-6s, with a toddler soft play area, a fenced baby zone and role-play houses. [Washington Leisure Centre](/soft-play/sunderland/washington-leisure-centre)'s Play World is a two-tier structure for ages 0–8.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Most of the bigger venues here do parties. [Tumbles](/soft-play/sunderland/tumbles-sunderland) offers a private function room with 90 minutes of play and 30 minutes of party food from £11.95 per child (minimum 10 children), with themed packages from £15.95. [The Fun Jungle](/soft-play/sunderland/the-fun-jungle-sunderland) has three party packages starting with a Budget Party at £15 per child (minimum 10, 90 minutes of play plus 30 minutes in the party room), and offers exclusive hire of the whole centre. [Fun Shack](/soft-play/sunderland/fun-shack-sunderland) charges £15 per person on term-time weekdays and £17 at weekends and in school holidays, including 90 minutes of play, 30 minutes in a themed party room and a party host.",
          "[Millie's Magical Garden Soft Play](/soft-play/sunderland/millie-s-magical-garden-soft-play-sunderland) runs parties from £95 for 10 children (£5 per extra child, maximum 30), with 90 minutes of play and 45 minutes in one of two party rooms. [Playdates Baby and Toddler Lounge](/soft-play/sunderland/playdates-baby-and-toddler-lounge-sunderland) offers a £275 party package for two hours of exclusive use for up to 20 children, including party food. [The Play Café Sunderland](/soft-play/sunderland/the-play-caf) and [Fuzzy Ed's Fun House Ryhope](/soft-play/sunderland/fuzzy-ed-s-fun-house-ryhope-sunderland) both offer private hire for birthdays; Fuzzy Ed's requires a minimum of 12 children (16 for a private party). [Super Tramp Sunderland Trampoline Park](/soft-play/sunderland/super-tramp-sunderland-trampoline-park-sunderland) runs Bounce & Play parties for ages 3–11 from £20 per person (minimum 5). Packages change, so confirm prices with the venue before booking.",
        ],
      },
      {
        heading: 'SEN-friendly and sensory play',
        paragraphs: [
          "[Rainbow Family Hub](/soft-play/sunderland/rainbow-family-hub) in Washington runs sessions for children with special educational needs and disabilities. In Seaham, [Rainbows Sensory Space ltd](/soft-play/sunderland/rainbows-sensory-space-ltd-sunderland) is a multi-sensory centre designed for children, young people and adults with special needs or disabilities, their families, carers, schools and groups: sessions are pre-booked only (no drop-ins), one hour of exclusive private hire is £45, and the centre has disabled access, ceiling track hoists, a height-adjustable changing bed and disabled toilets and parking. It also runs coffee mornings, baby sessions and SEND socials.",
          "[Super Tramp Sunderland Trampoline Park](/soft-play/sunderland/super-tramp-sunderland-trampoline-park-sunderland) runs weekly SEND and Support sessions with reduced capacity and adjusted sound and lighting at £10.99 per bouncer, including one free parent or carer. [Fuzzy Ed's Fun House Ryhope](/soft-play/sunderland/fuzzy-ed-s-fun-house-ryhope-sunderland) has also hosted exclusive-hire SEND soft play sessions. Session times for all of these change, so ask the venue what is running and when.",
        ],
      },
      {
        heading: 'Older children, trampolines and days out',
        paragraphs: [
          "[Fun Shack](/soft-play/sunderland/fun-shack-sunderland) in Seaham is the big day out here: it describes itself as County Durham's largest indoor play centre, for ages 0–14, with a three-storey play frame, a cannonball arena, trampolines, go-karts, a volcano slide, a rubber-ring slide and a bowling alley, alongside its toddler areas. [The Fun Jungle](/soft-play/sunderland/the-fun-jungle-sunderland) goes up to age 12, with electric ride-on bikes as well as its frames.",
          "[Super Tramp Sunderland Trampoline Park](/soft-play/sunderland/super-tramp-sunderland-trampoline-park-sunderland) at Sunrise Enterprise Park is, according to its own site, the only trampoline park in Sunderland, with trampolining and its own soft play sessions (walking age to 11) alongside a café. For a longer day, [Down At The Farm](/soft-play/sunderland/down-at-the-farm-sunderland) near Houghton-le-Spring is an outdoor play farm with animals, a tractor ride, barrel rides, bouncy pillows and adventure play areas — but it is seasonal, open weekends and school holidays from spring to the end of October, and the 2026 season has finished, so check its site for 2027 dates before planning a visit.",
        ],
      },
      {
        heading: 'Prices and opening times',
        paragraphs: [
          "Prices we verified on the venues' own sites on 2 December 2026: [Tumbles](/soft-play/sunderland/tumbles-sunderland) charges £3 for under-1s, £6 for ages 1–3, £7 for ages 4 and over, and £2 for adults; [Millie's Magical Garden Soft Play](/soft-play/sunderland/millie-s-magical-garden-soft-play-sunderland) charges £5 for ages 1–3 and £6 for ages 4–10, with under-1s and adults free (cash only, 90-minute sessions, no pre-booking); [Fuzzy Ed's Fun House Ryhope](/soft-play/sunderland/fuzzy-ed-s-fun-house-ryhope-sunderland) is from £4.95 per child for ages 0–12; and [Super Tramp Sunderland Trampoline Park](/soft-play/sunderland/super-tramp-sunderland-trampoline-park-sunderland) soft play is £7.50 per child for a two-hour session plus £2 per accompanying adult. [Fun Shack](/soft-play/sunderland/fun-shack-sunderland) is £8–£12 per child on term-time weekdays and £9.50–£15 at weekends and in school holidays, with adults £2, and admission covers a 90-minute stay.",
          "Hours differ more than in most hubs, so check before you go. [The Play Café Sunderland](/soft-play/sunderland/the-play-caf) is open Monday to Friday 9am–4pm and Saturday 9am–1:30pm, closed Sundays; [The Fun Jungle](/soft-play/sunderland/the-fun-jungle-sunderland) is open daily 9:30am–7pm; [Millie's Magical Garden Soft Play](/soft-play/sunderland/millie-s-magical-garden-soft-play-sunderland) opens 9:30am daily (6pm Monday to Thursday, 5:45pm Friday, 4:45pm at weekends); [Fun Shack](/soft-play/sunderland/fun-shack-sunderland) is closed on Tuesdays in term time and otherwise open 10am–6:30pm; and [Super Tramp Sunderland Trampoline Park](/soft-play/sunderland/super-tramp-sunderland-trampoline-park-sunderland) is open 9am–7pm Monday to Thursday, 9am–8pm Friday and Saturday, and 10am–8pm on Sunday. [The Fun Jungle](/soft-play/sunderland/the-fun-jungle-sunderland) does not publish general admission prices on its own site, and neither [The Play Café Sunderland](/soft-play/sunderland/the-play-caf) nor [Silly billys](/soft-play/sunderland/silly-billys-sunderland) publishes a general admission price clearly — book or ask first.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Which soft play in Sunderland is best for toddlers?',
        answer:
          "The Play Café Sunderland in Fulwell is aimed at babies, toddlers and pre-schoolers, and Tumbles in Millfield caters for ages 0–8. In Washington, The Fun Jungle has separate baby and toddler zones and Millie's Magical Garden has its own baby and toddler areas plus a £4 term-time Toddler Time. In Seaham, Fun Shack has a Toddler Village for ages 0–3 and a term-time Toddler Time, and Playdates Baby and Toddler Lounge is an early-years centre for ages 0–6. Silly Billys in Houghton-le-Spring is aimed mainly at under-6s.",
      },
      {
        question: 'Is there SEN-friendly soft play in Sunderland?',
        answer:
          "Yes. Rainbow Family Hub in Washington runs sessions for children with special educational needs and disabilities, and Rainbows Sensory Space in Seaham is a multi-sensory centre for children, young people and adults with special needs, with pre-booked one-hour exclusive hire at £45. Super Tramp Sunderland runs weekly SEND and Support sessions at £10.99 including one free carer, and Fuzzy Ed's Fun House Ryhope has hosted exclusive-hire SEND sessions. Ask each venue for current session times.",
      },
      {
        question: 'Where can I have a soft play party in Sunderland?',
        answer:
          "Tumbles has party packages from £11.95 per child (minimum 10), The Fun Jungle from £15 per child (minimum 10), Fun Shack at £15 per person on weekdays and £17 at weekends and in holidays, and Millie's Magical Garden from £95 for 10 children. Playdates in Seaham offers two hours of exclusive use for up to 20 children at £275, and Super Tramp runs Bounce & Play parties for ages 3–11 from £20 per person. The Play Café and Fuzzy Ed's also offer private hire for birthdays.",
      },
      {
        question: 'Are there trampoline parks in Sunderland?',
        answer:
          "Super Tramp Sunderland Trampoline Park at Sunrise Enterprise Park is the only trampoline park in Sunderland, according to its own site, and it also runs soft play sessions for walking age to 11 at £7.50 per child for two hours. Fun Shack in Seaham has trampolines inside its soft play centre for ages 4 and over, alongside go-karts, bowling and slides.",
      },
      {
        question: 'How much does soft play cost in Sunderland?',
        answer:
          "Prices verified on the venues' own sites on 2 December 2026: Tumbles £3–£7 per child (adults £2), Millie's Magical Garden £5–£6 per child (under-1s and adults free), Fuzzy Ed's from £4.95 per child, Fun Shack £8–£15 per child depending on age and day (adults £2), and Super Tramp soft play £7.50 per child for two hours plus £2 per adult. The Fun Jungle does not publish general admission prices on its own site, and Down At The Farm is a separate seasonal day out (about £10–£12 per person in 2026, closed for winter). Check each venue's site before you go, as prices change.",
      },
    ],
  },
  leicester: {
    // Prices, hours, ages, toddler/SEN/party details read from each venue's own
    // website on 3 December 2026 (see verification notes). No usable price is
    // published on the venue's own website for Noah's Ark, Parklands Play World,
    // Little Cobblers or Sunnyside Adventure, so none is quoted for them.
    // Beanies Soft Play closed in May 2026 and Ninja Warrior UK Leicester has
    // closed; neither is listed as open. Soft Play Creation Station is a soft
    // play equipment manufacturer, What A Goal's soft play is Rascal Ranch, and
    // Aylestone Leisure Centre has no soft play, so none of the three is
    // described as soft play here. Title kept: Leicester is a benchmark hub in
    // the 12 Nov title comparison.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'loughborough', label: 'Loughborough' },
      { slug: 'nottingham', label: 'Nottingham' },
      { slug: 'coventry', label: 'Coventry' },
    ],
    sections: [
      {
        heading: 'Soft play in Leicester: where it is',
        paragraphs: [
          "In the city, [Rascal Ranch](/soft-play/leicester/rascal-ranch-leicester) on Trevanth Road and [Fun Valley](/soft-play/leicester/fun-valley) on Evington Valley Road are the two big soft play frames closest to the centre, and [Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) is on St George Street in the city centre. [Northfields Playbarn](/soft-play/leicester/northfields-playbarn-leicester) on Gipsy Lane is an adventure playground for ages 6–15 rather than a soft play frame, and [Party House](/soft-play/leicester/party-house-leicester) on Devonshire Road is a party venue with a soft play area, not a drop-in centre.",
          "South of the city, Oadby has [Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) at Stoughton Grange and [Parklands Play World](/soft-play/leicester/parklands-play-world-leicester) at Parklands Leisure Centre, and Wigston has [Two Steeples Wacky Warehouse](/soft-play/leicester/two-steeples-wacky-warehouse-leicester) on Bell Street and [Varney's Fun Factory](/soft-play/leicester/varney-s-fun-factory-kids-parties-leicestershire-leicester) in South Wigston, which is party-only. Around Meridian Leisure Park (LE19) are [360 Play](/soft-play/leicester/360-play-leicester-family-entertainment-centre-and-party-venue-leicester) and [Bees Knees Wacky Warehouse](/soft-play/leicester/bees-knees-wacky-warehouse-leicester), with [Enderby Leisure & Golf Centre](/soft-play/leicester/enderby-leisure-golf-centre-leicester) a short drive away in Enderby.",
          "Further out in Leicestershire: [Mini Mischiefs](/soft-play/leicester/mini-mischiefs) in Market Harborough; [Jungle Bugs Soft Play](/soft-play/leicester/jungle-bugs-soft-play-leicester) in Melton Mowbray; [Noah's Ark Soft Play Centre](/soft-play/leicester/noah-s-ark-soft-play-centre) in Shepshed; [The Hub (Cafe & Soft Play)](/soft-play/leicester/the-hub-cafe-soft-play-leicester) in Syston; [Smallville Roleplay](/soft-play/leicester/smallville-roleplay-leicester) and [Little Cobblers Play Barn](/soft-play/leicester/little-cobblers-play-barn-leicester) east of the city around Billesdon; [Sunnyside Adventure](/soft-play/leicester/sunnyside-adventure-leicester) at Ibstock and [Little Dragon's Den Soft Play & Parties](/soft-play/leicester/little-dragon-s-den-soft-play-parties-leicester) in Coalville; [Hinckley Leisure Centre](/soft-play/leicester/hinckley-leisure-centre-leicester) in Hinckley; and [Windmill Adventure Play](/soft-play/leicester/windmill-adventure-play-leicester) at Windmill Farm Park near Kibworth Harcourt. For Loughborough, see [soft play in Loughborough](/soft-play/loughborough).",
          "The highest-rated venues we list are [Tots Play Blaby, Whetstone & Desford](/soft-play/leicester/tots-play-baby-development-and-toddler-classes-blaby-whetstone-desford-leicester) at 5.0 from 65 reviews, [Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) at 4.9 from 125 and [Jungle Bugs Soft Play](/soft-play/leicester/jungle-bugs-soft-play-leicester) at 4.9 from 123. The most-reviewed are [Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) (4.2 from 1,419 reviews) and [Hinckley Leisure Centre](/soft-play/leicester/hinckley-leisure-centre-leicester) (4.3 from 1,106).",
        ],
      },
      {
        heading: 'Prices: what soft play costs around Leicester',
        paragraphs: [
          "The cheapest play is at the community end: [Little Dragon's Den Soft Play & Parties](/soft-play/leicester/little-dragon-s-den-soft-play-parties-leicester) in Coalville charges £3 per person (over 12 months) for its Monday morning stay-and-play sessions, and [Jungle Bugs Soft Play](/soft-play/leicester/jungle-bugs-soft-play-leicester) in Melton Mowbray is £5 for children aged 2 and over, with babies from £1. [Rascal Ranch](/soft-play/leicester/rascal-ranch-leicester) is £5 for babies aged 8–11 months, £5.50 for ages 1–3 and £6.50 for ages 4 and over, with adults £2.75, and its Wednesday deal is child entry plus a kids lunch for £10 after 3pm in term time. The Wacky Warehouses run a Tots Club for under-5s only on term-time mornings at £4.50 per child.",
          "[Mini Mischiefs](/soft-play/leicester/mini-mischiefs) in Market Harborough is £6.95 per child with adults £1 and pre-walkers free, for ages 0–10. [Bees Knees Wacky Warehouse](/soft-play/leicester/bees-knees-wacky-warehouse-leicester) and [Two Steeples Wacky Warehouse](/soft-play/leicester/two-steeples-wacky-warehouse-leicester) are both £6 per child, with adults and babies under 12 months free. [Fun Valley](/soft-play/leicester/fun-valley) is £7.50 for under-4s and £8.50 for ages 4 and over, with adults £2 and under-1s free. [Enderby Leisure & Golf Centre](/soft-play/leicester/enderby-leisure-golf-centre-leicester) soft play is £7.50 for ages 3 and over including one adult free, and £4.25 for ages 1–2, with under-1s free. [Hinckley Leisure Centre](/soft-play/leicester/hinckley-leisure-centre-leicester) soft play is £6.30 for non-members (£5.30 for children on swim lessons).",
          "The role-play villages charge per session: [Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) is £8 per child and £2 per adult for 90 minutes, with under-1s free alongside a paying sibling and £5 child tickets on Fiver Fridays, while [Smallville Roleplay](/soft-play/leicester/smallville-roleplay-leicester) is £7.50 per child, £2 per adult and £3 for non-walkers aged 4 months and over. [The Hub (Cafe & Soft Play)](/soft-play/leicester/the-hub-cafe-soft-play-leicester) in Syston is £6 for children aged 12 months and over and £3 for under-12-months in 90-minute sessions for ages 5 and under. At the top end, [360 Play](/soft-play/leicester/360-play-leicester-family-entertainment-centre-and-party-venue-leicester) is £12.95 off-peak (£13.95 peak) for ages 1–3 and £14.95 (£16.95 peak) for ages 4–12, with adults £6.95 (£7.95 peak) and a £1.99 booking fee. [Parklands Play World](/soft-play/leicester/parklands-play-world-leicester) and [Little Cobblers Play Barn](/soft-play/leicester/little-cobblers-play-barn-leicester) do not publish prices on their own websites, and neither do [Noah's Ark Soft Play Centre](/soft-play/leicester/noah-s-ark-soft-play-centre) or [Sunnyside Adventure](/soft-play/leicester/sunnyside-adventure-leicester) — prices are shown when you book. Prices change, so confirm with the venue before travelling.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "[Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) and [Smallville Roleplay](/soft-play/leicester/smallville-roleplay-leicester) are role-play villages that suit toddlers and pre-schoolers, with 90-minute sessions and no big frame to compete with. [The Hub (Cafe & Soft Play)](/soft-play/leicester/the-hub-cafe-soft-play-leicester) in Syston takes ages 5 and under only and caps sessions at 25 children, and [Little Cobblers Play Barn](/soft-play/leicester/little-cobblers-play-barn-leicester) is for ages 6 months to 7 years. [Jungle Bugs Soft Play](/soft-play/leicester/jungle-bugs-soft-play-leicester) has separate baby and toddler zones alongside its two-storey frame for ages up to 8, and [Mini Mischiefs](/soft-play/leicester/mini-mischiefs) has dedicated baby and toddler areas for ages 0–10.",
          "[Little Dragon's Den Soft Play & Parties](/soft-play/leicester/little-dragon-s-den-soft-play-parties-leicester) runs stay-and-play sessions for pre-schoolers on Monday mornings, and both Wacky Warehouses run a Tots Club for under-5s only on term-time mornings. [Tots Play Blaby, Whetstone & Desford](/soft-play/leicester/tots-play-baby-development-and-toddler-classes-blaby-whetstone-desford-leicester) is not a soft play centre — it runs baby development and toddler classes (baby massage, yoga, signing and sensory play) from birth to age 4, bookable in blocks.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "The cheapest per-child parties are at the Wacky Warehouses: [Bees Knees Wacky Warehouse](/soft-play/leicester/bees-knees-wacky-warehouse-leicester) and [Two Steeples Wacky Warehouse](/soft-play/leicester/two-steeples-wacky-warehouse-leicester) both charge £12 per child, including food, a host and party bags. [Mini Mischiefs](/soft-play/leicester/mini-mischiefs) parties start at £12.95 per child, and [Smallville Roleplay](/soft-play/leicester/smallville-roleplay-leicester) charges £15 per child for a mini party (up to 10 children) or £280 for exclusive hire for 15 children. [360 Play](/soft-play/leicester/360-play-leicester-family-entertainment-centre-and-party-venue-leicester) party bundles are £25 per child on Fridays, Saturdays and Sundays.",
          "For exclusive hire, [Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) is £195, [The Hub (Cafe & Soft Play)](/soft-play/leicester/the-hub-cafe-soft-play-leicester) is £400–£475 for up to 15 children, [Little Cobblers Play Barn](/soft-play/leicester/little-cobblers-play-barn-leicester) is £385 for 15 children, and [Little Dragon's Den Soft Play & Parties](/soft-play/leicester/little-dragon-s-den-soft-play-parties-leicester) is £150 for a 3-hour party. [Varney's Fun Factory](/soft-play/leicester/varney-s-fun-factory-kids-parties-leicestershire-leicester) in South Wigston is party-only: its bouncy castle and slide party is from £249 for up to 25 children, with soft play as an optional extra. [Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) parties start at £22.95 per child, and [Windmill Adventure Play](/soft-play/leicester/windmill-adventure-play-leicester) parties start at £17.95 per child. [Fun Valley](/soft-play/leicester/fun-valley) and [Noah's Ark Soft Play Centre](/soft-play/leicester/noah-s-ark-soft-play-centre) also take party bookings; [Rascal Ranch](/soft-play/leicester/rascal-ranch-leicester) runs three party slots a day (10:30am, 1pm and 3:30pm) with prices on enquiry.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "[Noah's Ark Soft Play Centre](/soft-play/leicester/noah-s-ark-soft-play-centre) in Shepshed keeps Mondays as a dedicated SEN day — call the centre for details. [Mini Mischiefs](/soft-play/leicester/mini-mischiefs) runs a Special Needs morning on the first Sunday of every month, 8:30–9:30am, at £4.50 per child, with exclusive use of the frame for that hour. [Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) runs SEN sessions on Wednesday and Sunday afternoons (4–6pm).",
          "Smaller, calmer venues suit children who find big frames overwhelming: [The Hub (Cafe & Soft Play)](/soft-play/leicester/the-hub-cafe-soft-play-leicester) caps sessions at 25 children and only takes ages 5 and under, [Little Dragon's Den Soft Play & Parties](/soft-play/leicester/little-dragon-s-den-soft-play-parties-leicester) is a small community-centre stay-and-play for pre-schoolers, and [Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) runs a monthly Story Club, a calm 90-minute story and play session for toddlers. What each venue offers varies, so ask the venue what it runs and when.",
        ],
      },
      {
        heading: 'Trampoline parks and bigger kids',
        paragraphs: [
          "[Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) is the city-centre trampoline park: Open Play is £14.95 per person for 90 minutes (ages 4 and over), with a £1.50 online booking fee, and it has a soft play area for under-4s and family play sessions. Ninja Warrior UK Adventure Leicester has closed — its own website now says so — so Boost is the only trampoline park in the city itself.",
          "For older children who have outgrown soft play frames, [Fun Valley](/soft-play/leicester/fun-valley) has a junior ninja climbing course and a climbing wall, [Parklands Play World](/soft-play/leicester/parklands-play-world-leicester) has trampolines built into its four-tier frame, and [Hinckley Leisure Centre](/soft-play/leicester/hinckley-leisure-centre-leicester) has a three-storey soft play for ages up to 12. For a full day out, [Windmill Adventure Play](/soft-play/leicester/windmill-adventure-play-leicester) is the indoor play barn at Windmill Farm Park near Kibworth: farm entry is from £8.95 per person (£11.95 at peak times) and includes the farm, animals and indoor play, with under-2s free — but the farm opens seasonally, so check its website before travelling.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Leicester?',
        answer:
          "The cheapest session we found is the Monday morning stay-and-play at [Little Dragon's Den Soft Play & Parties](/soft-play/leicester/little-dragon-s-den-soft-play-parties-leicester) in Coalville at £3 per person over 12 months. For a standard child ticket, [Rascal Ranch](/soft-play/leicester/rascal-ranch-leicester) starts at £5 and [Jungle Bugs Soft Play](/soft-play/leicester/jungle-bugs-soft-play-leicester) is £5 for ages 2 and over, while the Wacky Warehouses run a term-time Tots Club at £4.50 per child and [Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) charges £5 per child on Fiver Fridays.",
      },
      {
        question: 'Where can I take a baby or toddler to soft play near Leicester?',
        answer:
          "[Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) and [Smallville Roleplay](/soft-play/leicester/smallville-roleplay-leicester) are role-play villages for toddlers and pre-schoolers, [The Hub (Cafe & Soft Play)](/soft-play/leicester/the-hub-cafe-soft-play-leicester) takes ages 5 and under only, and [Little Cobblers Play Barn](/soft-play/leicester/little-cobblers-play-barn-leicester) is for ages 6 months to 7 years. [Jungle Bugs Soft Play](/soft-play/leicester/jungle-bugs-soft-play-leicester) and [Mini Mischiefs](/soft-play/leicester/mini-mischiefs) both have separate baby and toddler zones, and the Wacky Warehouses run under-5s-only Tots Clubs on term-time mornings.",
      },
      {
        question: 'Which soft play near Leicester opens latest?',
        answer:
          "[Bees Knees Wacky Warehouse](/soft-play/leicester/bees-knees-wacky-warehouse-leicester) stays open until 8pm on Fridays and Saturdays (9am–7pm other days, last admission an hour before closing). [Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) is open until 7pm every day, and [Hinckley Leisure Centre](/soft-play/leicester/hinckley-leisure-centre-leicester) soft play runs until 7pm on weekdays. Most other venues close between 4pm and 6pm.",
      },
      {
        question: 'Is there SEN-friendly soft play in Leicester?',
        answer:
          "[Noah's Ark Soft Play Centre](/soft-play/leicester/noah-s-ark-soft-play-centre) keeps Mondays as a dedicated SEN day, and [Mini Mischiefs](/soft-play/leicester/mini-mischiefs) runs a Special Needs morning on the first Sunday of each month (8:30–9:30am, £4.50 per child). [Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) runs SEN sessions on Wednesday and Sunday afternoons. Smaller venues such as [The Hub (Cafe & Soft Play)](/soft-play/leicester/the-hub-cafe-soft-play-leicester), which caps sessions at 25 children, are calmer than the big frames.",
      },
      {
        question: 'Where can I have a soft play party in Leicester?',
        answer:
          "The cheapest per-child parties are £12 at [Bees Knees Wacky Warehouse](/soft-play/leicester/bees-knees-wacky-warehouse-leicester) and [Two Steeples Wacky Warehouse](/soft-play/leicester/two-steeples-wacky-warehouse-leicester), and from £12.95 at [Mini Mischiefs](/soft-play/leicester/mini-mischiefs). [Smallville Roleplay](/soft-play/leicester/smallville-roleplay-leicester) charges £15 per child for a mini party or £280 for exclusive hire, and [360 Play](/soft-play/leicester/360-play-leicester-family-entertainment-centre-and-party-venue-leicester) is £25 per child at weekends. [Varney's Fun Factory](/soft-play/leicester/varney-s-fun-factory-kids-parties-leicestershire-leicester) in South Wigston is party-only, from £249 for up to 25 children.",
      },
      {
        question: 'Where are the trampoline parks near Leicester?',
        answer:
          "[Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) on St George Street is the trampoline park in the city centre: Open Play is £14.95 per person for 90 minutes. Ninja Warrior UK Adventure Leicester has closed. [Fun Valley](/soft-play/leicester/fun-valley) has a junior ninja climbing course rather than trampolines, and [Parklands Play World](/soft-play/leicester/parklands-play-world-leicester) has trampolines built into its soft play frame.",
      },
      {
        question: 'Is there soft play in Leicester city centre?',
        answer:
          "The city centre has [Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) on St George Street; Ninja Warrior UK Adventure at St Georges Retail Park has closed. The nearest soft play frames are [Rascal Ranch](/soft-play/leicester/rascal-ranch-leicester) and [Fun Valley](/soft-play/leicester/fun-valley) to the north-east; Rascal Ranch is open 10am–6pm daily and Fun Valley 10am–6pm Tuesday to Sunday in term time.",
      },
    ],
  },
  norwich: {
    // Prices, hours, ages, toddler/SEN/party details read from each venue's own
    // website on 3 December 2026 (see verification notes). No published general
    // admission price could be found for Hyper Centre, Little Stars Norfolk or
    // Townies, and Planet Zoom's prices are dynamic via its booking system, so
    // none is quoted for them. Explorers' £16 party price comes from a listings
    // site, not its own website, and is flagged [VERIFY]. Tots Town's own pages
    // disagree on the child price (£8.95 on its times & prices page, £7.95 on one
    // booking page); £8.95 is quoted. Gravity's own site now lists Open Jump at
    // £15 and SEN at £8, higher than older prices still shown on third-party
    // sites. Hyper Centre's own site shows 9am–5pm while third-party listings
    // say Monday closed and 9am–3pm on weekdays; no hours are quoted for it.
    // Bishy Barnabees is a soft play hire business for weddings and events, not
    // a drop-in centre, so it is not named as a venue. Adventure Island Play
    // Park's domain now serves gambling spam, so it is not named or linked.
    // Funfort Kids Play Area is listed at the same Salhouse Road address as The
    // Racecourse pub's soft play and is not named as a separate venue [VERIFY].
    // Stompers, JR's Bowling & American Diner and Rossis Leisure are the same
    // North Walsham site (JR's Stomp Dine Strike), named once as Stompers.
    // Namco Funscape, MB's Amusements, Richardson's Family Entertainment
    // Centres, Strikes Bowl and the Haven Caister holiday park are arcades,
    // bowling or holiday parks with no soft play of their own and are not named
    // as venues, and the leisure centres (Dereham, Wymondham, Long Stratton,
    // Burgh Hall, Marina) are not named as soft play venues either. Dinomite is
    // the indoor soft play inside ROARR! dinosaur park, named as a day out only.
    // The Wonder Wood is in Watton (IP25), not Norwich. Pettitts is seasonal:
    // its 2026 season ended 1 November 2026. Title kept: Norwich has a "near
    // me" override from the 12 Nov title comparison.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'ipswich', label: 'Ipswich' },
      { slug: 'cambridge', label: 'Cambridge' },
    ],
    sections: [
      {
        heading: 'Soft play in Norwich: where it is',
        paragraphs: [
          "In Norwich itself, [Explorers Soft Play](/soft-play/norwich/explorers-soft-play) is at the YMCA on Aylsham Road (NR3) and [Ragged Rascals](/soft-play/norwich/ragged-rascals) is at Harford Community Centre (NR4). [Gravity Active](/soft-play/norwich/gravity-active-norwich) is at Riverside (NR1) and [High Altitude Trampoline Park](/soft-play/norwich/high-altitude-trampoline-park) is on Whiffler Road (NR3). The highest-rated venues we list are [Little Stars Norfolk](/soft-play/norwich/little-stars-norfolk) at 5.0 from 23 reviews, [Bugs Play Cafe](/soft-play/norwich/bugs-play-cafe) at 4.8 from 119 and [Pensthorpe](/soft-play/norwich/pensthorpe) at 4.7 from 1,799. The most-reviewed are [Pettitts Animal Adventure Park](/soft-play/norwich/pettitts-animal-adventure-park-norwich) (4.5 from 2,326 reviews), Pensthorpe and Gravity Active (4.3 from 1,502).",
          "Just outside the city are [Hyper Centre Soft Play](/soft-play/norwich/hyper-centre-soft-play) at Horsford (NR10), [The Playbarn](/soft-play/norwich/the-playbarn) near Poringland (NR14), [Tots Town](/soft-play/norwich/tots-town-childrens-roleplay-centre), a role-play centre in Hethersett (NR9), and [Jump For Joy](/soft-play/norwich/jump-for-joy-norwich) at Rackheath (NR13). Wymondham has [Jolly Junction](/soft-play/norwich/jolly-junction-soft-play-centre) and Little Stars Norfolk, Dereham has [Planet Zoom](/soft-play/norwich/planet-zoom) at Strikes Bowl, North Walsham has [Stompers](/soft-play/norwich/stompers), and near Fakenham, [Hootz House](/soft-play/norwich/hootz-house) is the indoor play barn at Pensthorpe. In Watton, [The Wonder Wood](/soft-play/norwich/the-wonder-wood) is on Norwich Road.",
          "On the coast, Great Yarmouth has [Neon Adventure Park](/soft-play/norwich/neon-adventure-park-softplay) and [Jump Warehouse](/soft-play/norwich/jump-warehouse-great-yamouth-norwich), and Hemsby has [Townies Indoor Play](/soft-play/norwich/townies-indoor-play). Over the border in Suffolk, Lowestoft has [Dinky Town](/soft-play/norwich/dinky-town) at Oulton Broad, and Bungay has Bugs Play Cafe. For Ipswich, see [soft play in Ipswich](/soft-play/ipswich); for Cambridge, see [soft play in Cambridge](/soft-play/cambridge).",
        ],
      },
      {
        heading: 'Prices: what a session costs',
        paragraphs: [
          "The cheapest play we found is at [Ragged Rascals](/soft-play/norwich/ragged-rascals): £2 per child (£1 for community card holders) for its Monday and Friday morning stay-and-play sessions. [Jump For Joy](/soft-play/norwich/jump-for-joy-norwich) is £6.50 for children aged 2–10, £3.95 for ages 6–23 months, with under-6-months free and adults £2. [Stompers](/soft-play/norwich/stompers) in North Walsham is £6.50 for ages 2–12 and £4.50 for ages 6–23 months off-peak (Monday–Friday in term time), rising to £7.50 and £5.50 at peak, with adults £1.75 off-peak and £1.95 at peak, and under-6-months free. [Explorers Soft Play](/soft-play/norwich/explorers-soft-play) is £6.75 for over-4s, £5.75 for under-4s and £3 for under-1s, with play capped at 90 minutes at peak times.",
          "[Jolly Junction](/soft-play/norwich/jolly-junction-soft-play-centre) in Wymondham is £7.75 for children over 1 year and £1.50 for under-1s, with adults free, and its weekday Teatime Playtime deal is £8.79 including a kids meal after 3pm. [The Playbarn](/soft-play/norwich/the-playbarn) is £10 for under-7s and £6 for crawlers, with adults free. [Neon Adventure Park](/soft-play/norwich/neon-adventure-park-softplay) in Great Yarmouth is £8.95 for ages 2–12 and £4.95 for under-2s off-peak (£9.95 and £5.95 at peak), with adults £1 off-peak and £2 at peak, under-6-months free and a £1.50 booking fee, for two-hour sessions.",
          "The role-play centres charge per session: [Tots Town](/soft-play/norwich/tots-town-childrens-roleplay-centre) is £8.95 per child for a 60-minute session, with adults £3.50 and pre-walkers free with a sibling, and [Dinky Town](/soft-play/norwich/dinky-town) in Lowestoft is £8 per child including two free adults, with non-walkers £1. [Bugs Play Cafe](/soft-play/norwich/bugs-play-cafe) in Bungay is £10 for ages 2 and over, £8.25 for ages 13–23 months and £4.25 for ages 6–12 months, including one adult, with under-6-months free and no time limit. [The Wonder Wood](/soft-play/norwich/the-wonder-wood) in Watton is £7.75 for ages 2 and over and £5.25 for ages 6 months to 2 years, with adults free and under-6-months free. The trampoline parks charge more: [Gravity Active](/soft-play/norwich/gravity-active-norwich) Open Jump is £15 for one hour and [High Altitude Trampoline Park](/soft-play/norwich/high-altitude-trampoline-park) is £10.95 per person per hour on its afternoon deal (normally £12.95), while [Jump Warehouse](/soft-play/norwich/jump-warehouse-great-yamouth-norwich) sessions start from £10. We could not find published general admission prices for Hyper Centre, Little Stars Norfolk or Townies, and Planet Zoom's prices are set by its booking system, so check with them directly. Prices as published on each venue's own website on 3 December 2026, except where noted.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Norwich is well served for under-5s. [Little Stars Norfolk](/soft-play/norwich/little-stars-norfolk) in Wymondham is for children from birth to age 5, with 90-minute sessions, a baby room and sensory play, open Monday to Friday 9:30am–4:30pm. [Tots Town](/soft-play/norwich/tots-town-childrens-roleplay-centre) in Hethersett is a role-play centre for walking-age children up to around 7, with fixed 60-minute sessions that must be booked in advance. [Dinky Town](/soft-play/norwich/dinky-town) in Lowestoft is a role-play town with jungle soft play for ages 1 to around 6 or 7, with a cosy play space for non-walkers.",
          "[Bugs Play Cafe](/soft-play/norwich/bugs-play-cafe) in Bungay is designed for babies, toddlers and children up to age 7, with indoor and outdoor play and no time limit. [The Playbarn](/soft-play/norwich/the-playbarn) near Poringland is for children aged 7 and under. [Jump For Joy](/soft-play/norwich/jump-for-joy-norwich) in Rackheath takes ages 6 months to 10 years, with a dedicated under-4s play area, and runs a Baby Club for under-2s on Thursday afternoons, 12:30–2pm. [Gravity Active](/soft-play/norwich/gravity-active-norwich) runs Parent and Toddler sessions for ages 18 months to under 5 at £5 per person, and [Jump Warehouse](/soft-play/norwich/jump-warehouse-great-yamouth-norwich) in Great Yarmouth runs Parent and Toddler sessions for under-5s, with one parent jumping free per under-5. [Stompers](/soft-play/norwich/stompers) has a separate zone for the littlest children, [Neon Adventure Park](/soft-play/norwich/neon-adventure-park-softplay) has designated toddler areas, and [Hootz House](/soft-play/norwich/hootz-house) at Pensthorpe has an Owlet Zone for under-3s.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "The cheapest per-child parties are at [Jolly Junction](/soft-play/norwich/jolly-junction-soft-play-centre) in Wymondham, from £13.75 per child at weekends (£15.75 with hot food) and from £9.95 for after-school parties, with private hire at £100 for up to 70 children. [Dinky Town](/soft-play/norwich/dinky-town) toddler parties are £15 per child for 90 minutes of play and food, and exclusive hire is £275 for up to 15 children. [Stompers](/soft-play/norwich/stompers) parties start at £16.50 per child, with the Ultimate Stomp, Strike and Dine party at £17.90. [Neon Adventure Park](/soft-play/norwich/neon-adventure-park-softplay) parties are £16.95 per child for a minimum of 10 children, including 90 minutes of play, a party room and a hot food buffet.",
          "[Explorers Soft Play](/soft-play/norwich/explorers-soft-play) runs two-hour parties including food, drink and party bags, on Mondays to Fridays at 2pm and Saturdays and Sundays at 10am and 2pm; a listings site quotes £16 per child. [High Altitude Trampoline Park](/soft-play/norwich/high-altitude-trampoline-park) Classic parties start from £17.95 per person on term-time weekdays (£21 at weekends and holidays), with toddler parties at £13.99 per toddler and exclusive hire from £23.50 per person. [Gravity Active](/soft-play/norwich/gravity-active-norwich) parties start from £18.95 per person, with its Ultimate Jump Party at £28.95. [Jump Warehouse](/soft-play/norwich/jump-warehouse-great-yamouth-norwich) parties start from £12.95 per person. [Bugs Play Cafe](/soft-play/norwich/bugs-play-cafe) offers two hours of private hire for £260 for 10–15 children, with extra children at £7.50 each. [The Wonder Wood](/soft-play/norwich/the-wonder-wood) parties start from £14 per child, with exclusive hire at £250 for 16 children. [Pensthorpe](/soft-play/norwich/pensthorpe) runs Little Owl parties in Hootz House at £22.95 per child aged 3–15 and £12.95 for under-3s, for a minimum of 10 children. [Tots Town](/soft-play/norwich/tots-town-childrens-roleplay-centre) offers exclusive hire from £145, [Planet Zoom](/soft-play/norwich/planet-zoom) in Dereham offers four party packages including exclusive hire of its soft play, and [Ragged Rascals](/soft-play/norwich/ragged-rascals) offers party hire — ask each of them for current prices.",
        ],
      },
      {
        heading: 'SEN-friendly and quieter sessions',
        paragraphs: [
          "None of the venues we list under Norwich is marked SEN-friendly in our listings, but several run dedicated sessions. [Gravity Active](/soft-play/norwich/gravity-active-norwich) runs SEN sessions at £8 per session, with the whole park made exclusively available at a lower intensity, slower pace and less noise. [Jump Warehouse](/soft-play/norwich/jump-warehouse-great-yamouth-norwich) in Great Yarmouth runs SEN sessions every Thursday at 2pm and Saturday at 4pm. [Pensthorpe](/soft-play/norwich/pensthorpe) runs Messy Mornings in Hootz House every Monday to Friday in term time, 10am–12 noon, for ages 6 months to 5 years, included in the day ticket price. [Stompers](/soft-play/norwich/stompers) outdoor STOMP OUT area includes sensory play and equipment for children with additional needs.",
          "Smaller, calmer venues suit children who find big frames overwhelming: [Little Stars Norfolk](/soft-play/norwich/little-stars-norfolk) describes itself as a calm, friendly space for birth to age 5, [Tots Town](/soft-play/norwich/tots-town-childrens-roleplay-centre) runs fixed 60-minute sessions that are normally booked in advance, and [Bugs Play Cafe](/soft-play/norwich/bugs-play-cafe) monitors numbers so the space stays comfortable. Session times change, so ask each venue what is running and when.",
        ],
      },
      {
        heading: 'Older children: trampolines and days out',
        paragraphs: [
          "Most of Norwich's soft play frames top out at around age 10 to 12 — Explorers and Jolly Junction both have a height limit of about 147–148cm, and Stompers the same. For older children, [Gravity Active](/soft-play/norwich/gravity-active-norwich) at Riverside is the city-centre trampoline park: Open Jump is £15 for one hour, with climbing on Gravity Rocks, a Climb & Jump combo and an After School Deal of two hours for £12.50 on Mondays to Wednesdays, 4–6pm. [High Altitude Trampoline Park](/soft-play/norwich/high-altitude-trampoline-park) on Whiffler Road has trampolines, inflatables and airbags, plus a mini soft play area, with a £9.95 deal on Thursday mornings and Friday lunchtimes that includes three hours of bounce and lunch. [Jump Warehouse](/soft-play/norwich/jump-warehouse-great-yamouth-norwich) in Great Yarmouth combines trampolines with a soft play frame and an Imagination Village, with sessions from £10, bookable online only.",
          "For a longer day, [Hootz House](/soft-play/norwich/hootz-house) at [Pensthorpe](/soft-play/norwich/pensthorpe) near Fakenham is included in park admission, with pre-bookable play slots at 10am, 11:30am, 1pm, 2:15pm and 3:30pm — but prices vary by season, so check before travelling. [Pettitts Animal Adventure Park](/soft-play/norwich/pettitts-animal-adventure-park-norwich) east of the city is a full day out with animals, rides and play areas; it is seasonal, its 2026 season ended on 1 November 2026, and online tickets were £20.45 per adult and £19.45 per child aged 2–15. [Dinomite Indoor Adventure Play](/soft-play/norwich/dinomite-indoor-adventure-play) is the indoor soft play inside ROARR! dinosaur park, included in park admission for under-12s.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play near Norwich?',
        answer:
          "The cheapest play we found is Ragged Rascals at Harford Community Centre: £2 per child (£1 for community card holders) for its Monday and Friday morning stay-and-play sessions, 10–11:30am. For a standard soft play frame, Stompers in North Walsham is £6.50 per child off-peak and Jump For Joy in Rackheath is £6.50 for ages 2–10, while Explorers Soft Play at the YMCA is £6.75 for over-4s. Prices as published on the venues' own websites on 3 December 2026.",
      },
      {
        question: 'Which soft play near Norwich is best for toddlers?',
        answer:
          "Little Stars Norfolk in Wymondham is for children from birth to age 5, with a baby room and sensory play. Tots Town in Hethersett is a role-play centre for walking-age children up to around 7, and Dinky Town in Lowestoft is a role-play town with jungle soft play for ages 1 to around 6 or 7, with a space for non-walkers. Bugs Play Cafe in Bungay is designed for babies, toddlers and children up to age 7, The Playbarn near Poringland is for under-7s, and Jump For Joy in Rackheath has a dedicated under-4s area and a Baby Club for under-2s on Thursday afternoons.",
      },
      {
        question: 'Is there SEN-friendly soft play near Norwich?',
        answer:
          "None of the venues we list is marked SEN-friendly, but several run dedicated sessions. Gravity Active at Riverside runs SEN sessions at £8 per session, with the whole park exclusively available at a lower intensity and less noise. Jump Warehouse in Great Yarmouth runs SEN sessions every Thursday at 2pm and Saturday at 4pm. Pensthorpe runs Messy Mornings in Hootz House every Monday to Friday in term time, 10am–12 noon, for ages 6 months to 5 years. Ask each venue for current times.",
      },
      {
        question: 'Where can I have a soft play party near Norwich?',
        answer:
          "Jolly Junction in Wymondham is cheapest, from £13.75 per child at weekends and from £9.95 for after-school parties, with private hire at £100 for up to 70 children. Dinky Town toddler parties are £15 per child, Stompers parties start at £16.50, Neon Adventure Park parties are £16.95 per child, and High Altitude Classic parties start from £17.95 per person on term-time weekdays. Gravity Active parties start from £18.95 per person and Jump Warehouse parties from £12.95 per person. Bugs Play Cafe offers two hours of private hire for £260 for 10–15 children. Prices as published on 3 December 2026.",
      },
      {
        question: 'Is there a trampoline park in Norwich?',
        answer:
          "Yes, two. Gravity Active at Riverside Entertainment Centre has Open Jump at £15 for one hour, plus climbing, and is open until 8pm every day. High Altitude Trampoline Park on Whiffler Road has trampolines, inflatables and airbags, with a £9.95 deal on Thursday mornings and Friday lunchtimes that includes three hours of bounce and lunch, and £10.95 per person per hour on its afternoon deal. On the coast, Jump Warehouse in Great Yarmouth combines trampolines with soft play, with sessions from £10.",
      },
      {
        question: 'Which soft play near Norwich opens latest?',
        answer:
          "Gravity Active at Riverside stays open latest, until 8pm every day. Jolly Junction in Wymondham and Neon Adventure Park in Great Yarmouth are both open until 5:30pm, and Stompers in North Walsham is open until 6pm. Most of the under-5s play cafés close by 2:30pm or 3pm, so check hours before you go.",
      },
      {
        question: 'Is there soft play on the Norfolk coast?',
        answer:
          "Yes. Great Yarmouth has Neon Adventure Park Softplay, open 9:30am–5:30pm daily with two-hour sessions, and Jump Warehouse, a trampoline park with a soft play frame and an Imagination Village, bookable online only. Hemsby has Townies Indoor Play, a role-play and soft play centre for children up to age 7. North Walsham has Stompers, with indoor and outdoor play, and Lowestoft has Dinky Town at Oulton Broad.",
      },
    ],
  },
  barnsley: {
    // Prices, hours, ages, toddler/SEN/party details read from each venue's own
    // website on 3 December 2026 (see verification notes). No published general
    // admission price could be found for Playgroots, The Play Village, Tots
    // Explore, Play Valley Rotherham or Jelly Beans, so none is quoted for them.
    // Playmania's own entry-prices page lists no prices, so its admission prices
    // are quoted from kidify and flagged [VERIFY]. Be Our Guest Yorkshire is a
    // day nursery whose play café is closed for renovation, so it is not named
    // as a soft play venue. Elsecar Heritage Centre, Elsecar Park, Superbowl UK
    // and Minsthorpe Leisure Centre have no soft play of their own and are not
    // named as venues. Jungle Monkeys is in Deepcar, Sheffield (S36) and is
    // named as a Sheffield venue, not a Barnsley one.
    // Title kept: Barnsley is a benchmark hub in the 12 Nov title comparison.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'sheffield', label: 'Sheffield' },
      { slug: 'doncaster', label: 'Doncaster' },
      { slug: 'huddersfield', label: 'Huddersfield' },
    ],
    sections: [
      {
        heading: 'Soft play in Barnsley: where it is',
        paragraphs: [
          "Barnsley's soft play is spread between the town centre and the villages around it, rather than clustered in one place. In the town centre, [Adventure Reef](/soft-play/barnsley/adventure-reef) is inside the Metrodome Leisure Complex on Queens Road, and [Playgroots Adventure Cafe Barnsley](/soft-play/barnsley/playgroots-adventure-cafe) is on Meadow Street — both are for younger children, Adventure Reef for ages 0–14 and Playgroots for ages 0–6. Just north of the centre, in Barugh Green, [Chestnut Tree Wacky Warehouse](/soft-play/barnsley/chestnut-tree-wacky-warehouse-barnsley) is at the Chestnut Tree pub on Claycliffe Road, and [SOAR Trampoline Park Barnsley](/soft-play/barnsley/soar-trampoline-park) is on Cannon Way. [The Play Village](/soft-play/barnsley/the-play-village) is at Mapplewell Business Park, and [Tots Explore Play Cafe and Play Area](/soft-play/barnsley/tots-explore-play-cafe-and-play-area-barnsley) is at Shafton Community Centre, near Wombwell.",
          "South of the town, [Playmania Barnsley](/soft-play/barnsley/playmania) sits inside Elsecar Heritage Centre at Elsecar, and [Cannon Hall Farm](/soft-play/barnsley/cannon-hall-farm) is at Cawthorne, with its own indoor soft play included in farm admission. The highest-rated venues we list are Tots Explore at 5.0 from 31 reviews, Chestnut Tree Wacky Warehouse at 4.8 from 358 reviews and [Jungle Monkeys](/soft-play/barnsley/jungle-monkeys) at 4.8 from 117 reviews — though Jungle Monkeys is in Deepcar, Sheffield (S36), not Barnsley itself. [NovaCity Barnsley](/soft-play/barnsley/novacity-barnsley) on Peel Parade is a parkour and trampoline centre with a soft play area, aimed at older children rather than toddlers.",
          "The rest of this page covers the towns around Barnsley. In Rotherham there is [Play Valley Rotherham](/soft-play/barnsley/play-valley-rotherham-soft-play-centre-kids-parties) at Wath upon Dearne, [Marquis Wacky Warehouse](/soft-play/barnsley/marquis-wacky-warehouse) at Low Stubbin and [The Play House & Cafe Thurnscoe](/soft-play/barnsley/the-play-house-cafe-thurnscoe) at Thurnscoe. Towards Wakefield there is [The Secret Garden](/soft-play/barnsley/the-secret-garden) at Horbury, [Rainbow Playrooms](/soft-play/barnsley/rainbow-playrooms-barnsley) in Wakefield city centre and [Walnut Tree Wacky Warehouse](/soft-play/barnsley/walnut-tree-wacky-warehouse), while [Hemsworth Waterpark & Playworld](/soft-play/barnsley/hemsworth-waterpark-playworld-barnsley) is an outdoor adventure playground at Kinsley. In Denby Dale, near Huddersfield, there is [Jelly Beans under 5's](/soft-play/barnsley/jelly-beans-under-5-s-barnsley) and [Leapfrogs Playgym Ltd](/soft-play/barnsley/leapfrogs-playgym-ltd-barnsley) at Skelmanthorpe. For Sheffield, see [soft play in Sheffield](/soft-play/sheffield); for Doncaster, see [soft play in Doncaster](/soft-play/doncaster); and for Huddersfield, see [soft play in Huddersfield](/soft-play/huddersfield).",
        ],
      },
      {
        heading: 'Prices: what a session costs',
        paragraphs: [
          "The cheapest published child price we found is the Wacky Warehouse Tots Club: £4.50 per child at [Chestnut Tree Wacky Warehouse](/soft-play/barnsley/chestnut-tree-wacky-warehouse-barnsley) and [Marquis Wacky Warehouse](/soft-play/barnsley/marquis-wacky-warehouse), 9am–3pm on term-time weekdays for under-5s. General admission at both is £6 per child, with adults and under-12-months free. [Adventure Reef](/soft-play/barnsley/adventure-reef) charges £8 per child aged 4–14, £6 for toddlers aged 1–3 and £3 for under-1s, with under-6-months free. [Jungle Monkeys](/soft-play/barnsley/jungle-monkeys) in Deepcar charges £5.95 for ages 1–6 and £1.50 for under-1s for two hours of play, with adults free and under-6-months free with a paying sibling.",
          "[Playmania Barnsley](/soft-play/barnsley/playmania) charges £3.45 for ages 0–11 months (under-6-months free with a paying sibling), £6.45 for ages 1–3 and £7.45 for ages 4–11, with adults at £1.50 — though these prices come from a listings site, as Playmania's own prices page currently shows no prices. [The Secret Garden](/soft-play/barnsley/the-secret-garden) at Horbury charges £7.20 for ages 1–9 and £3.25 for up to 12 months, with the first adult free and additional adults at £2.75; its Play & Eat deal (play session plus a children's meal) is £9.25 on term-time weekdays. [Cannon Hall Farm](/soft-play/barnsley/cannon-hall-farm) is £7.95 per person on weekdays and £12.95 at weekends and in school holidays, with under-2s free and tickets from £5 depending on arrival time — that covers the whole farm, including the soft play. [Hemsworth Waterpark & Playworld](/soft-play/barnsley/hemsworth-waterpark-playworld-barnsley) is £3 per child for its outdoor adventure playground, open weekends and school holidays in season. We could not find published general admission prices for Playgroots, The Play Village, Tots Explore, Play Valley Rotherham or Jelly Beans, so check with them directly. Prices as published on each venue's own website on 3 December 2026, except where noted.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Barnsley is well served for under-5s. [Playgroots Adventure Cafe Barnsley](/soft-play/barnsley/playgroots-adventure-cafe) is built for ages 0–6, with soft play, role play and a baby area, and runs bookable morning and lunchtime sessions on Tuesdays to Fridays. [Tots Explore Play Cafe and Play Area](/soft-play/barnsley/tots-explore-play-cafe-and-play-area-barnsley) is an under-5s play café at Shafton, open Monday to Friday 9:15am–2:30pm, with Sensory Tots classes for ages 3–18 months on Monday mornings. [The Play Village](/soft-play/barnsley/the-play-village) at Mapplewell is for ages 0–8 and is open weekday mornings, 9:30am–2:30pm, closed at weekends.",
          "[Adventure Reef](/soft-play/barnsley/adventure-reef) has a dedicated exploration area for ages 0–5 alongside its main frame for ages 5–12, and says it is breastfeeding and bottle-feeding friendly, with high chairs and baby changing. [Playmania Barnsley](/soft-play/barnsley/playmania) has a separate under-3s two-tier frame and an over-3s three-tier frame, for ages up to around 11. [Jungle Monkeys](/soft-play/barnsley/jungle-monkeys) in Deepcar is for ages 0–6 only, with a designated baby area for under-1s, and [The Play House & Cafe Thurnscoe](/soft-play/barnsley/the-play-house-cafe-thurnscoe) is for ages 5 and under, with Alfie's Corner for pre-crawlers, a Toddler Jungle for under-2s and a role-play village. In Denby Dale, [Jelly Beans under 5's](/soft-play/barnsley/jelly-beans-under-5-s-barnsley) is for under-5s only, with a soft play frame, ball pool, bouncy castle and ride-ons, and in Wakefield [Rainbow Playrooms](/soft-play/barnsley/rainbow-playrooms-barnsley) is a Montessori-inspired playroom for ages 0–7 with baby-only sessions.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "[Playmania Barnsley](/soft-play/barnsley/playmania) is the most party-focused venue in Barnsley itself: its Play Party is £12.95 per child (minimum 12) for two hours including a party host, boxed meal, 30 minutes in a party room and a free return play pass for the birthday child, with Disco, Character and Football party options from £14.95 to £17.95 per child, and private hire from £325. [Chestnut Tree Wacky Warehouse](/soft-play/barnsley/chestnut-tree-wacky-warehouse-barnsley) and [Marquis Wacky Warehouse](/soft-play/barnsley/marquis-wacky-warehouse) both charge £12 per child for a party with play, food, party bags and a host. [Adventure Reef](/soft-play/barnsley/adventure-reef) parties are £12.99 off-peak and £15.99 at peak, for a minimum of 12 and maximum of 20 children, with 90 minutes of play.",
          "[Playgroots Adventure Cafe Barnsley](/soft-play/barnsley/playgroots-adventure-cafe) parties start from £220 for up to 16 children, with two hours of exclusive play, a cold picnic buffet, a bubble disco and table decoration; extra children are £12 each and a mascot visit is £30. [Tots Explore Play Cafe and Play Area](/soft-play/barnsley/tots-explore-play-cafe-and-play-area-barnsley) offers exclusive use of the play café from £12 per head for its standard party, £14 for messy play and £15 for games or craft packages. In Rotherham, [Play Valley Rotherham](/soft-play/barnsley/play-valley-rotherham-soft-play-centre-kids-parties) parties start from £13 per person for its two-hour Super Play Party, with Glow parties from £14 and Laser parties at £19.95 per person, and exclusive venue hire from £375. [The Secret Garden](/soft-play/barnsley/the-secret-garden) at Horbury offers exclusive-use parties at £295 plus £14.95 per child. [The Play Village](/soft-play/barnsley/the-play-village) and [Jelly Beans under 5's](/soft-play/barnsley/jelly-beans-under-5-s-barnsley) also take party bookings; ask them for current prices.",
        ],
      },
      {
        heading: 'SEN-friendly and quieter sessions',
        paragraphs: [
          "None of the 26 venues we list under Barnsley is marked SEN-friendly in our listings, but several run quieter sessions. [Play Valley Rotherham](/soft-play/barnsley/play-valley-rotherham-soft-play-centre-kids-parties) runs SEN sessions with reduced capacity, no music and ear defenders to borrow, at £8 per child with parents and carers free; its next session is a SEN Christmas PJ Party on 22 December, 4:30–6:30pm. [Jelly Beans under 5's](/soft-play/barnsley/jelly-beans-under-5-s-barnsley) in Denby Dale runs quieter sessions every Friday from 9am to 10am for under-5s with additional needs — just turn up, no booking needed.",
          "[Adventure Reef](/soft-play/barnsley/adventure-reef) has a sensory play area and a Chill Out Zone aimed at pre-teens aged 8 and over, though it does not advertise a dedicated SEN session. [NovaCity Barnsley](/soft-play/barnsley/novacity-barnsley) lists a SEND session on Sundays from 10am to 11am. Session times change, so ask each venue what is running and when.",
        ],
      },
      {
        heading: 'Older children: trampolines, parkour and days out',
        paragraphs: [
          "Most of Barnsley's soft play frames top out at age 10 to 12 — Play Valley Rotherham goes up to 12, Adventure Reef to 14 and Playmania to around 11. For older children, [SOAR Trampoline Park Barnsley](/soft-play/barnsley/soar-trampoline-park) in Barugh Green is the main option: Open Jump is £13.50 for one hour or £20 for two hours for ages 4 and over, with a main arena, airbag, dodgeball, battle beam and Wipeout, plus Mini SOARers sessions for ages 2–4 at £5. It is closed on Mondays and Tuesdays in term time. [NovaCity Barnsley](/soft-play/barnsley/novacity-barnsley) on Peel Parade has a trampoline park, a bespoke parkour park, a sprung floor and a soft play area, with open sessions at £11 for one hour or £15 for two hours; its trampoline page quotes £8 for one hour and £10 for two, so confirm before booking.",
          "For a longer day, [Cannon Hall Farm](/soft-play/barnsley/cannon-hall-farm) at Cawthorne includes indoor and outdoor play areas, a reptile house, tractor rides and animal talks in its farm admission, and is open daily 10am–6pm except Christmas Day and Boxing Day. The Metrodome's [Barnsley Metrodome Waterpark (Calypso Cove)](/soft-play/barnsley/barnsley-metrodome-waterpark-calypso-cove) is on the same site as Adventure Reef for a combined visit, and [Hemsworth Waterpark & Playworld](/soft-play/barnsley/hemsworth-waterpark-playworld-barnsley) at Kinsley is a lakeside park with pedalos, a beach and an outdoor adventure playground — but it is seasonal and weather-dependent, so phone before travelling in winter.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Barnsley?',
        answer:
          "The cheapest published child price we found is the Wacky Warehouse Tots Club at Chestnut Tree in Barugh Green and Marquis in Rotherham: £4.50 per child, 9am–3pm on term-time weekdays for under-5s, with adults and under-12-months free. General admission at both is £6 per child. Adventure Reef charges £3 for under-1s (under-6-months free) and £6 for toddlers aged 1–3. Prices as published on the venues' own websites on 3 December 2026.",
      },
      {
        question: 'Which soft play in Barnsley is best for toddlers?',
        answer:
          "Playgroots Adventure Cafe in the town centre is built for ages 0–6 with soft play, role play and a baby area. Tots Explore at Shafton is an under-5s play café, and The Play Village at Mapplewell is for ages 0–8. Adventure Reef has a dedicated area for ages 0–5, Playmania has a separate under-3s frame, and Jungle Monkeys in Deepcar is for ages 0–6 only with a baby area for under-1s. The Play House & Cafe at Thurnscoe is for ages 5 and under, with a pre-crawler corner and a toddler area.",
      },
      {
        question: 'Is there SEN-friendly soft play in Barnsley?',
        answer:
          "None of the venues we list is marked SEN-friendly, but several run quieter sessions. Play Valley Rotherham runs SEN sessions with reduced capacity, no music and ear defenders to borrow, at £8 per child with carers free. Jelly Beans in Denby Dale runs quieter sessions every Friday 9–10am for under-5s with additional needs. Adventure Reef has a sensory play area and a Chill Out Zone for ages 8 and over, and NovaCity Barnsley lists a SEND session on Sundays 10–11am. Ask each venue for current times.",
      },
      {
        question: 'Where can I have a soft play party in Barnsley?',
        answer:
          "Playmania at Elsecar is the most party-focused, with its Play Party at £12.95 per child (minimum 12) and Disco, Character and Football options from £14.95. Chestnut Tree and Marquis Wacky Warehouses both charge £12 per child, Adventure Reef parties are £12.99 off-peak and £15.99 at peak, and Playgroots parties start from £220 for up to 16 children. Tots Explore offers exclusive use from £12 per head, and Play Valley Rotherham parties start from £13 per person. Prices as published on 3 December 2026.",
      },
      {
        question: 'Is there a trampoline park in Barnsley?',
        answer:
          "Yes. SOAR Trampoline Park in Barugh Green has Open Jump at £13.50 for one hour or £20 for two hours for ages 4 and over, with a main arena, airbag, dodgeball and Wipeout, plus Mini SOARers sessions for ages 2–4 at £5. It is closed on Mondays and Tuesdays in term time. NovaCity Barnsley on Peel Parade also has a trampoline park alongside its parkour park, with open sessions at £11 for one hour or £15 for two hours.",
      },
      {
        question: 'Which soft play near Barnsley opens latest?',
        answer:
          "The Wacky Warehouses stay open latest: Chestnut Tree in Barugh Green is open until 8pm on Fridays and Saturdays (9am–7pm other days), and Marquis in Rotherham is open until 8pm on Saturdays (9:30am–7pm weekdays, 9am–7pm Sundays). Playmania is open until 6:30pm on Tuesdays, Thursdays and Fridays, and Adventure Reef is open until 6pm daily; The Secret Garden at Horbury is open until 6pm on weekdays — check its weekend hours before you go. Most of the under-5s play cafés close by 2:30pm or 3pm, so check hours before you go.",
      },
    ],
  },
  bradford: {
    // Prices, hours, ages, toddler/SEN/party details read from each venue's own
    // website on 3 December 2026 (see verification notes). No general admission
    // price could be found for Blessings Play City, Happy Planet Play Centre,
    // The Hidden Village Keighley or Infinity Bradford, so none is quoted for
    // them; Megaplay has no findable own website, so its price is from a
    // third-party listing and its hours conflict across sources. Play Bradford
    // is an outdoor adventure playground, not indoor soft play, and is covered
    // separately below. Funzy's own site currently shows a "coming soon" holding
    // page, so its prices are from third-party listings and flagged [VERIFY].
    // Title kept: Bradford is a benchmark hub in the 12 Nov title comparison.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'leeds', label: 'Leeds' },
      { slug: 'halifax', label: 'Halifax' },
    ],
    sections: [
      {
        heading: 'Soft play in Bradford: where it is',
        paragraphs: [
          "We list 17 venues under Bradford: 14 indoor soft play centres and three bigger adventure attractions. In the city centre, [Funzy](/soft-play/bradford/funzy) is at the Leisure Exchange on Vicar Lane and [Flip Out Bradford](/soft-play/bradford/flip-out) is at The Broadway on Hall Ings. South of the centre are [Insane Air Bradford](/soft-play/bradford/insane-air) on Beckside Road in Wibsey, [5 Alive Bradford Adventure Soft Play Centre](/soft-play/bradford/5-alive-bradford-adventure-soft-play-centre-indoor-football-see-website-for-operating-hours) and [Blessings Play City](/soft-play/bradford/blessings-play-city-bradford) in Manningham, [Megaplay Bradford](/soft-play/bradford/megaplay) on Duncombe Way, and [Grass Hoppers Indoor & Outdoor Play (Tong Garden Centre)](/soft-play/bradford/grass-hoppers-indoor-outdoor-play-tong-garden-centre) at Tong, on the southern edge of the city. In Greengates are [Infinity Bradford](/soft-play/bradford/infinity) at Albion Mills and the outdoor adventure playground [Play Bradford](/soft-play/bradford/play) in Eccleshill, while [Bambinis Play Cafe](/soft-play/bradford/bambinis-play-cafe) is on the Bradford–Leeds edge at Birkenshaw Community Hall.",
          "The Aire Valley towns have their own venues, and they are not Bradford venues. Shipley and Baildon have [Funopolis](/soft-play/bradford/funopolis) on Dockfield Road, [Happy Planet Play Centre](/soft-play/bradford/happy-planet-play-centre) at Baildon Green Mills and [Jigsaw Juniors Shipley](/soft-play/bradford/jigsaw-juniors-shipley) at The Sidings. Keighley has [Cheeky Monkeys Keighley](/soft-play/bradford/cheeky-monkeys-keighley) in the Airedale Centre on Towngate and [The Hidden Village Keighley](/soft-play/bradford/the-hidden-village-keighley-role-play-village-sensory-room-caf) on the first floor of Churchill House. Queensbury has [Jungle at the Junction](/soft-play/bradford/jungle-at-the-junction) at Black Dyke Mills, and Ilkley has [Dan's Den at Christchurch](/soft-play/bradford/dan-s-den-at-christchurch) at Christchurch on The Grove. The highest-rated venues we list are Bambinis Play Cafe at 4.8 from 80 reviews, The Hidden Village Keighley at 4.8 from 30 and Cheeky Monkeys Keighley at 4.8 from 25, followed by Happy Planet Play Centre at 4.7 from 57 and Infinity Bradford at 4.7 from 276; the most-reviewed are Insane Air Bradford (4.6 from 1,776 reviews), Funzy (4.5 from 1,353) and Funopolis (4.2 from 1,233). The lowest-rated are Flip Out Bradford (3.1 from 192) and Megaplay Bradford (3.3 from 648). For Leeds, see [soft play in Leeds](/soft-play/leeds), and for Halifax see [soft play in Halifax](/soft-play/halifax).",
        ],
      },
      {
        heading: 'Prices: what a session costs',
        paragraphs: [
          "The cheapest sessions we verified are at [Grass Hoppers Indoor & Outdoor Play (Tong Garden Centre)](/soft-play/bradford/grass-hoppers-indoor-outdoor-play-tong-garden-centre), where child tickets on its booking site run from £3.45 to £8.40 depending on the session (under-12-months from £1.25, and two adults go free with each child), and at [Jungle at the Junction](/soft-play/bradford/jungle-at-the-junction) in Queensbury: £1.50 for 0–6 months, £4.25 for 7–23 months and £6.50 for ages 2–8, for two-hour sessions. [Funopolis](/soft-play/bradford/funopolis) in Shipley is £5.95 per child off-peak on term-time weekdays, £7.95 at standard weekend times and £9.95 at peak (weekends 11am–4pm and school holidays), with under-5s £7.95 in the holidays and adults and under-1s always free. In Keighley, [Cheeky Monkeys Keighley](/soft-play/bradford/cheeky-monkeys-keighley) charges £2.99 for under-1s, £4.99 for under-3s, £7.99 for ages 3–6 and £5.99 for ages 7–9, and [Jigsaw Juniors Shipley](/soft-play/bradford/jigsaw-juniors-shipley) charges £3 for under-1s, £7.50 for ages 1–4 and £8.50 for ages 5 and over, with one adult free per child, extra adults £1, and no time limit.",
          "[Dan's Den at Christchurch](/soft-play/bradford/dan-s-den-at-christchurch) in Ilkley charges £5.95 for a general session, with extra afternoon sessions from 1–3pm at £3. [Bambinis Play Cafe](/soft-play/bradford/bambinis-play-cafe) is £7.50 per child, with siblings over 6 months £5, siblings under 6 months free, and adults £3.95 including a free drink. [5 Alive Bradford Adventure Soft Play Centre](/soft-play/bradford/5-alive-bradford-adventure-soft-play-centre-indoor-football-see-website-for-operating-hours) charges £9 in term time and £10 at weekends and holidays for its junior adventure play and trampoline area (ages 2 and over); its tots area is £7 for ages 1–2 and £8 for ages 2–4 in term time (£8 and £10 at weekends and holidays), with under-1s £3 (£3.50 at weekends). [Insane Air Bradford](/soft-play/bradford/insane-air) soft play is £4, as are its Insane Tots sessions for under-5s; its full Insane Zone is £12 for one hour and £15 for two hours. [Funzy](/soft-play/bradford/funzy) is from £9.95 per person for open play with toddler-only sessions at £6. [Flip Out Bradford](/soft-play/bradford/flip-out) charges by timed arena session: one hour is £14 standard, £10 for under-5s and £10 for an accompanying adult, and two hours is £19 standard. [Megaplay Bradford](/soft-play/bradford/megaplay) is listed from £3.50 per child on a third-party site, but we could not verify that on its own website. Blessings Play City, Happy Planet Play Centre, The Hidden Village Keighley and Infinity Bradford publish no general admission price, so check with them directly. Prices as published on 3 December 2026.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Bradford is unusually good for the youngest children, with several venues built for under-5s rather than just tolerating them. [Bambinis Play Cafe](/soft-play/bradford/bambinis-play-cafe) in Birkenshaw is a calm, Montessori-inspired play café for babies, toddlers and pre-school children, with imaginative and sensory toys and role play; sessions are pre-bookable only, on Mondays, Thursdays and Fridays (9:30–11:15am and 11:45am–1:45pm), with community classes on Tuesdays and Wednesdays. [Dan's Den at Christchurch](/soft-play/bradford/dan-s-den-at-christchurch) in Ilkley is for ages 0–8, with a three-level play frame, a baby area and a purpose-built sensory room; it is open Monday to Friday 9:30am–3pm and Saturday 9:30am–12:30pm, closed Sundays. [The Hidden Village Keighley](/soft-play/bradford/the-hidden-village-keighley-role-play-village-sensory-room-caf) is a role-play village for ages 0–8 with seven themed zones and an under-the-sea sensory room included in every 90-minute session, open at weekends.",
          "[Cheeky Monkeys Keighley](/soft-play/bradford/cheeky-monkeys-keighley) is for ages 6 and under, with a soft play castle, slides and role play, in two-hour sessions. [Jigsaw Juniors Shipley](/soft-play/bradford/jigsaw-juniors-shipley) is for ages 0–8 and has a large sensory room including an area for babies under 12 months. [Happy Planet Play Centre](/soft-play/bradford/happy-planet-play-centre) in Baildon is an eco-friendly, not-for-profit play centre with a large baby area, open Monday to Friday 9:15am–2:30pm in three sessions and private hire only at weekends. [Funopolis](/soft-play/bradford/funopolis) has a toddler soft play zone for ages 0–4, [5 Alive Bradford Adventure Soft Play Centre](/soft-play/bradford/5-alive-bradford-adventure-soft-play-centre-indoor-football-see-website-for-operating-hours) has a dedicated, gated tots area for under-3s that it calls the largest in West Yorkshire, and [Funzy](/soft-play/bradford/funzy) has a smaller play area for under-4s plus toddler-only sessions on weekday mornings (10am–12pm) and at weekends (9–10am). [Insane Air Bradford](/soft-play/bradford/insane-air) runs Insane Tots for under-5s, Monday to Thursday 11am–2pm at £4 per child with one parent free, and [Grass Hoppers Indoor & Outdoor Play (Tong Garden Centre)](/soft-play/bradford/grass-hoppers-indoor-outdoor-play-tong-garden-centre) has a dedicated toddler zone alongside its giant play frame.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Most of the bigger venues here do parties, and the per-child prices are unusually well published. [Funopolis](/soft-play/bradford/funopolis) in Shipley charges £13.95 per child on weekdays and £15.95 at weekends, with the birthday child free. [5 Alive Bradford Adventure Soft Play Centre](/soft-play/bradford/5-alive-bradford-adventure-soft-play-centre-indoor-football-see-website-for-operating-hours) runs a VIP party at £14.95 per child: 80 minutes of trampoline and play, 40 minutes for lunch, a dedicated host and a hot and cold buffet, with a £50 deposit. [Insane Air Bradford](/soft-play/bradford/insane-air) parties start at £18 per person for one hour of bouncing plus 30 minutes in a party room with food, and its Ultimate package is £24 per person for two hours. [Infinity Bradford](/soft-play/bradford/infinity) parties start from £14.50 per child, with a toddler package from £14.95, an Ultimate package from £16.95 and exclusive VIP hire from £19.95. [Blessings Play City](/soft-play/bradford/blessings-play-city-bradford) charges £14 per child without a party room, £16 with one, and £19 for two hours of exclusive hire, all with 90 minutes of soft play, 30 minutes for food and a party host.",
          "For smaller or younger groups, [Jigsaw Juniors Shipley](/soft-play/bradford/jigsaw-juniors-shipley) offers exclusive hire for £199 for up to 36 children (self-catered), with weekday slots at 4–6pm and four slots on Saturdays; [Bambinis Play Cafe](/soft-play/bradford/bambinis-play-cafe) offers an exclusive party for £250 for up to 12 children, for 1 hour 45 minutes with a cold party buffet. [Cheeky Monkeys Keighley](/soft-play/bradford/cheeky-monkeys-keighley) offers exclusive hire from £200, and Sundays are private parties only. [Happy Planet Play Centre](/soft-play/bradford/happy-planet-play-centre) offers exclusive two-hour party hire for £145 at weekends. [The Hidden Village Keighley](/soft-play/bradford/the-hidden-village-keighley-role-play-village-sensory-room-caf) runs Gold and Silver party packages with two hours of exclusive hire for up to 15 children, and [Jungle at the Junction](/soft-play/bradford/jungle-at-the-junction) has a separate party room holding up to 35 children; neither publishes party prices on its own site, so ask for a quote. [Funzy](/soft-play/bradford/funzy) and [Flip Out Bradford](/soft-play/bradford/flip-out) also run parties. Package contents and prices change, so confirm with the venue before booking.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "[Dan's Den at Christchurch](/soft-play/bradford/dan-s-den-at-christchurch) in Ilkley runs a dedicated SEN in the DEN session every Tuesday — 4–6pm in term time and 3–5pm in school holidays — in a not-for-profit centre with a sensory room and a Changing Places-inspired accessible toilet with a mobile hoist. [Insane Air Bradford](/soft-play/bradford/insane-air) runs SEN sessions on Sunday mornings, with the first session at 10am, at £5 with carers free. [Funzy](/soft-play/bradford/funzy) advertises SEN-friendly sessions through the week, but we could not confirm current times from its own site, so ring ahead. [The Hidden Village Keighley](/soft-play/bradford/the-hidden-village-keighley-role-play-village-sensory-room-caf) is the one venue marked SEN-friendly in our listings: its under-the-sea sensory room is included in every visit, and its calm, small-scale role-play format suits children who find big frames overwhelming.",
          "[Happy Planet Play Centre](/soft-play/bradford/happy-planet-play-centre) is not a SEN-session venue, but its own site says it will happily let families bring food for a neurodivergent need it cannot cater to, and it runs as a not-for-profit. [Infinity Bradford](/soft-play/bradford/infinity) is also advertised as running SEN sessions, but we could not verify times on its own site. [Play Bradford](/soft-play/bradford/play) runs a SEND Play Project at its outdoor Big Swing adventure playground on alternate Saturdays, at £3 per child, although the council listing for it ran only to the end of March 2026, so check whether it is still running. Session times for all of these change, so ask the venue what is running and when.",
        ],
      },
      {
        heading: 'Older children: trampolines, inflatables and adventure parks',
        paragraphs: [
          "[Insane Air Bradford](/soft-play/bradford/insane-air) is the big one for older children: over 25,000 square feet with trampolines, a foam pit, inflatables, a ninja warrior course, interactive football, a wipeout machine and its own soft play area, open until 8:30pm on Fridays, Saturdays and Sundays. [5 Alive Bradford Adventure Soft Play Centre](/soft-play/bradford/5-alive-bradford-adventure-soft-play-centre-indoor-football-see-website-for-operating-hours) has two floors of adventure play and trampolines for ages 5–16, with the largest slide in West Yorkshire, plus indoor football. [Funzy](/soft-play/bradford/funzy) is a 15,000 square foot inflatable theme park with a giant open bounce area, an inflatable obstacle course, slides and a cliff-edge drop, open until 9pm on Fridays and Saturdays. [Flip Out Bradford](/soft-play/bradford/flip-out) has no trampolines, despite the name: its seven attractions are bumper cars, laser tag, interactive football, an inflatable zone, a ninja wipeout course, and toddler and junior soft play areas.",
          "[Infinity Bradford](/soft-play/bradford/infinity) in Greengates suits ages 0–14, with a three-floor soft play area for ages 0–12, an inflatable arena for ages 4–14, a football cage and a toddler village. [Grass Hoppers Indoor & Outdoor Play (Tong Garden Centre)](/soft-play/bradford/grass-hoppers-indoor-outdoor-play-tong-garden-centre) is for children up to 10, with a giant indoor play frame and a huge outdoor adventure park with a sandpit, zip wire, trim trail and bouncing pillows — although its outdoor area is closed until 28 December while its Santa's Grotto runs. Airobounce Trampoline Park at The Wardley Centre on Little Horton Lane is another Bradford trampoline park with soft play, trampolines, inflatables, laser tag and crazy golf, but it is not yet listed in our directory, so we cannot link to it here. For something different and free, [Play Bradford](/soft-play/bradford/play) in Eccleshill is an outdoor adventure playground — the Big Swing — with a fort maze, zip line, football pitch and jumping tower, open Tuesday to Friday 3:30–6pm and Saturday 12–3pm; it is not indoor soft play, and its public sessions are free.",
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does soft play cost in Bradford?',
        answer:
          "Prices verified on the venues' own websites on 3 December 2026: Funopolis in Shipley is £5.95 per child off-peak on term-time weekdays (£9.95 at peak), Jungle at the Junction in Queensbury is £6.50 for ages 2–8, Jigsaw Juniors in Shipley is £7.50 for ages 1–4 and £8.50 for ages 5 and over, and Dan's Den in Ilkley is £5.95 a session (£3 for afternoon sessions). Grass Hoppers child tickets run from £3.45 to £8.40 depending on the session. At the dearer end, Flip Out Bradford is £14 for a one-hour arena session and 5 Alive is £9–£10 for its junior adventure play and trampoline area. Blessings Play City, Happy Planet, The Hidden Village and Infinity publish no general admission price.",
      },
      {
        question: 'Which soft play in Bradford is best for toddlers?',
        answer:
          "Bambinis Play Cafe in Birkenshaw is built for babies, toddlers and pre-school children, with sensory toys and role play in a calm café setting. Dan's Den in Ilkley (ages 0–8) has a baby area and a sensory room, and The Hidden Village in Keighley (ages 0–8) is a role-play village with a sensory room included. Cheeky Monkeys in Keighley is for ages 6 and under, Jigsaw Juniors in Shipley is for ages 0–8 with a sensory room, and Happy Planet in Baildon has a large baby area. Funopolis has a toddler zone for ages 0–4, 5 Alive has a gated tots area for under-3s, and Funzy runs toddler-only sessions on weekday and weekend mornings.",
      },
      {
        question: 'Which soft play near Bradford opens latest?',
        answer:
          "Funzy in the city centre stays open latest: until 9pm on Fridays and Saturdays (8pm Monday to Thursday, 8pm on Sundays). Insane Air is open until 8:30pm on Fridays, Saturdays and Sundays (8pm Monday to Thursday), and Flip Out is open until 8pm on Fridays and Saturdays. Most of the smaller soft play centres close much earlier — Happy Planet and Jigsaw Juniors both close at 2:30–3pm, Dan's Den closes at 3pm on weekdays, and Cheeky Monkeys closes at 5:30pm. Check session times before you go, as several venues run fixed sessions rather than all-day opening.",
      },
      {
        question: 'Is there SEN-friendly soft play in Bradford?',
        answer:
          "Yes. Dan's Den in Ilkley runs a dedicated SEN in the DEN session every Tuesday (4–6pm in term time, 3–5pm in holidays) and has a sensory room and an accessible toilet with a mobile hoist. Insane Air runs SEN sessions on Sunday mornings from 10am at £5 with carers free. Funzy advertises SEN-friendly sessions through the week, and The Hidden Village in Keighley — the one venue marked SEN-friendly in our listings — includes its under-the-sea sensory room in every visit. Infinity Bradford also advertises SEN sessions, and Play Bradford runs a SEND Play Project at its outdoor adventure playground on alternate Saturdays at £3 per child. Ask each venue for current times.",
      },
      {
        question: 'Where can I have a soft play party in Bradford?',
        answer:
          "Funopolis charges £13.95 per child on weekdays and £15.95 at weekends, 5 Alive runs a VIP party at £14.95 per child, Insane Air parties start at £18 per person, and Infinity parties start from £14.50 per child. Blessings Play City charges £14–£19 per child depending on the package. For exclusive hire, Jigsaw Juniors charges £199 for up to 36 children, Bambinis Play Cafe £250 for up to 12 children, Happy Planet £145 for two hours, and Cheeky Monkeys in Keighley from £200. The Hidden Village in Keighley and Jungle at the Junction in Queensbury also run parties but do not publish prices on their own sites, so ask for a quote.",
      },
      {
        question: 'Are there trampoline parks in Bradford?',
        answer:
          "Yes. Insane Air on Beckside Road is Bradford's biggest trampoline and inflatable park, with trampolines, a foam pit, inflatables and a ninja warrior course alongside its own soft play area (£4), and its full Insane Zone is £12 for one hour or £15 for two. 5 Alive on York Street combines trampolines with two floors of adventure play for ages 5–16. Funzy is an inflatable park rather than a trampoline park. Flip Out Bradford has no trampolines at all — its attractions are bumper cars, laser tag, interactive football, inflatables and soft play. Airobounce at The Wardley Centre is another trampoline park with soft play, but it is not yet listed in our directory.",
      },
    ],
  },
  huddersfield: {
    // Hand-written from each venue's own website and our venue pages, checked 3 December 2026.
    // Prices found for 10 of the 16 venues. No general admission price could be found for
    // Happy Adventures Play Village, Playgroots Adventure Cafe or Ultimate Kids Play Centre, and
    // Inflata Nation's prices sit behind its booking widget (third-party figure quoted, see notes).
    // The Magical Forest playgym (same address as Happy Adventures) looks closed/superseded and is
    // not named as a current venue. Sensory World is in Dewsbury, Krazy Kids in Heckmondwike,
    // The Edge in Brighouse and Wonderland Playgym in Slaithwaite — none of those is in Huddersfield
    // itself, and they are named as nearby-town venues below, not Huddersfield venues.
    // Title kept: Huddersfield is a benchmark hub in the 12 Nov title comparison.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'halifax', label: 'Halifax' },
      { slug: 'barnsley', label: 'Barnsley' },
      { slug: 'leeds', label: 'Leeds' },
    ],
    sections: [
      {
        heading: 'Soft play in Huddersfield: where it is',
        paragraphs: [
          "Huddersfield itself has eight soft play venues. On St Thomas' Road, just off the ring road, [Fizzy Lizard Play Gym](/soft-play/huddersfield/fizzy-lizard-play-gym-huddersfield) and [Inflata Nation Inflatable Theme Park Huddersfield](/soft-play/huddersfield/inflata-nation-inflatable-theme-park) sit almost next door to each other. In Marsh, [Playworld Huddersfield](/soft-play/huddersfield/playworld) is on Westbourne Road and [Happy Adventures Play Village](/soft-play/huddersfield/happy-adventures-play-village) is on St James's Road. [Town Playcafé Huddersfield](/soft-play/huddersfield/town-playcaf) is at Springfield Mill in Longwood, [Playgroots Adventure Cafe Huddersfield](/soft-play/huddersfield/playgroots-adventure-cafe-huddersfield) is at Bath Mills in Lockwood, [The Zone](/soft-play/huddersfield/the-zone) is on St Andrew's Road, and [Yeah! Days Out (Huddersfield)](/soft-play/huddersfield/yeah-days-out) is the Stompers soft play inside Huddersfield Leisure Centre on Spring Grove Street.",
          "The other venues on this page are in the towns around Huddersfield. Batley has [The Little Town of Play Batley](/soft-play/huddersfield/the-little-town-of-play-batley), Heckmondwike has [Krazy Kids](/soft-play/huddersfield/krazy-kids), Dewsbury has [Sensory World Play Centre & Cafe](/soft-play/huddersfield/sensory-world-play-centre-cafe), Brighouse has [The Edge Play Gym](/soft-play/huddersfield/the-edge-play-gym), Slaithwaite has [Wonderland Playgym](/soft-play/huddersfield/wonderland-playgym), and Holmfirth has [Safari Sam's](/soft-play/huddersfield/safari-sam-s) in Honley and [Ultimate Kids Play Centre](/soft-play/huddersfield/ultimate-kids-play-centre) in Thongsbridge. The highest-rated venue we list is Town Playcafé Huddersfield at 4.8 from 182 reviews, followed by Sensory World at 4.8 from 42; the most-reviewed are Playworld (4.2 from 746 reviews), The Zone (4.0 from 687) and Krazy Kids (4.4 from 459). For Halifax, see [soft play in Halifax](/soft-play/halifax), and for Barnsley see [soft play in Barnsley](/soft-play/barnsley).",
        ],
      },
      {
        heading: 'Prices: what a session costs',
        paragraphs: [
          "The cheapest published prices are for the youngest children. Stompers at Huddersfield Leisure Centre, booked through [Yeah! Days Out (Huddersfield)](/soft-play/huddersfield/yeah-days-out), is £2.50 off-peak and £3 at peak for ages 5 and under, with adults free, for a one-hour session. [Fizzy Lizard Play Gym](/soft-play/huddersfield/fizzy-lizard-play-gym-huddersfield) charges £2.85 for 9 months to 4 years and £4.85 for 5 to 8 years, with under-9-months free. [Wonderland Playgym](/soft-play/huddersfield/wonderland-playgym) in Slaithwaite charges from £3 for a two-hour session (6–12 months £3.50, 1 year and over £4.50), with play & eat at £5 for under-1s and £6 for over-1s.",
          "In the middle of the range, [The Zone](/soft-play/huddersfield/the-zone) charges £1.85 for under-12-months, £4.20 for age 1 and £6.75 for ages 2–11, and pre-booking is required. [Playworld Huddersfield](/soft-play/huddersfield/playworld) charges £5 for term-time Toddler & Tots on Thursday and Friday mornings, £6 for soft play at weekends and in school holidays, and £8.95 for after-school soft play. [Krazy Kids](/soft-play/huddersfield/krazy-kids) in Heckmondwike charges £3.60 for under-1s, £5.40 for 1–4 year olds and £6 for 5 and over, with adults £1 and unlimited play with no booking needed. [Safari Sam's](/soft-play/huddersfield/safari-sam-s) in Honley is £5 for the first child and £3.50 for each subsequent child, with non-walkers £1 (free with a sibling), for a maximum two-hour stay.",
          "At the dearer end, [The Little Town of Play Batley](/soft-play/huddersfield/the-little-town-of-play-batley) charges £8.25 per child off-peak and £9.25 at peak for an 80-minute role-play session, with one adult free and extra adults £2.50. [The Edge Play Gym](/soft-play/huddersfield/the-edge-play-gym) in Brighouse charges £1 for 0–6 months, £2.50 for 6–12 months, £3.95 for 1 year olds and £5.10 for 3 years and over. [Town Playcafé Huddersfield](/soft-play/huddersfield/town-playcaf) charges £2 for 0–6 months, £3.50 for 7–11 months and £5.50 for 1–7 years, with one adult free per paying child and extra adults £1.50. Prices as published on each venue's own website on 3 December 2026; we could not find published general admission prices for Happy Adventures Play Village, Playgroots or Ultimate Kids Play Centre, so check with them directly. Inflata Nation does not show prices on its own site — third-party listings quote £5.99 for under-4s and £10.99 for ages 4–15 and adults, so confirm before booking.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "[Town Playcafé Huddersfield](/soft-play/huddersfield/town-playcaf) is built for the youngest children: it describes itself as a soft play and role-play town aimed at 0–6 year olds, with a large separate baby area. [Playgroots Adventure Cafe Huddersfield](/soft-play/huddersfield/playgroots-adventure-cafe-huddersfield) is also for ages 0–6, with an imagination-led play village and a baby area, plus sports clubs from 18 months. [The Little Town of Play Batley](/soft-play/huddersfield/the-little-town-of-play-batley) suits children aged 6 and under best, and non-walking children go free with a paying child.",
          "[Playworld Huddersfield](/soft-play/huddersfield/playworld) runs Toddler & Tots sessions every Thursday and Friday in term time, 9:30am–3pm, for ages 6 months to 5 years at £5 (£8.95 with a meal deal); its soft play is for ages 6 months to 10 years. Stompers at Huddersfield Leisure Centre, booked through [Yeah! Days Out (Huddersfield)](/soft-play/huddersfield/yeah-days-out), is a four-storey soft play for ages 5 and under, with sensory play activities. [Krazy Kids](/soft-play/huddersfield/krazy-kids) in Heckmondwike has separate play areas for under-4s and over-4s, [The Edge Play Gym](/soft-play/huddersfield/the-edge-play-gym) in Brighouse has a new meadow-themed play area for 0–3s, and [Wonderland Playgym](/soft-play/huddersfield/wonderland-playgym) in Slaithwaite is for under-8s and has a sensory room. [Happy Adventures Play Village](/soft-play/huddersfield/happy-adventures-play-village) in Marsh is open weekdays only, 9:30am–3pm.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "[Fizzy Lizard Play Gym](/soft-play/huddersfield/fizzy-lizard-play-gym-huddersfield) runs three packages: Little Lizards at £9.95 per child, a mid package at £14.95 and Incredible Iguanas at £16.95, all with exclusive use of the party room and, at the higher tiers, exclusive use of the play gym. [Town Playcafé Huddersfield](/soft-play/huddersfield/town-playcaf) charges £180 for up to 15 children for a shared-use party, or £250 for up to 20 children (£300 for up to 30) for private hire of the whole venue, with food, juice, a party room and a host included.",
          "[The Zone](/soft-play/huddersfield/the-zone) charges £209 on weekdays and £225 at weekends for 15 children, with extra children at £9.95. [Safari Sam's](/soft-play/huddersfield/safari-sam-s) in Honley charges from £99.50 for 10 children for a standard two-hour party, or £140 for a deluxe party with a visit from Safari Sam. [The Edge Play Gym](/soft-play/huddersfield/the-edge-play-gym) in Brighouse charges £10.55 per child for a traditional party, £13 for a character-themed party and £9 for a midweek play & eat party, all for 1 hour 45 minutes with a minimum of 10–12 children. [Wonderland Playgym](/soft-play/huddersfield/wonderland-playgym) in Slaithwaite offers a £120 party deal for 12 children with two hours' sole use of the play gym. [Sensory World Play Centre & Cafe](/soft-play/huddersfield/sensory-world-play-centre-cafe) in Dewsbury runs themed parties from £6.50 per child, and [Playgroots Adventure Cafe Huddersfield](/soft-play/huddersfield/playgroots-adventure-cafe-huddersfield), [Playworld Huddersfield](/soft-play/huddersfield/playworld), [Krazy Kids](/soft-play/huddersfield/krazy-kids) and [Ultimate Kids Play Centre](/soft-play/huddersfield/ultimate-kids-play-centre) also take party bookings — ask each venue for current prices, as several do not publish them.",
        ],
      },
      {
        heading: 'SEN-friendly and sensory play',
        paragraphs: [
          "[Sensory World Play Centre & Cafe](/soft-play/huddersfield/sensory-world-play-centre-cafe) in Dewsbury is the dedicated SEN venue on this page: a multi-sensory play centre for babies, children and adults with special needs, particularly autism, with a bubble-tube and heated water-bed room, a café, and sessions including a Wednesday Stay 'n Play (£2 per child including a snack) and ADHD support groups. Private hire of the sensory play room is £12 per hour per user, and sessions are best booked ahead — call Linda on 07801 065589.",
          "[Inflata Nation Inflatable Theme Park Huddersfield](/soft-play/huddersfield/inflata-nation-inflatable-theme-park) runs disability-friendly sessions on Thursdays at 12pm and Saturdays at 6pm, with one carer bouncing free per full-paying person, and Inflata Tots sessions for under-4s on Mondays and Wednesdays at 12pm and Sundays at 9am. [Yeah! Days Out (Huddersfield)](/soft-play/huddersfield/yeah-days-out) says SEND-specific sessions with reduced capacity, lower music and feature lighting are being launched at TAG X and Dare2Air, and Stompers includes sensory play activities. [Wonderland Playgym](/soft-play/huddersfield/wonderland-playgym) in Slaithwaite has a sensory room alongside its play gym. No Huddersfield town-centre soft play venue advertises a regular SEN session, so Sensory World and Inflata Nation are the two to ask first.",
        ],
      },
      {
        heading: 'Older children: trampolines, inflatables and skating',
        paragraphs: [
          "There is no trampoline park among the 16 venues we list, and most of the soft play frames top out at age 10 or 12 — [Playworld Huddersfield](/soft-play/huddersfield/playworld) is for 6 months to 10 years, [The Zone](/soft-play/huddersfield/the-zone) is for ages 0–11, and [Krazy Kids](/soft-play/huddersfield/krazy-kids) is for ages 0–12. For older children, [Inflata Nation Inflatable Theme Park Huddersfield](/soft-play/huddersfield/inflata-nation-inflatable-theme-park) is the big bounce option, for ages 4–15 and adults, with an under-4s area and one-hour sessions; spectators are free. At Huddersfield Leisure Centre, [Yeah! Days Out (Huddersfield)](/soft-play/huddersfield/yeah-days-out) also runs Dare2Air, an eight-zone inflatable for ages 4 and over, alongside the Splash Park.",
          "[Playworld Huddersfield](/soft-play/huddersfield/playworld) suits a mixed-age group: alongside its three-storey soft play it has an indoor roller-skating rink, with Skate & Play entry at £7.50 after school and £8 at weekends and in school holidays. [The Zone](/soft-play/huddersfield/the-zone) describes its soft play as the largest indoor play structure in Yorkshire, with three floors, winding mazes, climbing frames and a rainbow slide. [Ultimate Kids Play Centre](/soft-play/huddersfield/ultimate-kids-play-centre) in Thongsbridge, for under-11s, has trampolines, a mirror maze and a ball pool alongside its soft play, and [Safari Sam's](/soft-play/huddersfield/safari-sam-s) in Honley has a bouncy castle room as well as its play gym, with a 148cm height limit.",
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does soft play cost in Huddersfield?',
        answer:
          "The cheapest published price is Stompers at Huddersfield Leisure Centre at £2.50 off-peak (£3 at peak) for ages 5 and under, with adults free. Fizzy Lizard is £2.85 for 9 months to 4 years and £4.85 for 5–8 years, Wonderland Playgym in Slaithwaite is from £3, and The Zone is £1.85 for under-12-months, £4.20 for age 1 and £6.75 for ages 2–11. The dearest is The Little Town of Play in Batley at £8.25 off-peak and £9.25 at peak per child. Prices as published on the venues' own websites on 3 December 2026; Happy Adventures, Playgroots and Ultimate Kids do not publish a general admission price.",
      },
      {
        question: 'Which soft play in Huddersfield is best for toddlers?',
        answer:
          "Town Playcafé in Longwood is aimed at 0–6 year olds with a large separate baby area, and Playgroots in Lockwood is a role-play village for ages 0–6. Playworld runs Toddler & Tots sessions on Thursday and Friday mornings in term time for ages 6 months to 5 years (£5). Stompers at Huddersfield Leisure Centre is a four-storey soft play for ages 5 and under, and The Little Town of Play in Batley suits children aged 6 and under, with non-walkers free. Krazy Kids in Heckmondwike has a separate under-4s area, and The Edge in Brighouse has a meadow-themed area for 0–3s.",
      },
      {
        question: 'Which soft play near Huddersfield opens latest?',
        answer:
          "Most venues close between 3pm and 3:30pm on weekdays. The Zone runs after-school soft play until 7pm in Kirklees term time (weekday morning and afternoon sessions too), though the building stays open later for other activities. Inflata Nation is open until 6pm on weekdays and until 7pm on Saturdays in school holidays (6pm off-peak), and Playworld is open until 7pm on Thursdays and Fridays in term time. Safari Sam's in Honley is open until 5:30pm on Mondays, Wednesdays and Fridays, and Krazy Kids in Heckmondwike closes at 3:30pm every day.",
      },
      {
        question: 'Is there SEN-friendly soft play in Huddersfield?',
        answer:
          "Sensory World Play Centre & Cafe in Dewsbury is the dedicated SEN venue: a multi-sensory centre for babies, children and adults with special needs, particularly autism, with a bubble-tube and heated water-bed room, a Wednesday Stay 'n Play and ADHD support groups; private sensory room hire is £12 per hour per user, so book ahead. Inflata Nation runs disability-friendly sessions on Thursdays at 12pm and Saturdays at 6pm, with one carer free per full-paying person. Yeah! Days Out says SEND sessions are being launched at TAG X and Dare2Air, and Wonderland Playgym in Slaithwaite has a sensory room.",
      },
      {
        question: 'Where can I have a soft play party in Huddersfield?',
        answer:
          "Fizzy Lizard charges £9.95, £14.95 or £16.95 per child depending on the package. Town Playcafé charges £180 for up to 15 children, or £250 for up to 20 (£300 for up to 30) for private hire. The Zone charges £209 on weekdays and £225 at weekends for 15 children, with extra children at £9.95. Safari Sam's in Honley charges from £99.50 for 10 children, The Edge in Brighouse from £9 per child midweek, and Wonderland Playgym in Slaithwaite offers a £120 party for 12 children. Sensory World in Dewsbury runs themed parties from £6.50 per child. Playworld, Krazy Kids, Playgroots and Ultimate Kids also take party bookings.",
      },
      {
        question: 'Is there a trampoline park in Huddersfield?',
        answer:
          "Not one we list among the 16 soft play venues. For bouncing, Inflata Nation on St Thomas' Road is an inflatable theme park for ages 4–15 and adults, with an under-4s area, and Dare2Air at Huddersfield Leisure Centre is an eight-zone inflatable for ages 4 and over. Playworld in Marsh has an indoor roller-skating rink alongside its soft play, with Skate & Play entry from £7.50, and Ultimate Kids in Thongsbridge has trampolines inside its play centre for under-11s.",
      },
      {
        question: 'Is there role-play soft play near Huddersfield?',
        answer:
          "Yes. Town Playcafé in Longwood is a soft play and role-play town for ages 0–6, and Playgroots in Lockwood is an imagination-led play village for ages 0–6 with a café. The Little Town of Play in Batley is a miniature town with 11 role-play areas — a pet clinic, supermarket, hospital, café, school room, garage, builder's yard and theatre — in 80-minute sessions for £8.25 off-peak and £9.25 at peak, with one adult free. Happy Adventures Play Village in Marsh is also a role-play village, open weekdays 9:30am–3pm.",
      },
    ],
  },
  halifax: {
    // Prices, hours, ages, toddler/SEN/party details read from each venue's own
    // website on 3 December 2026 (see verification notes). Prices found for 11 of
    // the 13 venues. No general admission price could be found for The Spinning
    // Top (prices sit behind its booking widget) or for Tumbles (its new site
    // publishes no general play price), so none is quoted for them. Airtime's
    // general Open Jump price is also behind its booking widget; only the
    // session offers on its homepage are quoted. Sunny Gym has no own website:
    // its prices are from its Facebook posts, and its hours conflict across
    // sources. Little Humans has no own website either: its price and sessions
    // are from its Happity listing. Playtopia is in Mytholmroyd, not Halifax
    // itself, and was closed 30 November–4 December 2026 for maintenance.
    // Babyccinos is in Brighouse (HD6), Little Grandma's in Elland (HX5),
    // Little Humans and Little Monkeys in Sowerby Bridge (HX6), and Tumbles in
    // Cleckheaton (BD19) — none of those is in Halifax itself, and they are
    // named as nearby-town venues below, not Halifax venues. Charlie Fastrax's
    // hours conflict between its own site and our listing, and Tumbles' hours
    // conflict between its new site and Google — both are flagged [VERIFY].
    // Title kept: Halifax has a "near me" title override from the 12 Nov title comparison.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'huddersfield', label: 'Huddersfield' },
      { slug: 'bradford', label: 'Bradford' },
    ],
    sections: [
      {
        heading: 'Soft play in Halifax: where it is',
        paragraphs: [
          "Halifax itself has seven soft play venues. In the town centre, [Play Palace](/soft-play/halifax/play-palace-halifax) is on W Parade and [Sunny Gym Soft Play Centre](/soft-play/halifax/sunny-gym-soft-play-centre-halifax) is on Dispensary Walk. Just outside the centre, [Charlie Fastrax](/soft-play/halifax/charlie-fastrax-halifax) is on Bradford Old Road, [PB's Play Village](/soft-play/halifax/pb-s-play-village-halifax) is at White Rose Mill on Holdsworth Road, and [The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) is on the first floor of the 1850 Mill on Shaw Lane. Further out, [Airtime Halifax](/soft-play/halifax/airtime) is at Calderdale Business Park in Ovenden and [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) is at the Old Mill on Wainstalls Road.",
          "The other venues on this page are in the towns around Halifax. Brighouse has [Babyccinos Jungle Cafe](/soft-play/halifax/babyccinos-jungle-cafe-halifax) at Prince of Wales Mill on Birds Royd Lane, Elland has [Little Grandma's Play Gym Ltd](/soft-play/halifax/little-grandma-s-play-gym-ltd-halifax) on Quebec Street, and Sowerby Bridge has [Little Monkeys Play Centre](/soft-play/halifax/little-monkeys-play-centre-halifax) and [Little Humans Play Company](/soft-play/halifax/little-humans-play-company-halifax) at Clifton Warehouse. Mytholmroyd has [Playtopia Play Centre](/soft-play/halifax/playtopia-play-centre) on Moderna Way, and Cleckheaton has [Tumbles Play Gym](/soft-play/halifax/tumbles-play-gym-halifax) at Woodroyd Mills.",
          "The highest-rated venues we list are [Little Grandma's Play Gym Ltd](/soft-play/halifax/little-grandma-s-play-gym-ltd-halifax) at 4.7 from 102 reviews and [Little Monkeys Play Centre](/soft-play/halifax/little-monkeys-play-centre-halifax) at 4.7 from 96 — though both are outside Halifax itself, in Elland and Sowerby Bridge. In Halifax itself the best-rated are [PB's Play Village](/soft-play/halifax/pb-s-play-village-halifax) at 4.6 from 204 reviews and [Sunny Gym Soft Play Centre](/soft-play/halifax/sunny-gym-soft-play-centre-halifax) at 4.6 from 106, followed by [The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) at 4.5 from 150. The most-reviewed are [Airtime Halifax](/soft-play/halifax/airtime) (4.3 from 469 reviews), [Playtopia Play Centre](/soft-play/halifax/playtopia-play-centre) (4.6 from 387) and [Play Palace](/soft-play/halifax/play-palace-halifax) (4.2 from 224). The lowest-rated is [Charlie Fastrax](/soft-play/halifax/charlie-fastrax-halifax) at 3.9 from 104. [Little Humans Play Company](/soft-play/halifax/little-humans-play-company-halifax) at 5.0 and [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) at 4.9 have only 15 and 17 reviews, so neither is ranked. For Huddersfield, see [soft play in Huddersfield](/soft-play/huddersfield), and for Bradford, see [soft play in Bradford](/soft-play/bradford).",
        ],
      },
      {
        heading: 'Prices: what a session costs',
        paragraphs: [
          "The cheapest play is at the under-7s venues. [Little Grandma's Play Gym Ltd](/soft-play/halifax/little-grandma-s-play-gym-ltd-halifax) in Elland charges £1 for under-1s, £2 for ages 1–2 and £4 for ages 2 and over, with adults free. [Sunny Gym Soft Play Centre](/soft-play/halifax/sunny-gym-soft-play-centre-halifax) charges £2, £3 or £5 depending on age, with adults free, and a play-and-lunch deal at £6.95 per child. [The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) charges £1.50 for under-1s, £3.50 for ages 1–2 and £5 for ages 3 and over, with an unlimited monthly pass at £15 and a Friday Play & Eat deal at £7.",
          "In the middle of the range, [PB's Play Village](/soft-play/halifax/pb-s-play-village-halifax) charges £2 for ages 0–6 months, £3.50 for 7–11 months and £6 for ages 1–6, for two hours of play. [Play Palace](/soft-play/halifax/play-palace-halifax) charges £6 per child aged 1–11 and £3 for babies aged 3–11 months, with under-3-months free and one free adult per paying child (extra adults £2), and a term-time meal deal at £7.50. [Little Monkeys Play Centre](/soft-play/halifax/little-monkeys-play-centre-halifax) in Sowerby Bridge charges £3.50 for under-1s and £5 for ages 1–5, walk-ins only. [Babyccinos Jungle Cafe](/soft-play/halifax/babyccinos-jungle-cafe-halifax) in Brighouse charges £2.50 for under-1s and £6.50 for ages 1–6, with one free adult per paying child and extra adults £2, for 105-minute sessions booked online. [Little Humans Play Company](/soft-play/halifax/little-humans-play-company-halifax) in Sowerby Bridge charges £6 per session, with siblings at £4.50. [Charlie Fastrax](/soft-play/halifax/charlie-fastrax-halifax) charges £6 per child for two hours of play, £4.50 for ages 1–3 and free for under-1s, with an after-school special at £10 per child including a kids meal, drink and ice cream.",
          "At the dearer end, [Playtopia Play Centre](/soft-play/halifax/playtopia-play-centre) in Mytholmroyd charges £5.50 off-peak and £7.95 at peak for children aged 1–12 when booked online (£6.50 and £8.50 as a walk-in), with adults £1 — book online in advance, as walk-ins are not guaranteed. [Airtime Halifax](/soft-play/halifax/airtime) does not publish a general Open Jump price on its site: its after-school one-hour session is £5.75 (£7.95 with pizza and chips) in term time, a family ticket for four people for one hour is £36 booked online (£38 as a walk-in), and Wednesdays are 2-for-1 on Open Jump sessions. We could not find a published general admission price for [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) or for [Tumbles Play Gym](/soft-play/halifax/tumbles-play-gym-halifax), so check with them directly. Prices as published on each venue's own website on 3 December 2026, except Sunny Gym and Little Humans (see notes).",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Halifax is well served for under-5s, and most of its venues are built for them rather than for older children. [PB's Play Village](/soft-play/halifax/pb-s-play-village-halifax) is for ages 0–6, with over 13 role-play areas, a soft play climbing frame, a sensory room and a dedicated under-2s area. [Sunny Gym Soft Play Centre](/soft-play/halifax/sunny-gym-soft-play-centre-halifax) is for ages 0–6, with soft play, role play and a baby area. [The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) has a baby room for under-2s, a sensory room and a sensory garden alongside its climbing frames, trampoline and ride-ons. [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) is a Montessori-style play space for babies and toddlers up to age 6, with a quieter room for when children need calm.",
          "In the nearby towns, [Little Monkeys Play Centre](/soft-play/halifax/little-monkeys-play-centre-halifax) in Sowerby Bridge is exclusively for ages 0–5, with a large soft play frame, slide and ball pool and what it describes as the largest baby and toddler area in the district, with sensory toys, fibre optics and an illuminated sensory floor. [Little Humans Play Company](/soft-play/halifax/little-humans-play-company-halifax), also in Sowerby Bridge, is a cosy play space for birth to 5 years with a dedicated baby play space, a reading area and an outdoor area, in 90-minute sessions that must be booked in advance. [Babyccinos Jungle Cafe](/soft-play/halifax/babyccinos-jungle-cafe-halifax) in Brighouse is for ages 6 and under, with soft play, sensory zones, role-play areas and a specialist calmer area for younger visitors. [Little Grandma's Play Gym Ltd](/soft-play/halifax/little-grandma-s-play-gym-ltd-halifax) in Elland is for under-7s, with role play in a mini car, supermarket, vets and library, plus a designated sensory area. [Playtopia Play Centre](/soft-play/halifax/playtopia-play-centre) in Mytholmroyd has an under-2s soft play and sensory area and a two-storey toddler frame for ages 2–5, and [Play Palace](/soft-play/halifax/play-palace-halifax) has a sensory play area and play zones split by age group for ages 0–11.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "The cheapest per-child parties are in the town centre and Elland. [Play Palace](/soft-play/halifax/play-palace-halifax) charges £12 per child for a standard party and £15 for a deluxe party (minimum 10 children), with 90 minutes of play, 30 minutes in a private party room, food and a host, or £400 for private hire of the whole centre for up to 30 children. [Charlie Fastrax](/soft-play/halifax/charlie-fastrax-halifax) charges £14 per child for its pizza party, with one hour of play, 45 minutes for lunch, unlimited juice and a free return pass for the birthday child. [Little Grandma's Play Gym Ltd](/soft-play/halifax/little-grandma-s-play-gym-ltd-halifax) in Elland charges £11.50 per child (minimum 10) for 1 hour 45 minutes, with a £50 deposit.",
          "For private hire, [Tumbles Play Gym](/soft-play/halifax/tumbles-play-gym-halifax) in Cleckheaton charges £165 for 13 children (extra children £12 each) for a 1 hour 45 minute private party, with a bear-building party at £20 per child. [Babyccinos Jungle Cafe](/soft-play/halifax/babyccinos-jungle-cafe-halifax) in Brighouse charges £350 for up to 25 children for a 1 hour 45 minute private party on Saturdays and Sundays. [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) charges £150 for two hours of exclusive hire, £150 for a themed party and £200 with staff provided, with children's lunch boxes at £4 each. [Sunny Gym Soft Play Centre](/soft-play/halifax/sunny-gym-soft-play-centre-halifax) advertises parties at £13 per child. [PB's Play Village](/soft-play/halifax/pb-s-play-village-halifax), [The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax), [Little Monkeys Play Centre](/soft-play/halifax/little-monkeys-play-centre-halifax) and [Airtime Halifax](/soft-play/halifax/airtime) also take party bookings — Airtime's include 60 minutes in the park, a party host and 45 minutes in its party area — but none publishes a party price, so ask each venue directly.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "[The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) is the clearest SEN option in Halifax itself: it has a sensory room, runs SEN sessions, and hosts a monthly Calderdale National Autistic Society meet on the second Friday of each month. [Little Monkeys Play Centre](/soft-play/halifax/little-monkeys-play-centre-halifax) in Sowerby Bridge is listed as SEN-friendly in our data and has sensory toys, fibre optics and an illuminated sensory floor, but its own website does not publish SEN session times, so ask the venue what it runs and when. [Play Palace](/soft-play/halifax/play-palace-halifax) has a sensory play area, and [Playtopia Play Centre](/soft-play/halifax/playtopia-play-centre) in Mytholmroyd has an under-2s sensory area.",
          "Smaller, calmer venues suit children who find big frames overwhelming: [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) has a quieter room with books and colouring alongside its main play space, and [Little Humans Play Company](/soft-play/halifax/little-humans-play-company-halifax) in Sowerby Bridge is a small, cosy space for birth to 5 years with bookable 90-minute sessions and no drop-ins. No venue on this page advertises a regular weekly SEN session, so check times with each venue before travelling.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "Most of Halifax's soft play tops out at age 5 or 6 — PB's Play Village, Sunny Gym, Little Monkeys, Little Humans, Babyccinos and The Spinning Top are all aimed at under-6s, and Little Grandma's at under-7s. For older children, [Airtime Halifax](/soft-play/halifax/airtime) is the trampoline park: angled trampoline beds, an airbag, foam pits, battle beams, basketball, cardio walls and Valo Jump, plus a new four-floor Activity Zone and a Play Time soft play for up to 5s. [Playtopia Play Centre](/soft-play/halifax/playtopia-play-centre) in Mytholmroyd goes up to age 12, with a three-storey frame for ages 5–12 including a sports arena and a ride-on track. [Play Palace](/soft-play/halifax/play-palace-halifax) takes ages 0–11, with a sports zone, a mini football pitch and an indoor basketball court, and [Charlie Fastrax](/soft-play/halifax/charlie-fastrax-halifax) is for ages 3–12, with a multi-storey frame, ball pools and three slides — and over-5s can also try family snowtubing at the Halifax Ski Slope on the same site. [Tumbles Play Gym](/soft-play/halifax/tumbles-play-gym-halifax) in Cleckheaton is for birth to age 8, with trampoline pods alongside its soft play and role-play pods.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Halifax?',
        answer:
          "The cheapest published prices are at [Little Grandma's Play Gym Ltd](/soft-play/halifax/little-grandma-s-play-gym-ltd-halifax) in Elland: £1 for under-1s, £2 for ages 1–2 and £4 for ages 2 and over, with adults free. In Halifax itself, [Sunny Gym Soft Play Centre](/soft-play/halifax/sunny-gym-soft-play-centre-halifax) charges £2, £3 or £5 depending on age with adults free, and [The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) charges from £1.50 for under-1s. Prices as published on 3 December 2026.",
      },
      {
        question: 'Which soft play in Halifax is best for toddlers?',
        answer:
          "[PB's Play Village](/soft-play/halifax/pb-s-play-village-halifax) is for ages 0–6 with 13 role-play areas and an under-2s area, [Sunny Gym Soft Play Centre](/soft-play/halifax/sunny-gym-soft-play-centre-halifax) is for ages 0–6 with a baby area, and [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) is a calm Montessori-style space for babies and toddlers up to age 6. In Sowerby Bridge, [Little Monkeys Play Centre](/soft-play/halifax/little-monkeys-play-centre-halifax) is exclusively for ages 0–5 with a large baby and toddler area, and [Little Humans Play Company](/soft-play/halifax/little-humans-play-company-halifax) is a cosy space for birth to 5 years. [Babyccinos Jungle Cafe](/soft-play/halifax/babyccinos-jungle-cafe-halifax) in Brighouse is for ages 6 and under.",
      },
      {
        question: 'Is there SEN-friendly soft play in Halifax?',
        answer:
          "[The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) has a sensory room, runs SEN sessions and hosts a monthly Calderdale National Autistic Society meet on the second Friday of each month. [Little Monkeys Play Centre](/soft-play/halifax/little-monkeys-play-centre-halifax) in Sowerby Bridge is listed as SEN-friendly and has sensory toys and an illuminated sensory floor, but does not publish SEN session times — ask the venue. [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) has a quieter room, and [Play Palace](/soft-play/halifax/play-palace-halifax) has a sensory play area. No venue on this page advertises a regular weekly SEN session.",
      },
      {
        question: 'Where can I have a soft play party in Halifax?',
        answer:
          "[Play Palace](/soft-play/halifax/play-palace-halifax) charges £12 per child for a standard party and £15 deluxe, or £400 for private hire of the whole centre. [Charlie Fastrax](/soft-play/halifax/charlie-fastrax-halifax) charges £14 per child for its pizza party, and [Little Grandma's Play Gym Ltd](/soft-play/halifax/little-grandma-s-play-gym-ltd-halifax) in Elland charges £11.50 per child (minimum 10). [Tumbles Play Gym](/soft-play/halifax/tumbles-play-gym-halifax) in Cleckheaton charges £165 for 13 children for a private party, and [Babyccinos Jungle Cafe](/soft-play/halifax/babyccinos-jungle-cafe-halifax) in Brighouse charges £350 for up to 25 children. [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) charges £150 for two hours of exclusive hire.",
      },
      {
        question: 'Which soft play near Halifax opens latest?',
        answer:
          "[Playtopia Play Centre](/soft-play/halifax/playtopia-play-centre) in Mytholmroyd stays open latest, until 6:30pm on Saturdays and Sundays (9:30am–6pm Monday to Friday). [Airtime Halifax](/soft-play/halifax/airtime) runs Bounce to the Beat on Friday nights from 6–8pm. [Charlie Fastrax](/soft-play/halifax/charlie-fastrax-halifax) is open until 7pm on Fridays and Saturdays, and [Play Palace](/soft-play/halifax/play-palace-halifax) until 6pm. Most of the under-5s play cafés close by 2:30pm or 3:30pm, so check hours before you go.",
      },
      {
        question: 'Is there a trampoline park in Halifax?',
        answer:
          "Yes. [Airtime Halifax](/soft-play/halifax/airtime) in Ovenden is the trampoline park, with angled trampoline beds, an airbag, foam pits, battle beams and Valo Jump, plus a four-floor Activity Zone and a soft play area for up to 5s. Its after-school one-hour session is £5.75 (£7.95 with pizza and chips) in term time, and a family ticket for four people for one hour is £36 booked online. [Playtopia Play Centre](/soft-play/halifax/playtopia-play-centre) in Mytholmroyd has a ride-on track and sports arena rather than trampolines, and [The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) has a trampoline inside its play café.",
      },
      {
        question: 'Is there soft play in Halifax town centre?',
        answer:
          "Yes. [Play Palace](/soft-play/halifax/play-palace-halifax) is on W Parade in the town centre, for ages 0–11, and [Sunny Gym Soft Play Centre](/soft-play/halifax/sunny-gym-soft-play-centre-halifax) is on Dispensary Walk, for ages 0–6. The other Halifax venues are just outside the centre: [Charlie Fastrax](/soft-play/halifax/charlie-fastrax-halifax) on Bradford Old Road, [PB's Play Village](/soft-play/halifax/pb-s-play-village-halifax) on Holdsworth Road and [The Play Mill Café](/soft-play/halifax/the-play-mill-caf-halifax) on Shaw Lane, with [Airtime Halifax](/soft-play/halifax/airtime) in Ovenden and [The Spinning Top](/soft-play/halifax/the-spinning-top-halifax) at Wainstalls.",
      },
    ],
  },
  lincoln: {
    // Prices, hours, ages, toddler/SEN/party details read from each venue's own
    // website on 3 December 2026 (see verification notes). Prices found for 14
    // of the 21 rows: Playzone, Fun Farm Lincoln, Fun Farm Grantham, Crazee
    // Bongos, Robin Hood, My Playful World, Little Lincoln, Children's Links,
    // Anni-Kids, Tattershall Farm Park, AirHop, Playworld Gainsborough parties,
    // Beehive parties and Lincoln Zoo parties. No general admission price could
    // be found for Bounce Central (open-jump price sits behind its booking
    // widget; its Toddler Time £12.95 is from a social post and flagged
    // [VERIFY]), Whisby Playbarn, ONE NK or Yarborough Leisure Centre, so none
    // is quoted for them. Kids Hub Nettleham's £3.50 is from third-party
    // listings, not its own site. Playworld Gainsborough admission (£5.75-£8.50)
    // and Tattershall party prices are third-party too. Crazee Bongos is in
    // Sleaford (NG34), Fun Farm Grantham in Grantham (NG31), My Playful World
    // in Tuxford (NG22), Robin Hood in Newark (NG24), Playworld in Gainsborough
    // (DN21), The Beehive in New Ollerton (NG22), Tattershall Farm Park in
    // Tattershall (LN4) and Lincoln Zoo at Newball near Langworth (LN3) — none
    // of those is in Lincoln itself and each is named in its real town below.
    // The Hykeham Manor is a JD Wetherspoon pub with no soft play found and The
    // Soft Play People is a hire/entertainment business, so neither is named as
    // a venue. ONE NK and Yarborough Leisure Centre are leisure centres whose
    // parties are pool- or hall-based; no drop-in soft play was verified for
    // either, so neither is described as a soft play centre. Anni-Kids' own
    // opening-hours page says Saturdays and Sundays 9am-5pm only, but also
    // lists after-school play 3-5pm in term time, and third-party listings say
    // weekdays 9am-3pm — check before travelling. Robin Hood's exclusive-hire
    // price is £320-£390 on its own site but £360 on its booking site.
    // Title kept: Lincoln is a benchmark hub in the 12 Nov title comparison.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'scunthorpe', label: 'Scunthorpe' },
      { slug: 'skegness', label: 'Skegness' },
    ],
    sections: [
      {
        heading: 'Soft play in Lincoln: where it is',
        paragraphs: [
          "Lincoln itself has two big soft play frames. [Playzone](/soft-play/lincoln/playzone-lincoln) on Cross Street is the city-centre option, with four giant slides and a dedicated under-4s area for ages 0–14, and [Fun Farm Lincoln Family Entertainment Centre](/soft-play/lincoln/fun-farm-lincoln-family-entertainment-centre-lincoln) on Stephenson Road in North Hykeham has a four-storey maze, laser tag and bowling, with an age limit of 12. [Anni-Kids Lincoln](/soft-play/lincoln/anni-kids) on Crofton Cl in the Allenby estate is open at weekends, 9am–5pm, with a sensory room and laser tag parties. [Little Lincoln](/soft-play/lincoln/little) at the Carlton Centre is a role-play café for ages 0–7, with nine miniature Lincoln businesses, and [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) at Witham Park House on Waterside South is a charity-run toy library and soft play area for ages 0–5.",
          "North of the city, [Kids Hub Nettleham](/soft-play/lincoln/kids-hub-nettleham-lincoln) at the Community Hub on East Street in Nettleham is for ages 4 and under only, open weekday mornings until 1pm. South of the city, [Whisby Garden Centre Playbarn](/soft-play/lincoln/whisby-garden-centre-playbarn-lincoln) on Whisby Road combines an indoor Play Barn with an animal park, lakes and a garden centre. The two trampoline parks are both on the northern edge of the city: [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) at the Carlton Centre on Outer Circle Road, with a Jurassic Jungle soft play area, and [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) on Dixon Close, Sunningdale Trading Estate. The highest-rated venues we list are [My Playful World](/soft-play/lincoln/my-playful-world-lincoln) at 4.9 from 73 reviews, [Robin Hood Entertainment & Soft Play](/soft-play/lincoln/robin-hood-entertainment-soft-play-lincoln) at 4.8 from 384 and [The Beehive](/soft-play/lincoln/the-beehive-lincoln) at 4.8 from 106, followed by [Tattershall Farm Park](/soft-play/lincoln/tattershall-farm-park-lincoln) at 4.7 from 1,869; the most-reviewed are [Lincoln Zoo](/soft-play/lincoln/lincoln-zoo-a-wild-family-day-out-in-lincolnshire-lincoln) (4.6 from 2,473), Tattershall Farm Park, Jump Inc (4.4 from 1,033) and Fun Farm Lincoln (4.3 from 888).",
          "The rest of this page covers the towns around Lincoln, and they are not Lincoln venues. In Sleaford there is [Crazee Bongos](/soft-play/lincoln/crazee-bongos-lincoln) on East Road (NG34), a three-level frame with an under-4s area; in Grantham, [Fun Farm Grantham](/soft-play/lincoln/fun-farm-grantham-lincoln) on Dysart Road (NG31), next to Grantham Bowl; in Newark, [Robin Hood Entertainment & Soft Play](/soft-play/lincoln/robin-hood-entertainment-soft-play-lincoln) at Malt Park (NG24); in Gainsborough, [Playworld Gainsborough](/soft-play/lincoln/playworld-gainsborough-lincoln) on Lusher Way (DN21); in Tuxford, [My Playful World](/soft-play/lincoln/my-playful-world-lincoln) on Ollerton Road (NG22), a role-play town for ages 0–7; and in New Ollerton, [The Beehive](/soft-play/lincoln/the-beehive-lincoln) on Darwin Drive (NG22). East of the city, [Tattershall Farm Park](/soft-play/lincoln/tattershall-farm-park-lincoln) at Tattershall (LN4) has a two-storey soft play barn with a separate under-5s area, and [Lincoln Zoo](/soft-play/lincoln/lincoln-zoo-a-wild-family-day-out-in-lincolnshire-lincoln) at Newball near Langworth (LN3 5DQ) is a wildlife park with an outdoor play area and indoor sand play. For Scunthorpe, see [soft play in Scunthorpe](/soft-play/scunthorpe); for Skegness, see [soft play in Skegness](/soft-play/skegness).",
        ],
      },
      {
        heading: 'Prices: what a session costs',
        paragraphs: [
          "The cheapest play is at the community end: [Kids Hub Nettleham](/soft-play/lincoln/kids-hub-nettleham-lincoln) is £3.50 for ages 4 and under, with under-6-months and parents free, and [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) is £7.50 for non-members over 12 months (£3.50 under 12 months), or £4.50 for members with under-1s free — family membership is £32 a year. [Little Lincoln](/soft-play/lincoln/little) is £8 per child aged 1 and over and £3.50 for 6–12-month-olds (under-6-months free with a paying sibling) for a 90-minute session, with one adult included. [My Playful World](/soft-play/lincoln/my-playful-world-lincoln) in Tuxford is £7 per child over 12 months with a squash, or £10 with a picnic platter or hot children's meal, for 90 minutes; infants under 12 months are £3.50 or free with a paying child, and adults are £2 or free with a paying child.",
          "[Anni-Kids Lincoln](/soft-play/lincoln/anni-kids) is £6.90 off-peak and £8.50 at peak times (Saturdays, Sundays and half term), with under-1s £1.50 (0–6 months free), adults £1.50 and after-school play £5.50 (3–5pm in term time). [Crazee Bongos](/soft-play/lincoln/crazee-bongos-lincoln) in Sleaford is £6.25 for under-4s and £7.15 for ages 4 and over on term-time weekdays, £6.95 and £7.95 at weekends and in school holidays, with adults £2 and under-1s free — those are online prices, and walk-ins pay about 10% more. [Fun Farm Grantham](/soft-play/lincoln/fun-farm-grantham-lincoln) is a flat £7.49 for ages 6 months to 12 years, with under-6-months free and adults and non-playing 13–18-year-olds £2.49.",
          "In Lincoln itself, [Playzone](/soft-play/lincoln/playzone-lincoln) is £5.50 for ages 0–3 and £8.50 for ages 4–14 off-peak (term-time weekdays), and £6.50 and £10.50 at peak times (weekends, school holidays and bank holidays), with adults £1.75 and under-1s free with a paying sibling; peak sessions last two hours. [Fun Farm Lincoln Family Entertainment Centre](/soft-play/lincoln/fun-farm-lincoln-family-entertainment-centre-lincoln) is £9.75 per child on term-time weekdays (£8.75 booked online) and £11.25 at weekends and in school holidays (£10.50 online), with a Toddler Time rate of £8.45 (£7.45 online) for under-5s on term-time weekday mornings, adults £2.50 (£2 online), 6–11-month-olds £3.25 (£2.75 online) and 0–5-month-olds free. [Robin Hood Entertainment & Soft Play](/soft-play/lincoln/robin-hood-entertainment-soft-play-lincoln) in Newark is £9 for one child over 1, £8.50 per child for two or more, £5 for under-1s and £2 per adult, with a children's meal deal at £4.50.",
          "At the dearer end, [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) charges £13.95 for a 60-minute Open Jump, £17.95 for 90 minutes and £21.45 for two hours (ages 4 and over), with Toddler Takeover for ages 1–6 from £7.95. [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) does not publish an open-jump price on its own website — check before booking — and its Toddler Time for ages 4 and under, including a toddler meal, is listed at £12.95. [Tattershall Farm Park](/soft-play/lincoln/tattershall-farm-park-lincoln) is £7.95 per person on term-time weekdays and £10.95 at weekends and in school holidays when booked in advance, with walk-ins paying £2 more per person and under-2s free — that covers the whole farm, including the soft play barn. [Lincoln Zoo](/soft-play/lincoln/lincoln-zoo-a-wild-family-day-out-in-lincolnshire-lincoln) admission is £17.50 for adults and £15 for children booked online, with under-2s free. We could not find a published general admission price for [Whisby Garden Centre Playbarn](/soft-play/lincoln/whisby-garden-centre-playbarn-lincoln), [The Beehive](/soft-play/lincoln/the-beehive-lincoln) or [Playworld Gainsborough](/soft-play/lincoln/playworld-gainsborough-lincoln) — Playworld's booking site lists children aged 1 and over from £5.75 to £8.50, babies aged 3–12 months £2 and adults £1 on weekdays (£1.50 at weekends), so confirm before travelling. Prices as published on each venue's own website on 3 December 2026, except where noted.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Lincoln is well served for under-5s. [Kids Hub Nettleham](/soft-play/lincoln/kids-hub-nettleham-lincoln) takes ages 4 and under only, in one- or two-hour morning slots, and runs Tough Tray sensory play sessions. [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) is for ages 0–5, with a ball pool, role play, dressing up and sensory exploration, plus a hoist and adjustable changing table. [Little Lincoln](/soft-play/lincoln/little) is a role-play town for ages 0–7 with a baby area, and [My Playful World](/soft-play/lincoln/my-playful-world-lincoln) in Tuxford is a role-play town for ages 0–7 with a baby area for pre-walkers.",
          "[Playzone](/soft-play/lincoln/playzone-lincoln) has a dedicated under-4s soft play area, and its off-peak weekday sessions are aimed mainly at pre-school children. [Fun Farm Lincoln Family Entertainment Centre](/soft-play/lincoln/fun-farm-lincoln-family-entertainment-centre-lincoln) runs Toddler Time for under-5s on term-time weekday mornings (10am–2pm). [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) runs Toddler Time for ages 4 and under on term-time weekdays (10am–4pm), with trampolines, Jurassic Jungle soft play and a sensory room, and under-12-months go free. [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) runs Toddler Takeover for ages 1–6, with ride-ons, sensory toys and bubble time. [Crazee Bongos](/soft-play/lincoln/crazee-bongos-lincoln) in Sleaford and [Playworld Gainsborough](/soft-play/lincoln/playworld-gainsborough-lincoln) both have separate under-4s areas, [Fun Farm Grantham](/soft-play/lincoln/fun-farm-grantham-lincoln) has a baby area for under-18-months, and [Tattershall Farm Park](/soft-play/lincoln/tattershall-farm-park-lincoln) has a separate under-5s area in its soft play barn plus a toddler play room.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "The cheapest per-child parties are at [Playworld Gainsborough](/soft-play/lincoln/playworld-gainsborough-lincoln): a Party Box party from £10 per child, a Pizza Party from £12 and a Mixed Buffet Party from £14, with private hire from £200. [Playzone](/soft-play/lincoln/playzone-lincoln) charges £13.50 per child for a hot food party and £14.50 for a cold buffet party (minimum 8 children), with 90 minutes of play, 30 minutes for food, a host and a free return ticket for the birthday child. [Fun Farm Lincoln Family Entertainment Centre](/soft-play/lincoln/fun-farm-lincoln-family-entertainment-centre-lincoln) charges £12.95 per child for its Deluxe Party and £15.95 for its Super Deluxe Party (minimum 10), with exclusive hire from £330 for 20 people with food. [Crazee Bongos](/soft-play/lincoln/crazee-bongos-lincoln) in Sleaford charges £12.95 per child (minimum 8), and its after-school private parties are £14.95 per child for 20–40 children.",
          "For bigger or themed parties, [Robin Hood Entertainment & Soft Play](/soft-play/lincoln/robin-hood-entertainment-soft-play-lincoln) in Newark charges £175 for up to 10 children for its Disco Room or Castle Room parties (£195 at weekends, extra children £10–£12), with exclusive hire from £320 for up to 20 children. [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) parties start at £14.95 per person off-peak, with one hour of jumping and 40 minutes in a party room or on the mezzanine. [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) parties start at £13.95 per person for its Essential party, £14.45 for Toddler Takeover, £22.95 for Premium 90 and £26.95 for Ultimate. [Little Lincoln](/soft-play/lincoln/little) charges £16 per child for a session party (up to 8 children), £285 for exclusive hire for up to 15 children and £335 for its premium party. [The Beehive](/soft-play/lincoln/the-beehive-lincoln) in New Ollerton charges £150 for 10 children for its Bumble Bee party (early-bird price; £175 standard), £350 for 20 children for exclusive hire, and up to £540 for its three-hour Ultimate Bee. [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) offers exclusive party hire on Sunday afternoons for £105 for members and £115 for non-members. Yarborough Leisure Centre runs a bouncy castle party with soft play for £180 (maximum 20 children, weekends only), and [ONE NK](/soft-play/lincoln/one-nk-lincoln) in North Hykeham runs pool parties instead. [Anni-Kids Lincoln](/soft-play/lincoln/anni-kids), [Kids Hub Nettleham](/soft-play/lincoln/kids-hub-nettleham-lincoln) and [Fun Farm Grantham](/soft-play/lincoln/fun-farm-grantham-lincoln) also take party bookings; ask each venue for current prices.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "[Playzone](/soft-play/lincoln/playzone-lincoln) runs a dedicated SEND session every Tuesday morning in term time, 10–11:30am, for adults with special educational needs and disabilities: £6.50 per service user, with carers free. [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) runs SEN sessions every Sunday morning, 9–10am, for children and adults with additional needs and their siblings only, with carers free. [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) runs SEN sessions with softer lighting and reduced noise, from £9.45 per person. [Anni-Kids Lincoln](/soft-play/lincoln/anni-kids) advertises SEN sessions and has a sensory room at £3.50 for 30 minutes.",
          "[Robin Hood Entertainment & Soft Play](/soft-play/lincoln/robin-hood-entertainment-soft-play-lincoln) in Newark includes its sensory room in general admission for babies, non-walkers and children with SEN, and lists separate sensory sessions at £3.50. [The Beehive](/soft-play/lincoln/the-beehive-lincoln) in New Ollerton runs sensory and soft play sessions with a sensory room included. [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) is built around inclusive play for ages 0–5, with a hoist, an adjustable changing table and a range of SEN toys chosen with guidance from SEN teachers. Smaller, calmer venues such as [Kids Hub Nettleham](/soft-play/lincoln/kids-hub-nettleham-lincoln) (ages 4 and under only, morning sessions) and [Little Lincoln](/soft-play/lincoln/little) (90-minute sessions, one adult included) suit children who find big frames overwhelming. Session times change, so ask each venue what is running and when.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "Lincoln has two trampoline parks. [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) at the Carlton Centre has a 40-bed trampoline arena and Jurassic Jungle soft play, open 9:30am–7pm Sunday to Thursday and until 10pm on Fridays for its Twilight Night (7–9:45pm). [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) on Dixon Close is for ages 4 and over, with Open Jump at £13.95 for 60 minutes, £17.95 for 90 minutes and £21.45 for two hours, plus Toddler Takeover for ages 1–6, SEN sessions and After Dark sessions on Friday and Saturday evenings; it is open until 8pm on Fridays and Saturdays in term time.",
          "Most of the soft play frames top out at age 12 to 14 — [Playzone](/soft-play/lincoln/playzone-lincoln) goes up to 14 and [Fun Farm Lincoln Family Entertainment Centre](/soft-play/lincoln/fun-farm-lincoln-family-entertainment-centre-lincoln) to 12, while [Fun Farm Grantham](/soft-play/lincoln/fun-farm-grantham-lincoln) goes up to 12. [Playzone](/soft-play/lincoln/playzone-lincoln) also runs an adult and student night every Tuesday, 6:30–8:30pm, at £9.75 per person (ages 16 and over only). For a full day out, [Tattershall Farm Park](/soft-play/lincoln/tattershall-farm-park-lincoln) combines its soft play barn with farm animals, a 25-metre zip wire, jumping pillows and sand play, open daily 10am–4pm in winter (10am–5pm in summer), and [Lincoln Zoo](/soft-play/lincoln/lincoln-zoo-a-wild-family-day-out-in-lincolnshire-lincoln) at Newball near Langworth pairs its animals with an outdoor play area and indoor sand play, with parties at £14.95 per child.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Lincoln?',
        answer:
          "The cheapest session we found is [Kids Hub Nettleham](/soft-play/lincoln/kids-hub-nettleham-lincoln) at £3.50 for ages 4 and under, with under-6-months and parents free. [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) is £4.50 for members over 12 months (£7.50 for non-members). [Playzone](/soft-play/lincoln/playzone-lincoln) is £5.50 for ages 0–3 off-peak on term-time weekdays, and [Anni-Kids Lincoln](/soft-play/lincoln/anni-kids) is £5.50 for after-school play (3–5pm in term time). Prices as published on the venues' own websites on 3 December 2026, except Kids Hub, whose price is from third-party listings.",
      },
      {
        question: 'Which soft play in Lincoln is best for toddlers?',
        answer:
          "[Kids Hub Nettleham](/soft-play/lincoln/kids-hub-nettleham-lincoln) takes ages 4 and under only, and [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) is built for ages 0–5 with a ball pool and sensory play. [Little Lincoln](/soft-play/lincoln/little) is a role-play town for ages 0–7, and [My Playful World](/soft-play/lincoln/my-playful-world-lincoln) in Tuxford is a role-play town for ages 0–7 with a baby area for pre-walkers. [Playzone](/soft-play/lincoln/playzone-lincoln) has a dedicated under-4s area, [Fun Farm Lincoln Family Entertainment Centre](/soft-play/lincoln/fun-farm-lincoln-family-entertainment-centre-lincoln) runs Toddler Time for under-5s on term-time weekday mornings, and [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) runs Toddler Time for ages 4 and under with a toddler meal included.",
      },
      {
        question: 'Which soft play near Lincoln opens latest?',
        answer:
          "[Bounce Central Lincoln](/soft-play/lincoln/bounce-central) stays open latest: until 10pm on Fridays for its Twilight Night (7–9:45pm), and until 7pm on other days. [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) is open until 8pm on Fridays and Saturdays. [Playzone](/soft-play/lincoln/playzone-lincoln) is open until 6pm Monday to Saturday (5pm on Sundays), with an adult and student night on Tuesdays until 8:30pm. Most of the under-5s venues close by 1pm or 2:30pm, so check hours before you go.",
      },
      {
        question: 'Is there SEN-friendly soft play in Lincoln?',
        answer:
          "Yes. [Playzone](/soft-play/lincoln/playzone-lincoln) runs a dedicated SEND session every Tuesday morning in term time (10–11:30am, £6.50 per service user, carers free), and [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) runs SEN sessions every Sunday morning (9–10am, carers free). [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) runs SEN sessions with softer lighting and reduced noise from £9.45. [Anni-Kids Lincoln](/soft-play/lincoln/anni-kids) advertises SEN sessions and has a sensory room, [Robin Hood Entertainment & Soft Play](/soft-play/lincoln/robin-hood-entertainment-soft-play-lincoln) in Newark includes its sensory room in general admission for babies, non-walkers and children with SEN, and [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) has a hoist, an adjustable changing table and SEN toys.",
      },
      {
        question: 'Where can I have a soft play party in Lincoln?',
        answer:
          "The cheapest per-child parties are [Playworld Gainsborough](/soft-play/lincoln/playworld-gainsborough-lincoln) from £10 per child and [Playzone](/soft-play/lincoln/playzone-lincoln) at £13.50 (hot food) or £14.50 (buffet) per child, minimum 8. [Fun Farm Lincoln Family Entertainment Centre](/soft-play/lincoln/fun-farm-lincoln-family-entertainment-centre-lincoln) charges £12.95 per child for its Deluxe Party and £15.95 for Super Deluxe, [Crazee Bongos](/soft-play/lincoln/crazee-bongos-lincoln) in Sleaford £12.95 per child, and [Robin Hood Entertainment & Soft Play](/soft-play/lincoln/robin-hood-entertainment-soft-play-lincoln) in Newark £175 for up to 10 children. [Little Lincoln](/soft-play/lincoln/little) charges £16 per child for a session party or £285 for exclusive hire, and [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) parties start at £14.95 per person. Prices as published on 3 December 2026.",
      },
      {
        question: 'Are there trampoline parks in Lincoln?',
        answer:
          "Yes, two. [Bounce Central Lincoln](/soft-play/lincoln/bounce-central) at the Carlton Centre has a trampoline arena and Jurassic Jungle soft play, with Toddler Time for ages 4 and under and a Friday Twilight Night until 10pm. [Jump Inc by AirHop Adventure & Trampoline Park Lincoln](/soft-play/lincoln/jump-inc-by-airhop-adventure-trampoline-park) on Dixon Close is for ages 4 and over: Open Jump is £13.95 for 60 minutes, £17.95 for 90 minutes and £21.45 for two hours, with Toddler Takeover for ages 1–6 and SEN sessions. Bounce Central does not publish an open-jump price on its own website, so check before booking.",
      },
      {
        question: 'Is there soft play in Lincoln city centre?',
        answer:
          "The nearest soft play frame to the centre is [Playzone](/soft-play/lincoln/playzone-lincoln) on Cross Street, open 10am–6pm Monday to Saturday and 10am–5pm on Sundays, for ages 0–14. [Little Lincoln](/soft-play/lincoln/little) at the Carlton Centre is a role-play café for ages 0–7, with three 90-minute sessions a day (9:30–11am, 11:30am–1pm and 1:15–2:45pm). [Children's Links Toy Library and Soft Play](/soft-play/lincoln/children-s-links-toy-library-and-soft-play-lincoln) on Waterside South is open Monday, Tuesday, Thursday and Friday, 10am–2:30pm. The trampoline parks and [Fun Farm Lincoln Family Entertainment Centre](/soft-play/lincoln/fun-farm-lincoln-family-entertainment-centre-lincoln) are on the edge of the city, in North Hykeham and the Carlton Centre area.",
      },
    ],
  },
  bolton: {
    // Prices, hours, ages, toddler/SEN/party details read from each venue's own
    // website on 3 December 2026 (see verification notes). Prices were found for
    // all five Bolton-proper (BL-postcode) venues: Amazonia, Bee Hive Wacky
    // Warehouse, Fun Valley, Party and Play Funhouse and Playtopia.
    // Live page (checked 3 Dec 2026) lists 13 venues; data/generated/venues.json
    // has 17 rows with townSlug 'bolton'. The four missing from the live page are
    // Gulliver's World (WA5, Warrington), Oasis Family Leisure Centres (PR1,
    // Preston), Velocity Trampoline Park (WN3, Wigan) and Wacky World Inflatable
    // Park (PR1, Preston) — presumably moved/retired in the 2 Dec Neon moves.
    // Only 5 of the 13 live venues are Bolton proper (BL postcodes); the rest are
    // in Warrington (Fun2b, Giggles Play Mill, Gravity Active), Preston (Mini's),
    // Haslingden/Rossendale (Monkey Playland), Golborne/Wigan (Treetops), St Helens
    // (Willowbees) and Chorley (reBel Social), and are named as such below, not as
    // Bolton venues. No 'warrington', 'st-helens' or 'leigh' hub exists in
    // towns.json, so no hub links are given for those towns.
    // Price conflicts flagged [VERIFY]: Amazonia's booking site charges £4 (1-3)
    // and £6 (4+) but amazonia.co.uk still shows £3.50/£5.50; Bee Hive's venue page
    // shows 10am-7pm daily while the Wacky Warehouse FAQ says 9am-7pm, 9am-8pm
    // Fri/Sat, and its Tots Club page says £4.00 against £4.50 on the venue page;
    // Monkey Playland's party page says parties from £129.99 but its homepage says
    // from £119.99 for 10 children. Gravity Active Warrington is listed as
    // permanently closed by Funzaroo and as closed in a Google-derived listing, so
    // no price is quoted for it. Velocity Wigan is also listed as permanently
    // closed by Funzaroo although its own site still lists the park — no closure
    // asserted here. Jump Xtreme & That Fun Place Bolton (Trinity Retail Park,
    // BL2 1HY, rated 4.3 from 1,007 reviews) is a real Bolton trampoline park and
    // soft play centre that is NOT in our directory at all. Playtopia Bolton is
    // closed 14-16 Dec for maintenance, per a notice on playtopiauk.com.
    // Title kept: Bolton is a benchmark hub in the 12 Nov title comparison.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'manchester', label: 'Manchester' }],
    sections: [
      {
        heading: 'Soft play in Bolton: where it is',
        paragraphs: [
          "Bolton itself has five soft play centres. In the town centre, [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston) is in the Vaults at Market Place Shopping Centre on Knowsley Street (BL1 2AL), with a main frame for ages 4 to 14, a smaller frame for under-3s and an 18-hole adventure golf course next door. North of the centre on Blackburn Road, [Fun Valley bolton](/soft-play/bolton/fun-valley-bolton-bolton-preston) (BL1 8DT) is a big frame for ages 0 to 13 with a toddler play frame, a cafe and free parking. In Breightmet, [Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) (BL2 6QY) is on Millfield Road at Boundary Industrial Estate, and in Lostock, [Bee Hive Wacky Warehouse](/soft-play/bolton/bee-hive-wacky-warehouse-bolton-preston) (BL6 4BA) is at the Bee Hive pub on Chorley New Road. In Westhoughton, [Party and Play Funhouse Bolton](/soft-play/bolton/party-and-play-funhouse-bolton-bolton-preston) (BL5 3XA) is on Barrs Fold Close at Wingates Industrial Estate, with indoor and outdoor play for babies, toddlers and children up to 12.",
          "The highest-rated Bolton venue we list is [Fun Valley bolton](/soft-play/bolton/fun-valley-bolton-bolton-preston) at 4.4 from 768 reviews, followed by [Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) at 4.3 from 137, [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston) at 4.2 from 442 and [Party and Play Funhouse Bolton](/soft-play/bolton/party-and-play-funhouse-bolton-bolton-preston) at 4.1 from 892. The highest-rated venue on this page overall is [reBel Social](/soft-play/bolton/rebel-social) at 4.8 from 184 reviews — but it is in Chorley (PR7), not Bolton, and its mini reBel soft play is for under-7s only.",
          "The rest of this page covers the towns around Bolton, and they are not Bolton venues. Warrington has [Fun2b Indoor Play and Party Centre](/soft-play/bolton/fun2b-indoor-play-and-party-centre) and [Giggles Play Mill](/soft-play/bolton/giggles-play-mill) (both WA2), and Gulliver's World Theme Park (WA5), a theme park rather than soft play, so we do not list it. Gravity Active Warrington has permanently closed. Preston has [Mini's Party and Play Centre](/soft-play/bolton/mini-s-party-and-play-centre) on Lodge Street (PR1) and the inflatable park [Wacky World Inflatable Park](/soft-play/preston/wacky-world-inflatable-park) (PR1), now listed under Preston. Haslingden has [Monkey Playland](/soft-play/bolton/monkey-playland) (BB4), Golborne has [Treetops Play and Party Cafe](/soft-play/bolton/treetops-play-and-party-cafe) (WA3), and St Helens has [WILLOWBEES Adventure Play](/soft-play/bolton/willowbees-adventure-play) (WA12). For Manchester, see [soft play in Manchester](/soft-play/manchester).",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Bolton',
        paragraphs: [
          "The cheapest Bolton session is at [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston): £4 for ages 1 to 3 and £6 for ages 4 and over, with adults £1.20 and under-1s free — though its older site still shows £3.50 and £5.50, so confirm before you go. Its golf is £8 on its own, or £10 for a golf and play combo. [Bee Hive Wacky Warehouse](/soft-play/bolton/bee-hive-wacky-warehouse-bolton-preston) is £6 per child, with adults and under-12-months free, and a Tots Club at £4.50 per child, 9am to 3pm on term-time weekdays for under-5s. [Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) is £5.50 per child off-peak and £7.95 at peak when booked online (£6.50 and £8.50 as a walk-in), for ages 1 to 12, with adults £1 — booking online saves £1 a child.",
          "[Fun Valley bolton](/soft-play/bolton/fun-valley-bolton-bolton-preston) is £7 for ages 12 months to under 4 and £8 for ages 4 to 13, with adults £1.50 and under-12-months £7, or free when accompanied by a paying sibling, for two-hour sessions. [Party and Play Funhouse Bolton](/soft-play/bolton/party-and-play-funhouse-bolton-bolton-preston) is the dearest of the five: £11.45 per child aged 1 to 12 off-peak and £13.45 at peak, with babies aged 4 to 11 months at £6.95, babies 0 to 3 months free, non-playing adults £3.25 off-peak and £4.49 at peak, and a family ticket (2 adults and 2 children) at £27 off-peak and £32 at peak; walk-ins pay a 50p surcharge. Sessions there last up to two hours.",
          "Around Bolton, [Monkey Playland](/soft-play/bolton/monkey-playland) in Haslingden charges £5 for ages 6 months to 1 year, £6 for ages 1 to 2, £7.50 for ages 2 to 3 and £8.50 for ages 3 and over on Fridays, weekends and holidays, with under-6-months free, one adult free and extra adults £2, plus £5.50 for its Game Zone. [Mini's Party and Play Centre](/soft-play/bolton/mini-s-party-and-play-centre) in Preston is £6.75 for ages 12 months and over in term time (£7.75 at weekends and in half term), £3.50 for ages 6 to 11 months (£4.25 at weekends), under-5-months free and adults £1 at weekends. [Treetops Play and Party Cafe](/soft-play/bolton/treetops-play-and-party-cafe) in Golborne is £7 per child on term-time weekdays and £9.50 at weekends and in school holidays, with adults £1 and babies under 12 months £1 when accompanied by a paying child. We could not find published prices for Fun2b, Giggles Play Mill or Willowbees, so check with them directly. Prices as published on each venue's own website on 3 December 2026, except where noted.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "[Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) is the one venue on this page listed with a toddler area: its own site describes a separate area for under-2s, plus a two-storey toddler frame for ages 2 to 5 and a sensory section. [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston) has a smaller frame for under-3s alongside its main frame for ages 4 to 14, and [Fun Valley bolton](/soft-play/bolton/fun-valley-bolton-bolton-preston) has a toddler play frame as well as its main frame. [Party and Play Funhouse Bolton](/soft-play/bolton/party-and-play-funhouse-bolton-bolton-preston) has age-specific areas for babies and toddlers, and charges babies aged 4 to 11 months £6.95, with babies 0 to 3 months free.",
          "The Wacky Warehouse Tots Club at [Bee Hive Wacky Warehouse](/soft-play/bolton/bee-hive-wacky-warehouse-bolton-preston) is for under-5s only on term-time weekday mornings, 9am to 3pm, at £4.50 per child. Around Bolton, [Monkey Playland](/soft-play/bolton/monkey-playland) in Haslingden has a toddler area and a baby play area, and [Mini's Party and Play Centre](/soft-play/bolton/mini-s-party-and-play-centre) in Preston has a separate toddler frame and a baby area, with under-5-months free. [reBel Social](/soft-play/bolton/rebel-social) in Chorley runs themed weekday sessions for little ones — Play-Doh on Mondays (£10 per child), Baby Beats nursery rhymes on Tuesdays at the standard soft play price, Crafty Club on Thursdays (£8) and Tiny Dancers on Fridays (£8) — all 11:30am to 1pm, for under-7s.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "The cheapest per-child party in Bolton itself is at [Bee Hive Wacky Warehouse](/soft-play/bolton/bee-hive-wacky-warehouse-bolton-preston): £12 per child, including play, food, a host and party bags. [Fun Valley bolton](/soft-play/bolton/fun-valley-bolton-bolton-preston) charges £15 per child for 105 minutes — 60 minutes of play and 45 minutes in a private food area, with invitations, hot food, unlimited squash and a host — and takes a £50 deposit. [Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) party packages start from £10 per child off-peak, with a Platinum private-hire package at £750 for up to 50 children and 50 adults. [Party and Play Funhouse Bolton](/soft-play/bolton/party-and-play-funhouse-bolton-bolton-preston) charges £25.20 per child for all three of its packages — Premium (12 to 20 children), Deluxe (20 to 30 children, from 4:30pm at weekends) and VIP exclusive hire (30 to 90 children) — including a private party room, host, picnic box, unlimited juice, party bag and invitations, plus a laser-tag party option for ages 6 and over. Amazonia offers exclusive hire of the whole venue after 6pm on Mondays, Tuesdays and Wednesdays and after 5:30pm on Sundays, but publishes no per-child party price.",
          "Around Bolton, [Monkey Playland](/soft-play/bolton/monkey-playland) in Haslingden has parties from £129.99, with an all-inclusive package at £199.99 for 10 children and exclusive venue hire from £450. [Mini's Party and Play Centre](/soft-play/bolton/mini-s-party-and-play-centre) in Preston has parties from £11.75 per child, including play, a party host and hot food. [Treetops Play and Party Cafe](/soft-play/bolton/treetops-play-and-party-cafe) in Golborne charges £180 for up to 15 children for a weekday after-school party, £15.99 per child at weekends (minimum 12), and £425 for VIP exclusive hire for up to 20 children. Package contents and prices change, so confirm with the venue before booking.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "[Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) is the one venue on this page marked SEN-friendly in our listings, and its own site says it welcomes children with additional needs and asks families to call ahead so it can accommodate them — but we could not verify a regular dedicated SEN session time for Bolton, so ring ahead. [Monkey Playland](/soft-play/bolton/monkey-playland) in Haslingden has a sensory room for babies and children with disabilities, alongside its toddler and baby areas.",
          "None of the other Bolton-proper venues advertises a dedicated SEN session on its own website. Smaller and quieter options are [Bee Hive Wacky Warehouse](/soft-play/bolton/bee-hive-wacky-warehouse-bolton-preston) on a term-time weekday morning, when its Tots Club is under-5s only, and [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston) on a weekday, when its soft play opens at 11am. Session times change, so ask each venue what is running and when.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "Bolton's own trampoline park is [Jump Xtreme & That Fun Place](/soft-play/bolton/jump-xtreme-trampoline-park-that-fun-place-bolton) at Trinity Retail Park (BL2 1HY), which combines trampolining for ages 4 and over with a three-level soft play area for under-10s, and is open Thursday to Monday 10am to 6pm in term time (closed Tuesdays and Wednesdays) and every day in school holidays. [Party and Play Funhouse Bolton](/soft-play/bolton/party-and-play-funhouse-bolton-bolton-preston) has laser tag for ages 6 and over as well as its soft play for up to-12s, and [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston) has an 18-hole adventure golf course alongside its frame for ages 4 to 14 — the golf runs until 10pm on Thursdays, Fridays and Saturdays, later than any soft play in town.",
          "Around Bolton, Velocity Trampoline Park in Wigan and Gravity Active Warrington have both permanently closed (Google lists both as permanently closed, and Velocity's website no longer loads). For a full day out, Gulliver's World Theme Park in Warrington is a theme park with rides and play areas rather than a soft play centre. For Manchester, see [soft play in Manchester](/soft-play/manchester).",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Bolton?',
        answer:
          "The cheapest child ticket we verified is at [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston): £4 for ages 1 to 3 and £6 for ages 4 and over, with adults £1.20 and under-1s free — though its older site still shows £3.50 and £5.50. [Bee Hive Wacky Warehouse](/soft-play/bolton/bee-hive-wacky-warehouse-bolton-preston) is £6 per child, with a term-time Tots Club at £4.50 for under-5s, and [Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) is £5.50 per child off-peak when booked online. Prices as published on the venues' own websites on 3 December 2026.",
      },
      {
        question: 'Which soft play in Bolton is best for toddlers?',
        answer:
          "[Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) is the one venue on this page listed with a toddler area, with a separate area for under-2s and a toddler frame for ages 2 to 5. [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston) has a smaller frame for under-3s, [Fun Valley bolton](/soft-play/bolton/fun-valley-bolton-bolton-preston) has a toddler play frame, and [Party and Play Funhouse Bolton](/soft-play/bolton/party-and-play-funhouse-bolton-bolton-preston) has age-specific areas for babies and toddlers. The Bee Hive's Tots Club is under-5s only on term-time weekday mornings.",
      },
      {
        question: 'Where can I have a soft play party in Bolton?',
        answer:
          "The cheapest per-child party in Bolton is £12 at [Bee Hive Wacky Warehouse](/soft-play/bolton/bee-hive-wacky-warehouse-bolton-preston). [Fun Valley bolton](/soft-play/bolton/fun-valley-bolton-bolton-preston) is £15 per child for 105 minutes, [Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) parties start from £10 per child off-peak with private hire at £750, and [Party and Play Funhouse Bolton](/soft-play/bolton/party-and-play-funhouse-bolton-bolton-preston) is £25.20 per child for its Premium, Deluxe and VIP packages. Around Bolton, Mini's in Preston starts from £11.75 per child and Monkey Playland in Haslingden from £129.99.",
      },
      {
        question: 'Is there SEN-friendly soft play in Bolton?',
        answer:
          "[Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) is the one venue on this page marked SEN-friendly in our listings; its own site says it welcomes children with additional needs and asks families to call ahead, but we could not verify a regular SEN session time. [Monkey Playland](/soft-play/bolton/monkey-playland) in Haslingden has a sensory room for babies and children with disabilities. None of the other Bolton venues advertises a dedicated SEN session, so ask each venue what it runs and when.",
      },
      {
        question: 'Is there a trampoline park in Bolton?',
        answer:
          "Yes — Jump Xtreme & That Fun Place at Trinity Retail Park (BL2 1HY) is Bolton's trampoline park, with trampolining for ages 4 and over and a soft play area for under-10s, open Thursday to Monday 10am to 6pm in term time and every day in school holidays. It is not yet listed in our directory, so we cannot link to it here. The nearest listed trampoline parks are Velocity in Wigan and Gravity Active in Warrington, but listings sites say both may have closed, so check before travelling.",
      },
      {
        question: 'Which soft play in Bolton opens latest?',
        answer:
          "For soft play, the [Bee Hive Wacky Warehouse](/soft-play/bolton/bee-hive-wacky-warehouse-bolton-preston) stays open latest — until 8pm on Fridays and Saturdays, and 7pm other days, with last admission an hour before closing — though its own site gives conflicting hours, so check before you go. [Playtopia Play Centre](/soft-play/bolton/playtopia-play-centre) is open until 6:30pm at weekends, [Fun Valley bolton](/soft-play/bolton/fun-valley-bolton-bolton-preston) until 6pm Tuesday to Sunday, and [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston) soft play closes at 6pm (5pm Sundays), although its adventure golf runs until 10pm from Thursday to Saturday.",
      },
      {
        question: 'Is there soft play in Bolton town centre?',
        answer:
          "Yes. [Amazonia Bolton](/soft-play/bolton/amazonia-bolton-bolton-preston) is in the Vaults at Market Place Shopping Centre on Knowsley Street, with a frame for ages 4 to 14, a smaller frame for under-3s and adventure golf. It is open 11am to 6pm Monday to Friday, 10am to 6pm on Saturdays and 11am to 5pm on Sundays. The other Bolton venues are outside the centre: Fun Valley on Blackburn Road, Playtopia in Breightmet, the Bee Hive in Lostock and Party and Play Funhouse in Westhoughton.",
      },
    ],
  },
  crewe: {
    // Crewe guide, checked 3 December 2026 against each venue's own website or Google listing.
    // Live page lists 7 venues; data export has 12 rows. The 5 extra rows (Lakemore Farm Park,
    // Shavington Leisure Centre, Holmes Chapel Community Centre, Polar Palace, UA Trampoline
    // Park Winsford) do not appear on the live page. Only 3 venues are in Crewe itself
    // (Funsters, UA Play, Tenpin); Playworld is in Shavington and the rest are in Holmes Chapel,
    // Congleton, Winsford, Alsager and Haslington, named in their real towns below.
    // Prices verified from own sites for Funsters, UA Play, Tenpin (bowling), The Play Hut,
    // UA Trampoline Park Winsford, Plough Inn Wacky Warehouse and Lakemore Farm Park.
    // Playworld, Just Kidding and Polar Palace do not publish entry prices online.
    // No Crewe blog post exists (/blog/best-soft-play-in-crewe 404s), so none is linked.
    // No Nantwich hub page exists (404), so it is not listed in nearbyHubs.
    // Price/hour conflicts are flagged [VERIFY] in the report, not in the text below.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'stoke', label: 'Stoke' }, { slug: 'stafford', label: 'Stafford' }, { slug: 'wrexham', label: 'Wrexham' }],
    sections: [
      { heading: 'Soft play in Crewe: where it is', paragraphs: [
        "Crewe has three dedicated soft play and indoor play venues of its own, all within a short drive of each other. [Funsters Soft Play Centre](/soft-play/crewe/funsters-soft-play-centre) is the long-running family-run centre on Stalbridge Road, built around a large multi-level play frame, and is rated 4.1 from 158 reviews. [UA Play Crewe](/soft-play/crewe/ua-play-crewe), in The Warehouse on Mary Street about half a mile from the town centre, is the former Good Time Charlies under its new name, and is rated 4.7 from 33 reviews. [Tenpin Crewe](/soft-play/crewe/tenpin-crewe) at Phoenix Leisure Park on Dunwoody Way is a bowling alley with a small soft play area alongside, rated 4.4 from 331 reviews.",
        "Just south of Crewe in Shavington is [Playworld](/soft-play/crewe/playworld), a family-run centre on Newcastle Road themed as a trip around the world, with dinosaur, space and landmark zones and a baby sensory area. The other venues listed for Crewe are further afield and belong to their own towns: [Just Kidding Holmes Chapel](/soft-play/crewe/just-kidding-holmes-chapel) and [Holmes Chapel Community Centre](/soft-play/crewe/holmes-chapel-community-centre-stoke-on-trent) are in Holmes Chapel, [The Play Hut](/soft-play/crewe/the-play-hut) is in Congleton, [Polar Palace Play and Party Centre](/soft-play/crewe/polar-palace-play-and-party-centre) and [UA Trampoline Park Winsford](/soft-play/crewe/ua-trampoline-park-winsford) are in Winsford, [Plough Inn Wacky Warehouse](/soft-play/crewe/plough-inn-wacky-warehouse-stoke-on-trent) is at the Plough Inn in Alsager, and [Lakemore Farm Park](/soft-play/crewe/lakemore-farm-park) is a small farm park in Haslington with a play barn. [Shavington Leisure Centre](/soft-play/crewe/shavington-leisure-centre-stoke-on-trent) has no drop-in soft play, only party packages.",
        "That spread is worth knowing before you set off: the two highest-rated venues in the Crewe listings are not in Crewe at all. [The Play Hut](/soft-play/crewe/the-play-hut) in Congleton is rated 4.8 from 92 reviews, and [Just Kidding Holmes Chapel](/soft-play/crewe/just-kidding-holmes-chapel) is rated 4.7 from 265 reviews. Both are roughly a 15-minute drive from Crewe, so they are realistic alternatives if the town-centre venues are busy or booked up.",
      ] },
      { heading: 'Prices: what soft play costs in Crewe', paragraphs: [
        "Prices vary a lot by venue, age and whether you visit in term time or at peak times, and several venues only show prices inside their booking system. The figures below are as published on each venue's own website on 3 December 2026.",
        "At [Funsters Soft Play Centre](/soft-play/crewe/funsters-soft-play-centre), a 90-minute morning session is £7.95 per child aged 1 to 12, and weekend and school-holiday sessions are £9.95. Adults and anyone aged 13 and over pay £2.25, 6 to 11 month olds pay £2.25 and under 6 months go free. Term-time baby and toddler sessions (Tuesday to Friday, 9.30am to 2.30pm) are £6.25 per 1 to 4 year old, and Friday night play and eat is £12.95 per child, or £9.95 for play only. Every booking carries a £1.50 booking fee and walk-ins pay £1 extra per child.",
        "At [UA Play Crewe](/soft-play/crewe/ua-play-crewe), term-time prices are £7.50 for 19 months to 4 years, £8.70 for 5 years and over, £5.50 for 11 to 18 months and £1.75 for 4 to 10 months, with under 4 months free and adults £1. At peak times (weekends, bank holidays, school holidays and inset days) it is £8.95 for anyone aged 11 months and over, £2.50 for 4 to 10 months and £1.75 for adults, with walk-ins paying 50p extra per child. Its Friday after-school special is £5 for play only or £10 for play and eat, from 3pm to 5.15pm.",
        "At [Tenpin Crewe](/soft-play/crewe/tenpin-crewe), the soft play is the cheapest dedicated option in town: from £3.50 for toddlers aged 1 and 2 and £4.50 for juniors aged 3 to 12, with under 1s free, for two-hour sessions. Bowling is from £8.30 a game booked online, with half-price bowling on Tuesdays.",
        "Outside Crewe, [The Play Hut](/soft-play/crewe/the-play-hut) in Congleton charges £12 off-peak and £14 at peak for ages 3 to 10, £8 off-peak and £10 at peak for 7 months to 2 years, £2 for 0 to 6 months and £1 off-peak or £2 at peak for adults, for 1.5-hour sessions at peak times. [Plough Inn Wacky Warehouse](/soft-play/crewe/plough-inn-wacky-warehouse-stoke-on-trent) in Alsager charges £6 per child for general admission. [Lakemore Farm Park](/soft-play/crewe/lakemore-farm-park) in Haslington charges £4.50 per person aged 3 and over, including adults, and £2.50 for 2 year olds, with under 2s free — but it is seasonal and closed until Easter 2027. [UA Trampoline Park Winsford](/soft-play/crewe/ua-trampoline-park-winsford) charges £12.20 per person for open jump sessions, £10.95 for family sessions and £9.95 per toddler including one free parent, plus £3 for grip socks; its term-time Stay & Play is free for 0 to 11 months, £6.95 for 12 months to 3 years, £8.95 for 4 years and over and £4.95 for adults.",
        "We could not find published entry prices for [Playworld](/soft-play/crewe/playworld), [Just Kidding Holmes Chapel](/soft-play/crewe/just-kidding-holmes-chapel) or [Polar Palace Play and Party Centre](/soft-play/crewe/polar-palace-play-and-party-centre). Playworld only shows prices inside its booking system once you pick a date, Just Kidding prices through its booking system, and Polar Palace does not publish entry prices on its own website. Check with them directly before travelling. The cheapest regular option anywhere in the area is the Stay & Play session at [Holmes Chapel Community Centre](/soft-play/crewe/holmes-chapel-community-centre-stoke-on-trent), at £1 per child on Tuesday mornings in term time.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Funsters Soft Play Centre](/soft-play/crewe/funsters-soft-play-centre) has a separate Little Funsters area for under 4s, and on Mondays in term time the whole centre is Little Funsters only, from 9.30am to 2.30pm. Its term-time baby and toddler sessions run Tuesday to Friday, 9.30am to 2.30pm, at £6.25 per 1 to 4 year old.",
        "[UA Play Crewe](/soft-play/crewe/ua-play-crewe) has a dedicated 0 to 3 years play area and a small enclosed sensory room, alongside its main frame and sports hall. Under 4 month olds go free in both term time and at peak times.",
        "[Playworld](/soft-play/crewe/playworld) has a baby sensory area, but it is closed during the booked weekend and school-holiday sessions, so bring babies on a term-time weekday, when you can drop in from 10am to 5.30pm with no booking. [Just Kidding Holmes Chapel](/soft-play/crewe/just-kidding-holmes-chapel) has separate baby and toddler areas alongside its main frame, and is for ages 0 to 12. [The Play Hut](/soft-play/crewe/the-play-hut) in Congleton is built around multi-zoned soft play with sensory areas, and is aimed at babies and children up to 10.",
        "For the youngest children, the gentlest and cheapest outing is the Stay & Play session at [Holmes Chapel Community Centre](/soft-play/crewe/holmes-chapel-community-centre-stoke-on-trent), for ages 6 months to 8 years, on Tuesdays in term time from 9am to 11.30am at £1 per child. [Tenpin Crewe](/soft-play/crewe/tenpin-crewe) also suits toddlers who will not last a full soft play session: its soft play is for younger children, from £3.50 for 1 and 2 year olds, while older siblings bowl.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "Most of the venues around Crewe run birthday parties, and the cheapest per-child packages are outside the town itself. [Plough Inn Wacky Warehouse](/soft-play/crewe/plough-inn-wacky-warehouse-stoke-on-trent) in Alsager charges £12 per child, including party food and activities, for groups from eight children. [Funsters Soft Play Centre](/soft-play/crewe/funsters-soft-play-centre) offers private-hire parties from £15.50 per child, and Little Funsters parties for under 4s from £13 per child. [Lakemore Farm Park](/soft-play/crewe/lakemore-farm-park) runs parties from £16 per child for a minimum of 10 children, with a picnic box and animal feed bag each — though the farm is closed until Easter 2027.",
        "[UA Play Crewe](/soft-play/crewe/ua-play-crewe) offers customisable party packages, including exclusive VIP private hire in the morning (9 to 11am) or afternoon (4 to 6pm) and smaller Silver packages alongside general play, with a Build Your Bear option. [Just Kidding Holmes Chapel](/soft-play/crewe/just-kidding-holmes-chapel) runs party packages with a host and reserved party area, lasting about two hours. [Playworld](/soft-play/crewe/playworld) is a party centre as well as a drop-in venue, with a dedicated party room. [Polar Palace Play and Party Centre](/soft-play/crewe/polar-palace-play-and-party-centre) in Winsford offers Disco and Snow, Build a Bear, Nerf and VIP parties. [UA Trampoline Park Winsford](/soft-play/crewe/ua-trampoline-park-winsford) has three tiers: Silver at £17.95 per person, Gold at £400 for up to 20 people and exclusive VIP from £520.",
        "If a soft play party is too much, [Shavington Leisure Centre](/soft-play/crewe/shavington-leisure-centre-stoke-on-trent) runs a bouncy castle party for £114.65 for two hours, including soft play toys, scooters and balance bikes, and [Holmes Chapel Community Centre](/soft-play/crewe/holmes-chapel-community-centre-stoke-on-trent) offers bouncy castle and cafe parties. Party prices and availability are set by each venue, so ask them directly.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "None of the venues listed for Crewe is currently marked as SEN-friendly on this site, and none publishes a regular SEN session time for Crewe itself — but several venues nearby run quieter or sensory provision that is worth asking about.",
        "[UA Play Crewe](/soft-play/crewe/ua-play-crewe) runs SEND sessions and has a small enclosed sensory room; its opening times change around private hires and SEND sessions, so check its Facebook page or ring before setting off. [The Play Hut](/soft-play/crewe/the-play-hut) in Congleton runs SEN sessions, announced on its social media, and asks families to book online in advance. [Just Kidding Holmes Chapel](/soft-play/crewe/just-kidding-holmes-chapel) says some of its centres run SEN and autism evenings — ask the duty manager for times. [Polar Palace Play and Party Centre](/soft-play/crewe/polar-palace-play-and-party-centre) in Winsford runs a sensory room on term-time weekdays from 10am to 2pm, with toddler activities on Wednesdays, Thursdays and Fridays included in the entry price.",
        "[Playworld](/soft-play/crewe/playworld) has a baby sensory area, but it is shut during the booked weekend and holiday sessions, so a quiet term-time weekday visit is the better option. If your child needs a quieter visit, term-time weekday mornings are generally the calmest time at all of these venues.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Crewe itself has no trampoline park. The nearest is [UA Trampoline Park Winsford](/soft-play/crewe/ua-trampoline-park-winsford), about 20 minutes away, with more than 50 interconnected trampolines, a climbing wall and a new soft play zone. Open jump sessions are £12.20 per person for over 5s at weekends and in school holidays, family sessions are £10.95 per person, and term-time toddler sessions are £9.95 including one free parent. All bookings are online only and non-refundable, grip socks cost £3 a pair, and there is a £1 administration fee per person if you do not book online in advance. It is closed on Tuesdays in term time.",
        "[Tenpin Crewe](/soft-play/crewe/tenpin-crewe) is the best option in Crewe for older children: 25 bowling lanes, a laser tag arena, two Houdini escape rooms, pool tables and an arcade, alongside its small soft play. Bowling is from £8.30 a game booked online and half price on Tuesdays. It is open from 10am to midnight Sunday to Thursday and to 1am on Fridays and Saturdays, though soft play sessions end much earlier.",
        "The dedicated soft play centres top out at age 12: [Funsters Soft Play Centre](/soft-play/crewe/funsters-soft-play-centre) is for ages 1 to 12, [Playworld](/soft-play/crewe/playworld) is for ages 0 to 10 and [Just Kidding Holmes Chapel](/soft-play/crewe/just-kidding-holmes-chapel) is for ages 0 to 12. Children over 12 are welcome at [UA Play Crewe](/soft-play/crewe/ua-play-crewe) as spectators, and its sports hall suits football-loving older children.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Crewe?',
        answer:
          "The cheapest session in the area is Stay & Play at Holmes Chapel Community Centre, at £1 per child on Tuesday mornings in term time, for ages 6 months to 8 years. In Crewe itself, the soft play at Tenpin Crewe is cheapest, from £3.50 for toddlers aged 1 and 2 and £4.50 for juniors aged 3 to 12. Lakemore Farm Park in Haslington charges £4.50 per person aged 3 and over, but it is seasonal and closed until Easter 2027. Funsters charges £7.95 for a morning session and £9.95 at weekends and in school holidays, and UA Play charges from £7.50 in term time and £8.95 at peak.",
      },
      {
        question: 'Where is the best soft play for toddlers in Crewe?',
        answer:
          "Funsters has a separate Little Funsters area for under 4s, with term-time baby and toddler sessions at £6.25, and Mondays in term time are Little Funsters only. UA Play has a dedicated 0 to 3 years area and a sensory room. Just Kidding in Holmes Chapel has separate baby and toddler areas, and The Play Hut in Congleton has multi-zoned play with sensory areas. For babies, Playworld has a sensory area, but it is closed at weekends and in school holidays, so visit on a term-time weekday.",
      },
      {
        question: 'Can I book a birthday party at soft play in Crewe?',
        answer:
          "Yes. Funsters offers private-hire parties from £15.50 per child and Little Funsters parties from £13 per child. UA Play offers customisable packages including exclusive VIP private hire and smaller Silver packages, with a Build Your Bear option. The cheapest per-child party nearby is at the Plough Inn Wacky Warehouse in Alsager, at £12 per child. UA Trampoline Park in Winsford charges £17.95 per person for Silver parties, £400 for up to 20 for Gold and from £520 for exclusive VIP. Polar Palace in Winsford, Just Kidding in Holmes Chapel and Playworld in Shavington also run parties.",
      },
      {
        question: 'Is there SEN-friendly soft play in Crewe?',
        answer:
          "None of the venues listed for Crewe is currently marked as SEN-friendly. UA Play runs SEND sessions and has a small sensory room, but times change, so check its Facebook page or ring first. The Play Hut in Congleton runs SEN sessions announced on its social media, Just Kidding says some of its centres run SEN and autism evenings, and Polar Palace in Winsford runs a sensory room on term-time weekdays from 10am to 2pm. Term-time weekday mornings are generally the quietest time to visit.",
      },
      {
        question: 'Is there a trampoline park in Crewe?',
        answer:
          "No, Crewe itself has no trampoline park. The nearest is UA Trampoline Park in Winsford, with more than 50 interconnected trampolines, a climbing wall and a soft play zone. Open jump sessions are £12.20 per person for over 5s, family sessions are £10.95 and toddler sessions are £9.95 including one free parent, plus £3 for grip socks. Book online in advance: walk-ins are not accepted and bookings are non-refundable. For older children in Crewe itself, Tenpin has bowling from £8.30 a game, laser tag and escape rooms.",
      },
      {
        question: 'What soft play in Crewe is open latest?',
        answer:
          "Tenpin Crewe is open latest, until midnight Sunday to Thursday and 1am on Fridays and Saturdays, but that is for bowling and the arcade — its soft play sessions end much earlier, with last bookings at 5pm on weekdays and 6.30pm at weekends and in school holidays. Of the dedicated soft play centres, Funsters stays open latest on Friday nights, until 7pm for its play and eat session. UA Play closes at 5.15pm in term time, and Funsters closes at 2.30pm Monday to Thursday in term time.",
      },
      {
        question: 'Is there soft play near Crewe town centre?',
        answer:
          "Yes. UA Play is the closest, in The Warehouse on Mary Street about half a mile from the town centre, with its own car park and an overflow car park at the rear. Funsters is on Stalbridge Road and Tenpin is at Phoenix Leisure Park on Dunwoody Way, both a short drive from the centre. UA Play is closed on Tuesdays in term time, and its hours change around private hires and SEND sessions, so check its Facebook page or ring before setting off.",
      },
    ],
  },

  dartford: {
    // Checked 3 December 2026. Live page shows 7 venues, matching the 7 data rows, but only
    // Dinotropolis (Greenhithe/Bluewater) and Sense of Play (Crayford) are in the Dartford area
    // proper — the other five are already segregated on the live page under "Soft play near
    // Dartford". Prices verified on the venues' own sites except Sense of Play, whose prices are
    // owner-supplied on its SPNM listing (not found on its booking page — see [VERIFY]).
    // No published entry prices found for Kassiopi Cove, Enchanted Wood Land, Kiddos Play Cafe
    // or MyPlace. Rock Up Lakeside prices are from its Lakeside-specific page (£19.95 starter
    // climb / £8.95 soft play) — these differ from older generic Rock Up figures, see [VERIFY].
    // Kassiopi rating conflicts between sources (SPNM 4.2 from 574 vs Google 4.5 from 204).
    // No Dartford blog post exists (/blog/best-soft-play-in-dartford is a 404), so none is linked.
    // Mad Play in Greenhithe is a real Dartford-area venue missing from the data — named unlinked.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'london', label: 'London' }],
    sections: [
      { heading: 'Soft play in Dartford: where it is', paragraphs: [
        "Dartford itself has very little dedicated soft play in the town centre. The two venues in the Dartford area proper are [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play), the big dinosaur-themed centre on the Upper Plaza at Bluewater in Greenhithe, and [Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd), a small private sensory play space in Crayford, on Dartford's edge. Everything else in our Dartford list is really a nearby town: [Kassiopi Cove Indoor Soft Play](/soft-play/dartford/kassiopi-cove-indoor-soft-play) is in Erith, [Enchanted Wood Land, Blackfen](/soft-play/dartford/enchanted-wood-land-blackfen) is in Blackfen near Sidcup, [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) is at Lakeside in Grays, across the Dartford Crossing, [Kiddos Play Cafe](/soft-play/dartford/kiddos-play-cafe) is in Brentwood and [MyPlace Soft Play & Parties](/soft-play/dartford/myplace-soft-play-parties) is in Harold Wood, Romford. They are all a short drive from Dartford, but they are not Dartford venues, and the prices and opening times below say so where it matters.",
        "The gap in the town centre is worth knowing about. The nearest thing to soft play in central Dartford is Fairfield Leisure Centre on Lowfield Street, which runs Active Play and Bounce sessions for under-5s on Tuesday, Thursday and Friday mornings — bookable in advance, with a bouncy castle, soft play and a trampoline — but it is a leisure-centre session, not a soft play centre, and it is not in our directory. The other Dartford-area centre missing from our directory is Mad Play in Greenhithe, a family-run walk-in soft play centre on Charles Street that has been running since 1999, with a toddler area for ages 6 months to 3 years and a main frame for ages 4 to 12.",
        "In practice, most Dartford families choose between Bluewater and Greenhithe. [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) is the large, book-ahead option inside the shopping centre, while Mad Play in Greenhithe is the walk-in alternative a few minutes away. [Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd) is a different kind of visit altogether: a private sensory room hired for one family at a time, so there are no crowds and no shared sessions.",
      ] },
      { heading: 'Prices: what soft play costs in Dartford', paragraphs: [
        "Only three of the seven venues publish entry prices, so there is no single Dartford price to quote. [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) is the most expensive and the most detailed: booked online, a peak session (weekends, bank holidays and school holidays) costs £17 per child aged 19 months and over, £3 for babies up to 18 months and £7 for adults aged 16 and over, and everyone needs a pass. On weekdays in term time it sells all-day passes at £16.50 per child and £6.50 per adult, and you can leave and come back. Peak sessions last 90 minutes, and paying on the door costs £2.50 more per person, so booking online is worth doing.",
        "[Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) charges £8.95 for soft play for ages 8 and under, with babies aged 0 to 11 months free; soft play is unlimited Monday to Friday in term time and typically lasts two hours at weekends and in school holidays. Its Toddler Climb sessions for under-5s, which include climbing and soft play, cost £13.95, and a Starter Climb for ages 4 and over costs £19.95, with adult climbers at £16.95 and ringside adults at £3.",
        "[Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd) charges £12 for under-1s and £18.50 for under-5s and over-5s for a one-hour private session, which makes it the dearest per hour in the list — but the price buys exclusive use of the whole sensory room for your family, with no other families sharing it. We could not find published entry prices for [Kassiopi Cove Indoor Soft Play](/soft-play/dartford/kassiopi-cove-indoor-soft-play), [Enchanted Wood Land, Blackfen](/soft-play/dartford/enchanted-wood-land-blackfen), [Kiddos Play Cafe](/soft-play/dartford/kiddos-play-cafe) or [MyPlace Soft Play & Parties](/soft-play/dartford/myplace-soft-play-parties), so check their own websites or call before you go. For comparison, Mad Play in Greenhithe, which is not yet in our directory, charges £5 for children under one, £8 for ages 2 to 4 and £9 for ages 5 to 12 off-peak, with adults at £2.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) has a separate zone for children aged 18 months to 3, while the main three-storey Dino Jungle is aimed at ages 4 to 12. Babies up to 18 months cost £3 when booked online with a paying child. [Enchanted Wood Land, Blackfen](/soft-play/dartford/enchanted-wood-land-blackfen) is built for the youngest children: it is a weekend play café for ages from birth to 6, with a soft play frame, role play houses and a sensory room at its sister venue in Welling, and it is only open Friday, Saturday and Sunday.",
        "[Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) runs morning Toddler Climb sessions for under-5s that combine climbing with soft play, and babies under one go free in soft play. [Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd) says all of its sessions are suitable for toddlers, and its calm, private room suits children who find busy soft play centres overwhelming. In the town centre, Fairfield Leisure Centre's Active Play and Bounce sessions are for under-5s with an adult, on Tuesday, Thursday and Friday mornings, and must be booked in advance.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) offers two party packages, Silver at £28 per child and Gold at £35 per child, with a private party room and a dedicated host, and a 90-minute session. [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) has the widest choice: a Soft Play Party at £18.95 per person for ages 8 and under, a Toddler Party at £20.95 per person for ages 4 and under, and climbing parties from £21.95 to £32.95 per person for ages 4 and over, all with pizza and refreshments and a minimum of 6 to 8 guests.",
        "[Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd) offers private sensory party hire at £250 for three hours, for up to 12 children and 16 adults, with exclusive use of the sensory room, messy play and a relaxed, SEN-friendly environment. [Enchanted Wood Land, Blackfen](/soft-play/dartford/enchanted-wood-land-blackfen) hosts private-hire parties for 1st to 6th birthdays at weekends, with the whole venue to yourselves, but it does not publish a party price — ask for a quote. [Kassiopi Cove Indoor Soft Play](/soft-play/dartford/kassiopi-cove-indoor-soft-play) also offers children's parties with exclusive use of the centre, and unofficial parties may not bring in food, party bags or balloons; no party price is published on its website. Mad Play in Greenhithe, not yet in our directory, charges £15 per child on weekdays and £17 at weekends and in school holidays, with a minimum of 12 children.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "The strongest SEN offer in the Dartford area is [Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd), a private sensory and messy play space in Crayford run by SEN parents. Every session is exclusive hire for one family, so there are no crowds, and the venue says all of its sessions are suitable for children with SEN. It has wheelchair access and parking, and its sensory party packages are designed around a relaxed, SEN-friendly environment.",
        "[Kassiopi Cove Indoor Soft Play](/soft-play/dartford/kassiopi-cove-indoor-soft-play) in Erith runs dedicated SEN sessions for children with disabilities and additional needs, listed by Bexley Council — contact the venue for times and booking, as they are not on its homepage. [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) runs Calm Climbing (SEND) sessions on the first Monday of each month at £11.95, a quieter hour of climbing aimed at visitors with autism and SEND. [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) admits carers free when the child holds an Access Card with a +1 or +2 symbol. None of the other Dartford-listed venues advertises a dedicated SEN session, so it is worth asking them directly before visiting.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Soft play in Dartford tops out early: [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) is for ages up to 15, but its main Dino Jungle is aimed at ages 4 to 12, and [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) limits soft play to ages 8 and under. Older children are better served by climbing and trampolines. Rock Up's climbing walls are for ages 4 and over, with more than 26 walls, a Vertical Drop Slide for climbers over 1.2m and a rotating treadmill wall; a Starter Climb costs £19.95.",
        "At Bluewater itself, Gravity Active has a trampoline park with Open Jump sessions from 18 months upwards, priced at £17 for a one-hour session on its own website, plus climbing walls and a soft play area of its own — it is not in our directory, so check Gravity's Bluewater page before you go. Across the Dartford Crossing at Lakeside there is also a trampoline park alongside Rock Up. Remember the Dart Charge applies to drivers using the Crossing, which adds to the cost of a Lakeside trip.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Dartford?',
        answer:
          "Of the venues that publish prices, the cheapest entry is a baby ticket at [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) — £3 for babies up to 18 months booked online. For older children, soft play at [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) costs £8.95, with babies under one free. [Kassiopi Cove Indoor Soft Play](/soft-play/dartford/kassiopi-cove-indoor-soft-play), [Enchanted Wood Land, Blackfen](/soft-play/dartford/enchanted-wood-land-blackfen), [Kiddos Play Cafe](/soft-play/dartford/kiddos-play-cafe) and [MyPlace Soft Play & Parties](/soft-play/dartford/myplace-soft-play-parties) do not publish entry prices, so we could not compare them.",
      },
      {
        question: 'Which soft play in Dartford is best for toddlers?',
        answer:
          "[Enchanted Wood Land, Blackfen](/soft-play/dartford/enchanted-wood-land-blackfen) is designed for ages from birth to 6, with a soft play frame and role play houses, but it is only open Friday to Sunday. [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) has a separate zone for ages 18 months to 3, and [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) runs morning Toddler Climb sessions for under-5s and lets babies under one into soft play free. For a quieter visit, [Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd) in Crayford hires its sensory room to one family at a time.",
      },
      {
        question: 'Can I book a birthday party at soft play in Dartford?',
        answer:
          "Yes. [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) charges £28 per child for its Silver package and £35 for Gold, with a private room and host. [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) offers soft play parties from £18.95 per person and climbing parties from £21.95. [Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd) offers private sensory party hire at £250 for three hours. [Enchanted Wood Land, Blackfen](/soft-play/dartford/enchanted-wood-land-blackfen) and [Kassiopi Cove Indoor Soft Play](/soft-play/dartford/kassiopi-cove-indoor-soft-play) both host parties but do not publish party prices.",
      },
      {
        question: 'Is there SEN-friendly soft play in Dartford?',
        answer:
          "Yes — [Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd) in Crayford is a private sensory play space run by SEN parents, with exclusive hire for one family at a time, wheelchair access and all sessions suitable for children with SEN. [Kassiopi Cove Indoor Soft Play](/soft-play/dartford/kassiopi-cove-indoor-soft-play) in Erith runs dedicated SEN sessions listed by Bexley Council, and [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) runs Calm Climbing (SEND) sessions on the first Monday of each month at £11.95. [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) admits carers free for Access Card holders with a +1 or +2 symbol.",
      },
      {
        question: 'What is there for older children near Dartford?',
        answer:
          "For children over 8, climbing and trampolines work better than soft play. [Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) has more than 26 climbing walls for ages 4 and over, from £19.95 for a Starter Climb. Gravity Active at Bluewater has trampoline Open Jump sessions from 18 months upwards at £17 for one hour, plus climbing walls. [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) admits children up to 15, but its main soft play frame is aimed at ages 4 to 12.",
      },
      {
        question: 'What time does soft play open in Dartford, and what opens latest?',
        answer:
          "[Rock Up – Climbing centre & soft play – Lakeside](/soft-play/dartford/rock-up-climbing-centre-soft-play-lakeside) opens latest, until 7pm Monday to Friday and 9.30am to 7pm at weekends. [Dinotropolis Soft Play](/soft-play/dartford/dinotropolis-soft-play) is open 10am to 6.30pm on weekdays and 9am to 6.30pm at weekends, with last entry at 5pm on most days and an earlier 4.30pm close to children on Thursdays and Fridays for adult-only sessions. [Kassiopi Cove Indoor Soft Play](/soft-play/dartford/kassiopi-cove-indoor-soft-play) opens 10am to 5pm Monday to Thursday, until 6pm on Friday and Saturday, and until 4pm on Sunday. [Enchanted Wood Land, Blackfen](/soft-play/dartford/enchanted-wood-land-blackfen) is only open Friday 9am to 5pm and Saturday and Sunday 9am to 6pm.",
      },
      {
        question: 'Is there soft play in Dartford town centre?',
        answer:
          "There is no dedicated soft play centre in Dartford town centre. The closest option is Fairfield Leisure Centre on Lowfield Street, which runs Active Play and Bounce sessions for under-5s on Tuesday, Thursday and Friday mornings — bookable in advance, with a bouncy castle, soft play and a trampoline. The nearest full soft play centres are at Bluewater and Greenhithe, a short drive from the town centre, with [Sense of Play Ltd](/soft-play/dartford/sense-of-play-ltd) in nearby Crayford as the small, private alternative.",
      },
    ],
  },

  northampton: {
    // Northampton — checked 3 December 2026. Live page lists exactly 3 venues, matching the 3
    // rows in data/generated/venues.json; the "Soft play near Northampton" section on the live
    // page is empty (no Wellingborough/Kettering/Daventry/Towcester/Brackley/Rushden venues shown).
    // Only Riverside Hub is actually in Northampton itself: Beanz Barn is in Flore (NN7) and
    // Belle's Playbarn is in Towcester (NN12). Biggest gap: Berzerk Active Play, Moulton Park —
    // a real in-town soft play centre for under-10s — is NOT in the directory at all, and neither
    // is Gravity trampoline park in the town centre. Both are named unlinked in the guide.
    // No venue publishes entry prices on its main web pages (all three show prices only at
    // booking), so this is kind: 'listings' and the price section says so plainly rather than
    // quoting third-party figures. Riverside Hub hours conflict: our pages say 9:30am–6pm daily,
    // Google lists 9:15am–6:30pm Sun, 10am–6:30pm Mon–Thu, 9:30am–6:30pm Fri, 9:15am–7:30pm Sat
    // [VERIFY]. Beanz Barn runs three timed 2-hour sessions, not all-day drop-in. No standalone
    // Northampton blog post exists — /blog/best-soft-play-in-northampton 301s to the city page,
    // so no blog link. nearbyHubs verified in data/generated/towns.json (milton-keynes,
    // wellingborough and kettering all exist as hub pages).
    // Generated title kept: "Soft Play in Northampton" is accurate.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    kind: 'listings',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'milton-keynes', label: 'Milton Keynes' }, { slug: 'wellingborough', label: 'Wellingborough' }, { slug: 'kettering', label: 'Kettering' }],
    sections: [
      { heading: 'Soft play in Northampton: where it is', paragraphs: [
        "Northampton lists three soft play centres, but only one of them is actually in the town. [Riverside Hub](/soft-play/northampton/riverside-hub-northampton) is on the eastern edge of Northampton at Riverside Park, behind the Mercedes-Benz dealership. The other two are a short drive away: [Beanz Barn](/soft-play/northampton/beanz-barn) is at Hollandstone Farm in Flore, west of the town, and [Belle's Playbarn](/soft-play/northampton/belles-playbarn) is inside the Bell Plantation garden centre in Towcester, to the south.",
        "All three offer birthday parties, two have a dedicated toddler area, and one — Riverside Hub — is listed as SEN-friendly. The highest rated, from 20 or more reviews each, are Beanz Barn at 4.7 from 92 reviews and Belle's Playbarn at 4.4 from 92 reviews.",
        "The gap in the list matters more than the count. Berzerk Active Play at Moulton Park is a not-for-profit soft play centre for children up to 10, with an under-4s area, a sensory room and dedicated SEND sessions — and it is not in our directory at all. Until it is added, the Northampton page understates what the town itself has.",
        "Families willing to travel a little further have bigger options nearby: Tigers Indoor Play has large centres in Daventry and Kettering, and 360 Play at Rushden Lakes has a three-storey play frame, dodgems, a musical carousel and a role-play street. Check their own websites before travelling, as session times and prices change.",
      ] },
      { heading: 'Prices: what soft play costs in Northampton', paragraphs: [
        "None of the three Northampton venues publishes its entry prices on its main web pages, so there is no reliable cheapest option to name. [Beanz Barn](/soft-play/northampton/beanz-barn) does not publish prices at all: you book one of three two-hour sessions (10am–12pm, 12.30–2.30pm or 3.30–5.30pm) and the price is shown at booking. [Belle's Playbarn](/soft-play/northampton/belles-playbarn) also runs two-hour sessions (9.30–11.30am, 12–2pm, 2.30–4.30pm) with prices shown on its booking calendar, and booking is strongly advised because sessions sell out. [Riverside Hub](/soft-play/northampton/riverside-hub-northampton) shows its ticket prices only on its booking page, and every visit must be pre-booked online.",
        "What is clear is that Riverside Hub is a different kind of ticket: one price covers everything inside — the four-level play frame, go-karts, laser tag, climbing trees, space golf, role-play villages and the free-play arcade — and parking is £2.50 per car, pre-booked with your tickets. The Hub also runs Saver Days with discounted entry, and a loyalty card that earns a free third visit after two stamped visits.",
        "The practical advice is the same for all three: check the booking page before you travel. Beanz Barn and Belle's Playbarn run timed sessions and turn people away once a session is full, and Riverside Hub sells out at weekends and in school holidays.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Belle's Playbarn](/soft-play/northampton/belles-playbarn) is the most toddler-focused of the three: its wooden play frame was designed for toddlers, with an enclosed baby and toddler area with toadstools, ride-on chickens, logs and an activity wall, plus a twisty slide and climbing tower for older children. Children must be under 148cm tall.",
        "[Riverside Hub](/soft-play/northampton/riverside-hub-northampton) has gated under-2s and under-5s areas as well as sensory rooms for babies and toddlers, so the youngest children have their own space away from the main frame.",
        "[Beanz Barn](/soft-play/northampton/beanz-barn) is a forest and treehouse-themed centre built for children up to 10, with a dedicated under-3s area alongside its main play frame, and a café serving food, cakes and drinks. Children must be under 148cm tall and adults must supervise throughout.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "All three Northampton venues host birthday parties, but none of them publishes party prices on its main web pages, so ask each venue directly. [Riverside Hub](/soft-play/northampton/riverside-hub-northampton) offers themed party rooms including Candyland and the Pirate Room, with full access to all attractions, a hot food buffet and squash, plus weekday evening parties from 4.30–6.30pm for after-school celebrations.",
        "[Belle's Playbarn](/soft-play/northampton/belles-playbarn) offers party packages with homemade food and use of a private party room. [Beanz Barn](/soft-play/northampton/beanz-barn) also hosts birthday parties at its farm setting in Flore.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "[Riverside Hub](/soft-play/northampton/riverside-hub-northampton) is the only one of the three listed as SEN-friendly, and it is the strongest SEN option in the area. It has dedicated sensory rooms and calming quiet spaces, almost every activity is designed to be accessible, parents and carers can co-pilot the go-karts for children who need support, and the Access/Nimbus +1 card is accepted for additional adult carers. It also holds monthly SEND-exclusive evening sessions from 6.30–9pm with reduced visitor numbers for a quieter experience.",
        "Berzerk Active Play at Moulton Park, which is not yet in our directory, also runs dedicated SEND sessions. We could not find dedicated SEN sessions listed at Beanz Barn or Belle's Playbarn.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "[Riverside Hub](/soft-play/northampton/riverside-hub-northampton) is the pick for older children: it is built for ages up to 17, with a four-level play frame, electric go-karts, laser tag, two 10-metre climbing trees, space golf and a free-play arcade, all included in one ticket. Beanz Barn and Belle's Playbarn will not suit older children — both have a 148cm height limit, and Beanz Barn is designed for children up to 10.",
        "For straight trampolining, Gravity at Sol Central on Mare Fair is the option inside Northampton itself, in the town centre. The nearest dedicated trampoline park further afield is Flip Out at Rushden Lakes.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Northampton?',
        answer:
          "We cannot name a cheapest option: none of the three Northampton venues publishes entry prices on its main web pages. Belle's Playbarn shows prices on its booking calendar and Riverside Hub shows prices on its booking page, while Beanz Barn does not publish prices at all. Check the booking page for the venue you want before you travel.",
      },
      {
        question: 'Which soft play in Northampton is best for toddlers?',
        answer:
          "Belle's Playbarn is the most toddler-focused, with a wooden frame designed for toddlers and an enclosed baby and toddler area. Riverside Hub has gated under-2s and under-5s areas plus sensory rooms. Beanz Barn has a dedicated under-3s area alongside its main frame for children up to 10.",
      },
      {
        question: 'Can I book a birthday party at soft play in Northampton?',
        answer:
          "Yes — all three Northampton venues host birthday parties. Riverside Hub has themed party rooms including Candyland and the Pirate Room, with a hot food buffet and weekday evening parties. Belle's Playbarn offers party packages with homemade food and a private party room. None of them publishes party prices online, so ask the venue directly.",
      },
      {
        question: 'Is there SEN-friendly soft play in Northampton?',
        answer:
          "Yes. Riverside Hub is the SEN-friendly option of the three listed venues: it has sensory rooms and quiet spaces, and holds monthly SEND-exclusive evening sessions from 6.30–9pm with reduced numbers. Berzerk Active Play at Moulton Park, which is not yet in our directory, also runs dedicated SEND sessions.",
      },
      {
        question: 'What is there for older children in Northampton?',
        answer:
          "Riverside Hub is built for ages up to 17, with go-karts, laser tag, two 10-metre climbing trees, space golf and a four-level play frame. Beanz Barn and Belle's Playbarn both have a 148cm height limit, so older children will outgrow them. For trampolining, Gravity at Sol Central on Mare Fair is in the town centre.",
      },
      {
        question: 'Do I need to book soft play in Northampton in advance?',
        answer:
          "Yes, for all three. Every visit to Riverside Hub must be pre-booked online, and weekends and school holidays sell out. Belle's Playbarn strongly advises booking, as sessions cannot take walk-ins once full. Beanz Barn runs three timed two-hour sessions a day, so book a session rather than just turning up.",
      },
      {
        question: 'Is there soft play in Northampton town centre?',
        answer:
          "No dedicated soft play centre sits in the town centre itself. Riverside Hub is at Riverside Park on the eastern edge of town, Berzerk Active Play is at Moulton Park, and Beanz Barn and Belle's Playbarn are outside the town in Flore and Towcester. The town-centre option for bouncing is Gravity trampoline park at Sol Central on Mare Fair.",
      },
    ],
  },

  southend: {
    // Prices, hours, ages, toddler/SEN/party details checked 3 December 2026.
    // Own-site prices verified: Kids Kingdom (kidskingdom-southend.co.uk entry
    // pricing), Funtopia (funtopiaindooramusementpark.co.uk), The Megacentre
    // Rayleigh (megacentrerayleigh.co.uk soft play + parties pages), Adventure
    // Island (adventureisland.co.uk, wristband £30, free park entry), Sealife
    // Adventure (sealifeadventure.co.uk, entry from £16, annual pass £22).
    // Monkey Puzzle Maldon prices are quoted from kidify citing the venue's own
    // monkey-puzzle-entry-prices page, corroborated by countingtoten — see [VERIFY].
    // Prices for 360 Play Basildon, Monkey Bizness Rochford, Monkey Bizzness
    // Hockley (walk-in), Lets Go Bonkers and Oxygen Rayleigh come from
    // third-party listings (SENlens / countingtoten / kidify), NOT from a direct
    // read of each venue's own price page — see [VERIFY] before publishing.
    // No published prices found for Little Play Village, The Daisy Patch,
    // Stay & Play, Dreamy Play Days, The Toddler Town Company or Castle Cove /
    // Waterside Farm, so none is quoted for them.
    // Live page (checked 3 Dec 2026) states 17 venues; data/generated/venues.json
    // has 20 rows with townSlug 'southend'. The fetched city page only rendered
    // 13 venue cards, but every sampled venue page exists live (Adventure Island,
    // Sealife Adventure, The Megacentre Rayleigh, Waterside Farm, Monkey Puzzle
    // at Madison Heights), so the 3-row gap could not be pinned down — [VERIFY].
    // Only 5 of the 20 rows are Southend-on-Sea proper (SS0/SS1/SS2): Kids Kingdom,
    // The Daisy Patch, Funtopia, Adventure Island and Sealife Adventure. The rest
    // are in Benfleet/Hadleigh, Canvey Island, Basildon/Laindon, Rayleigh,
    // Rochford, Hockley, Burnham-on-Crouch/Southminster and Maldon, and are named
    // as such below, not as Southend venues.
    // Duplicate rows [VERIFY]: 'Monkey Puzzle' and 'Monkey Puzzle At Madison
    // Heights Family Entertainment Centre' are the same Maldon venue; Castle Cove
    // Soft Play sits inside Waterside Farm Leisure Centre (same Somnes Ave,
    // Canvey Island address, under 0.1 miles apart). Dreamy Play Days' Bookwhen
    // listing gives its address as Southminster, not Burnham-on-Crouch.
    // Price conflicts flagged [VERIFY]: Monkey Bizness Rochford's own page shows
    // toddler-morning prices of £10.95/£14.95 per child, which do not match the
    // countingtoten tariff quoted below or the other Monkey Bizness centres'
    // official 2026 prices; Oxygen Rayleigh's jump price is £13.50 (kidify, Base
    // Jump branding) against £15.50 (countingtoten, Oxygen branding); Sealife
    // Adventure's own site says entry from £16 and an annual pass at £22, while
    // third-party listings show a £20 day ticket with free annual pass.
    // Title kept: no title comparison done for Southend; keepGeneratedTitle true.
    // Blog /blog/best-soft-play-in-southend exists and loads (not a 301), updated
    // 24 Oct 2026, but still says 14 venues — stale against the live 17.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'colchester', label: 'Colchester' }, { slug: 'dartford', label: 'Dartford' }],
    sections: [
      {
        heading: 'Soft play in Southend: where it is',
        paragraphs: [
          "Southend-on-Sea itself has five soft play venues. At Garon Park on Eastern Avenue, [Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend) (SS2 4FA) is the town's big indoor play centre, for ages 0 to 12 under 5ft 2in, with its Jelly Mountain, a drop slide and laser tag, open daily 10am to 5:30pm. In Chalkwell, [The Daisy Patch](/soft-play/southend/the-daisy-patch) (757 London Road, SS0 9SU) is a small indoor playground just for ages 0 to 5, with a sensory room. On the seafront, [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) (Eastern Esplanade, SS1 1EE) is the indoor part of Adventure Island, with a six-storey soft play for ages 10 and under plus four rides and an arcade — and next to it are [Adventure Island](/soft-play/southend/adventure-island-southend-on-sea) itself and [Sealife Adventure](/soft-play/southend/sealife-adventure-southend-on-sea) (SS1 2ER), which are a fairground and an aquarium, not soft play centres.",
          "The highest-rated venue on this page is [Little Play Village](/soft-play/southend/little-play-village) at 4.9 from 191 reviews — but it is in Hadleigh, Benfleet, not Southend. The best-rated Southend-proper venue is [The Daisy Patch](/soft-play/southend/the-daisy-patch) at 4.5 from 31 reviews, followed by [Adventure Island](/soft-play/southend/adventure-island-southend-on-sea) at 4.4 from 17,791 reviews and [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) at 4.4 from 69. The most-reviewed venues are [Adventure Island](/soft-play/southend/adventure-island-southend-on-sea) (17,791 reviews), [Sealife Adventure](/soft-play/southend/sealife-adventure-southend-on-sea) (4,448), [Oxygen Rayleigh](/soft-play/southend/oxygen-rayleigh) (1,134) and [Monkey Bizness Rochford](/soft-play/southend/monkey-bizness-rochford) (933).",
          "The rest of this page covers the towns around Southend, and they are not Southend venues. Benfleet and Hadleigh have [Little Play Village](/soft-play/southend/little-play-village) (327-331 London Road, SS7 2BT) and [The toddler town company Stay and play](/soft-play/southend/the-toddler-town-company-stay-and-play) (Brunel Road, SS7 4PS). Canvey Island has [Castle Cove Soft Play](/soft-play/southend/castle-cove-soft-play) at Waterside Farm Leisure Centre on Somnes Avenue (SS8 9RA), [Fantasy Island](/soft-play/southend/fantasy-island) (1-3 Eastern Esplanade, SS8 7DN), a seafront funfair with a small soft play area, and [Waterside Farm Leisure Centre](/soft-play/southend/waterside-farm-leisure-centre-southend-on-sea) itself. Basildon has [360 Play Basildon](/soft-play/southend/360-play-basildon-family-entertainment-centre-and-party-venue) at Festival Leisure Park (SS14 3WB) and [Stay & Play](/soft-play/southend/stay-and-play) in Laindon (Durham Road, SS15 6PH). Rayleigh has [The Megacentre Rayleigh](/soft-play/southend/the-megacentre-rayleigh) and [Oxygen Rayleigh](/soft-play/southend/oxygen-rayleigh) (both Brook Road, SS6), Rochford has [Monkey Bizness Rochford](/soft-play/southend/monkey-bizness-rochford) (6 Purdeys Way, SS4 1ND), Hockley has [Monkey Bizzness Adventure Play](/soft-play/southend/monkey-bizzness-adventure-play) (14 Eldon Way, SS5 4AD), and Maldon has [Monkey Puzzle](/soft-play/southend/monkey-puzzle) at Madison Heights (43 Park Drive, CM9 5JQ) and [Lets Go Bonkers](/soft-play/southend/lets-go-bonkers) in Burnham-on-Crouch (Foundry Lane, CM0 8RW), while [Dreamy Play Days](/soft-play/southend/dreamy-play-days) (9a High Street, CM0 7AA) is listed in Southminster. For Colchester, see [soft play in Colchester](/soft-play/colchester), and for Dartford, [soft play in Dartford](/soft-play/dartford).",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Southend',
        paragraphs: [
          "In Southend itself, [Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend) charges £3.50 off-peak and £4 at peak for under-1s (free with a paying sibling), £5.50/£6.50 for under-2s, £7.75/£9 for ages 2 to 4, £8.75/£10 for ages 5 to 12, and £1.50/£2 for adults and 13 to 17-year-olds, with peak meaning weekends and school or bank holidays; a family meal deal for two adults and two children is £45. [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) is simpler: a soft play day pass is £7 per person for ages 10 and under, unlimited for the whole day, and individual rides are £4 each, with one free accompanying adult for guests under 120cm. On the seafront, [Adventure Island](/soft-play/southend/adventure-island-southend-on-sea) is free to enter, with ride wristbands at £30, and [Sealife Adventure](/soft-play/southend/sealife-adventure-southend-on-sea) charges from £16 per ticket, with an annual pass at £22 and under-90cm children free with a paying adult.",
          "Around Southend, [The Megacentre Rayleigh](/soft-play/southend/the-megacentre-rayleigh) charges £4/£5 for under-1s, £7/£8 for under-2s, £8/£9 for under-4s and £9/£10 for ages 4 to 11 (midweek term time / weekend and holidays), with adults £2.50, for pre-booked two-hour sessions. [Monkey Puzzle](/soft-play/southend/monkey-puzzle) at Madison Heights in Maldon charges £2 for ages 6 to 11 months, £6 for 1-year-olds, £8.50 for ages 2 to 4 and £9.95 for ages 5 and over, for two-hour sessions. [Monkey Bizzness Adventure Play](/soft-play/southend/monkey-bizzness-adventure-play) in Hockley lists walk-in prices of £4 for under-1s (free with a paying sibling), £7 for under-2s, £8 for ages 2 to 4 and £9 for ages 5 to 11, with adults £3. [Lets Go Bonkers](/soft-play/southend/lets-go-bonkers) in Burnham-on-Crouch lists £3.50 for under-2s, £5.95 for ages 2 to 4 and £7.25 for ages 5 and over.",
          "[360 Play Basildon](/soft-play/southend/360-play-basildon-family-entertainment-centre-and-party-venue) is the dearest on this page: under-1s free, £13.95 off-peak and £14.95 at peak for ages 1 to 3, £15.95/£16.95 for ages 4 to 12, £9.95/£10.95 for ages 13 to 17 and £6.95/£7.95 for adults, with an after-school price from 3pm on term-time weekdays of £9.25 for ages 1 to 3 and £10.25 for ages 4 to 12 — though its own Basildon price table did not render when we checked, so confirm before you go. [Monkey Bizness Rochford](/soft-play/southend/monkey-bizness-rochford) lists under-9-months free, £3.95/£4.95 for ages 9 to 12 months, £7.50/£10.95 for ages 1 to 3 and £8.50/£11.95 for ages 4 and over, with adults £2.50 — but its own site shows different toddler-morning prices, so treat these as a guide only. [Oxygen Rayleigh](/soft-play/southend/oxygen-rayleigh) is a trampoline park: open jump for ages 5 and over is listed from £15.50, with soft-play-only sessions for under-5s at £5 an hour. We could not find published prices for [Little Play Village](/soft-play/southend/little-play-village), [The Daisy Patch](/soft-play/southend/the-daisy-patch), [Stay & Play](/soft-play/southend/stay-and-play), [Dreamy Play Days](/soft-play/southend/dreamy-play-days), [The toddler town company Stay and play](/soft-play/southend/the-toddler-town-company-stay-and-play) or [Castle Cove Soft Play](/soft-play/southend/castle-cove-soft-play), so check with them directly. Prices as published on the venues' own websites on 3 December 2026, except where noted.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Southend is well served for under-5s. [The Daisy Patch](/soft-play/southend/the-daisy-patch) in Chalkwell is designed entirely for ages 0 to 5, with unlimited play time, a sensory room and a nut-free policy, and you can bring your own food. [Little Play Village](/soft-play/southend/little-play-village) in Hadleigh is a Montessori-inspired role play village for children under six, with a realistic little street of shops and trades, a sensory play area for babies and a family café; visits are pre-booked. [Dreamy Play Days](/soft-play/southend/dreamy-play-days) in Southminster runs small role play sessions for ages 0 to 5, capped at about 12 children, with free hot drinks, and [The toddler town company Stay and play](/soft-play/southend/the-toddler-town-company-stay-and-play) in Benfleet is also aimed at toddlers.",
          "[Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) has a Play Pod for ages 4 and under alongside its six-storey Playstack for ages 10 and under. [Monkey Bizness Rochford](/soft-play/southend/monkey-bizness-rochford) runs toddler activity mornings on term-time weekdays, with a craft or food activity between 10am and 11am for children who enter before 10am, and has separate areas for different age groups plus a sensory room. [Monkey Bizzness Adventure Play](/soft-play/southend/monkey-bizzness-adventure-play) in Hockley has separate under-2s and under-4s areas, a role play zone and a mini football pitch. [The Megacentre Rayleigh](/soft-play/southend/the-megacentre-rayleigh) has an under-5s side to its soft play as well as an over-5s side, and [Oxygen Rayleigh](/soft-play/southend/oxygen-rayleigh) runs structured toddler sessions for walking toddlers to age 5. The live city page lists no venue on this page as having a dedicated toddler area, so these details come from the venues' own sites — ask each venue what is running on the day you visit.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "In Rayleigh, [The Megacentre Rayleigh](/soft-play/southend/the-megacentre-rayleigh) has the most detailed party menu on this page: Soft Play Mania at £15.95 per child (minimum 10 children) for 90 minutes of soft play with a host, a Soft Play Exclusive at £240, and a Party Exclusive at £355 Tuesday to Friday, £435 on Saturdays and £485 on Sundays. In Hockley, [Monkey Bizzness Adventure Play](/soft-play/southend/monkey-bizzness-adventure-play) has a Classic party from £12.95 per child, an Ultimate package from £15.95, a weekday pre-school party from £10.95, and VIP private hire of the whole centre for up to 80 children at £325 Monday to Thursday in term time and £375 on Fridays, weekends, bank holidays and in school holidays.",
          "[Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend) offers four party packages with a hot meal included, party rooms for up to 25 children, and a £60 deposit — but publishes no per-child price, so ask for a quote. [The Daisy Patch](/soft-play/southend/the-daisy-patch) has a private party room for up to 18 children. [360 Play Basildon](/soft-play/southend/360-play-basildon-family-entertainment-centre-and-party-venue) and [Stay & Play](/soft-play/southend/stay-and-play) in Laindon both offer parties, [Dreamy Play Days](/soft-play/southend/dreamy-play-days) offers private play session hires, and [Little Play Village](/soft-play/southend/little-play-village) offers exclusive hire for parties — none of them publishes a per-child party price we could verify. [Monkey Bizness Rochford](/soft-play/southend/monkey-bizness-rochford) also offers parties. Package contents and prices change, so confirm with the venue before booking.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "[The Daisy Patch](/soft-play/southend/the-daisy-patch) is the one venue on this page marked SEN-friendly in our listings, and its own site describes a sensory haven — a calm space with sensory development tools for overwhelmed little ones — alongside its main play area for ages 0 to 5. [Monkey Bizzness Adventure Play](/soft-play/southend/monkey-bizzness-adventure-play) in Hockley runs SEN-only sessions on the first Wednesday of the month, 4pm to 6pm, with exclusive play for SEN children and their siblings at reduced capacity. [360 Play Basildon](/soft-play/southend/360-play-basildon-family-entertainment-centre-and-party-venue) offers a SEND session ticket — contact the venue directly for details.",
          "[Oxygen Rayleigh](/soft-play/southend/oxygen-rayleigh) lists autism-friendly peaceful play sessions on Wednesdays and Sundays, 5pm to 7pm, at £8 for an hour. [Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend) is listed by the Essex SEND directory as hosting monthly SEN sessions for children of all abilities and ages. [The Megacentre Rayleigh](/soft-play/southend/the-megacentre-rayleigh) also has a sensory room alongside its soft play and laser tag. At Madison Heights in Maldon, the Sk8ters roller rink lists SEND and carer sessions at £6.95. Session times change, so ask each venue what is running and when.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "The trampoline park on this page is [Oxygen Rayleigh](/soft-play/southend/oxygen-rayleigh) (26a Brook Road, Rayleigh SS6 7XL), with interconnected trampolines, a giant airbag, climbing walls, an interactive sports pitch and a mega inflatable; open jump sessions are for ages 5 and over, and climbing is not included in the standard ticket. For older children, [Adventure Island](/soft-play/southend/adventure-island-southend-on-sea) has rides including the Rage rollercoaster, with free park entry and wristbands at £30, and [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) has four indoor rides alongside its soft play. [Sealife Adventure](/soft-play/southend/sealife-adventure-southend-on-sea) is a zooquarium with sharks, otters, penguins, meerkats and monkeys, open daily 10am to 7pm.",
          "On Canvey Island, [Fantasy Island](/soft-play/southend/fantasy-island) is a seaside funfair with rides, an arcade and crazy golf, plus a small soft play area for little ones — a fairground rather than a soft play centre. [The Megacentre Rayleigh](/soft-play/southend/the-megacentre-rayleigh) has Megazone laser tag alongside its soft play, and [Monkey Puzzle](/soft-play/southend/monkey-puzzle) at Madison Heights in Maldon sits in an entertainment complex with ten-pin bowling and the Sk8ters roller rink, so older children have plenty to do there. [Castle Cove Soft Play](/soft-play/southend/castle-cove-soft-play) is the soft play inside [Waterside Farm Leisure Centre](/soft-play/southend/waterside-farm-leisure-centre-southend-on-sea) on Canvey Island. For Colchester, see [soft play in Colchester](/soft-play/colchester).",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Southend?',
        answer:
          "The cheapest child ticket we verified on a venue's own site is at [Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend): £3.50 off-peak for under-1s, with under-1s free when accompanied by a paying sibling. [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) is £7 per person for a whole-day soft play pass. Around Southend, [Monkey Puzzle](/soft-play/southend/monkey-puzzle) in Maldon lists £2 for babies aged 6 to 11 months, and [Lets Go Bonkers](/soft-play/southend/lets-go-bonkers) in Burnham-on-Crouch lists £3.50 for under-2s — though those two prices come from third-party listings, so confirm before you go. Prices as published on 3 December 2026.",
      },
      {
        question: 'Which soft play in Southend is best for toddlers?',
        answer:
          "[The Daisy Patch](/soft-play/southend/the-daisy-patch) in Chalkwell is designed entirely for ages 0 to 5, with a sensory room and unlimited play time. [Little Play Village](/soft-play/southend/little-play-village) in Hadleigh is a role play village for under-6s with a sensory area for babies, and [Dreamy Play Days](/soft-play/southend/dreamy-play-days) in Southminster runs small 0 to 5 sessions capped at about 12 children. [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) has a Play Pod for ages 4 and under, and [Monkey Bizness Rochford](/soft-play/southend/monkey-bizness-rochford) runs toddler activity mornings on term-time weekdays.",
      },
      {
        question: 'Where can I have a soft play party in Southend?',
        answer:
          "The best-priced verified party is at [The Megacentre Rayleigh](/soft-play/southend/the-megacentre-rayleigh): Soft Play Mania at £15.95 per child (minimum 10), with exclusive hire from £240. [Monkey Bizzness Adventure Play](/soft-play/southend/monkey-bizzness-adventure-play) in Hockley has parties from £12.95 per child (Classic) and £10.95 for a weekday pre-school party, with VIP private hire from £325. [Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend) offers four party packages with a hot meal included and a £60 deposit, but publishes no per-child price. [The Daisy Patch](/soft-play/southend/the-daisy-patch) has a private party room for up to 18 children, and [360 Play Basildon](/soft-play/southend/360-play-basildon-family-entertainment-centre-and-party-venue) and [Stay & Play](/soft-play/southend/stay-and-play) also offer parties.",
      },
      {
        question: 'Is there SEN-friendly soft play in Southend?',
        answer:
          "[The Daisy Patch](/soft-play/southend/the-daisy-patch) is the one venue on this page marked SEN-friendly in our listings, with a sensory room for ages 0 to 5. [Monkey Bizzness Adventure Play](/soft-play/southend/monkey-bizzness-adventure-play) in Hockley runs SEN-only sessions on the first Wednesday of the month, 4pm to 6pm. [Oxygen Rayleigh](/soft-play/southend/oxygen-rayleigh) lists autism-friendly peaceful play sessions on Wednesdays and Sundays, 5pm to 7pm, at £8 for an hour, and [Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend) is listed as hosting monthly SEN sessions. [360 Play Basildon](/soft-play/southend/360-play-basildon-family-entertainment-centre-and-party-venue) offers a SEND session ticket — contact the venue for details. Session times change, so ask each venue what is running and when.",
      },
      {
        question: 'Is there a trampoline park in Southend?',
        answer:
          "The trampoline park on this page is [Oxygen Rayleigh](/soft-play/southend/oxygen-rayleigh) in Rayleigh, with interconnected trampolines, a giant airbag, climbing walls, an interactive sports pitch and a mega inflatable, plus a soft play area for under-5s. Open jump sessions are for ages 5 and over and are listed from £15.50. There is no trampoline park in Southend-on-Sea itself; for soft play in town, [Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend) and [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) are the main options.",
      },
      {
        question: 'Which soft play in Southend opens latest?',
        answer:
          "Most Southend soft play closes between 5pm and 6:30pm. [Kids Kingdom Southend](/soft-play/southend/kids-kingdom-southend) is open daily 10am to 5:30pm, [Monkey Bizness Rochford](/soft-play/southend/monkey-bizness-rochford) is open daily 9:30am to 6pm, and [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) opens at 11am and closes between 5pm and 6pm on ordinary weekdays, staying open later in peak season. [The Megacentre Rayleigh](/soft-play/southend/the-megacentre-rayleigh) building is open until 9pm or 10pm on weekdays, but its soft play runs in pre-booked two-hour sessions, so check the session times before travelling.",
      },
      {
        question: 'Is there soft play on Southend seafront?',
        answer:
          "Yes. [Funtopia Indoor Amusement Park](/soft-play/southend/funtopia-indoor-amusement-park) on Eastern Esplanade has a six-storey soft play for ages 10 and under, with a day pass at £7 per person, plus four rides and an arcade — it is open all year round. Next to it, [Adventure Island](/soft-play/southend/adventure-island-southend-on-sea) is free to enter, with ride wristbands at £30, and [Sealife Adventure](/soft-play/southend/sealife-adventure-southend-on-sea) is a zooquarium charging from £16 per ticket. Funtopia is next to the main entrance to Southend Pier, with two train stations in walking distance.",
      },
    ],
  },

  carlisle: {
    // Carlisle verified guide, rewritten 7 December 2026 after five venues were added to the
    // live database (Aztec, Daisy Lane, Whale of a Time, Walby Farm Park, Fusion). Live page
    // now lists 4 soft play centres (6 venues counting the play farm and trampoline park).
    // The Magic Castle is NOT named: its company, The Magic Castle (Carlisle) Ltd, was
    // struck off 19 May 2026 and it has no website — confirmed closed. Noah's Ark is NOT
    // named: no Google listing, website or company record could be found.
    // Prices verified from own sites 7 December 2026: Aztec, Whale of a Time, Wee Rascalz
    // parties, Fusion, Walby Farm Park. Daisy Lane publishes no entry price (only a
    // £20/month membership); its £8.50 session voucher is from its booking page, verified
    // 3 December 2026. Wee Rascalz publishes NO general admission prices: its Plans &
    // Pricing page is empty ("No plans available").
    // [VERIFY] Wee Rascalz row: own site says Sat–Sun close 14:45, row says 15:00; row has
    // city "Cumberland" instead of "Carlisle". Guide uses the own-site hours.
    // No Carlisle blog post exists (/blog/best-soft-play-in-carlisle is a 404), so none is linked.
    // No Penrith, Workington, Whitehaven, Keswick, Hexham or Kendal hub exists in towns.json,
    // so nearbyHubs is Dumfries only; Penrith is named unlinked in the text.
    verifiedOn: '7 December 2026',
    contentUpdated: '2026-12-07',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'dumfries', label: 'Dumfries' }],
    sections: [
      { heading: 'Soft play in Carlisle: where it is', paragraphs: [
        "Carlisle has four soft play centres, all listed on this page. The biggest is [Aztec Adventure Play](/soft-play/carlisle/aztec-adventure-play) on Crown Street (CA2 5AB), a short walk from the city centre shops, rated 4.2 from 357 Google reviews. [Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) is a family-run, jungle-themed centre at Unit 13, Currock Road Trade Centre, on Currock Road (CA2 5AD), rated 4.4. It has a dedicated under-3s area and a more adventurous play frame for older children, a single entry and exit point so children stay contained, and free parking and free WiFi on site. It was voted Best Party or Entertainment Provider in the Cumbria Baby and Children's Business Awards 2026.",
        "The other two centres suit the youngest children. [Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) on West Tower Street (CA3 8QT) is a themed role-play village for ages 0 to 8, with a shop, a café, a vets and a police station to play in. [Whale of a Time Soft Play](/soft-play/carlisle/whale-of-a-time-soft-play) at Harraby Community Centre on Edgehill Road is for ages 0 to 5 only, with hourly sessions through the week and on Saturday mornings — it has been running for 21 years.",
        "For older children, [Fusion Trampoline Park Carlisle](/soft-play/carlisle/fusion-trampoline-park-carlisle) on Millrace Road (CA2 5RS), behind Sainsbury's, has more than 100 interconnected trampolines plus a three-floor soft play zone, climbing walls, a Skyrider and Jurassic Golf, and is rated 4.5 from 698 Google reviews. [Walby Farm Park](/soft-play/carlisle/walby-farm-park), a few miles out of Carlisle towards Brampton, has Cumbria's largest indoor adventure play barn with a 24-foot Demon Drop slide. Heading north? See [soft play in Dumfries](/soft-play/dumfries). There is no Penrith hub page yet, but Rheged near Penrith, about 18 miles south, also has indoor play.",
      ] },
      { heading: 'Prices: what soft play costs in Carlisle', paragraphs: [
        "The cheapest soft play in Carlisle is [Whale of a Time Soft Play](/soft-play/carlisle/whale-of-a-time-soft-play) at Harraby Community Centre: £4.00 per hour per child for ages 0 to 5, in hourly sessions on weekday mornings and afternoons and on Saturday mornings. Prices below are as published on each venue's own website on 7 December 2026; check before you travel.",
        "Aztec Adventure Play publishes its prices and is the clearest point of comparison for a full-size centre. Off-peak, under-2s go free, 2 to 4 year olds pay £5.50 and ages 5 and over pay £6. At peak times it is £7 for 2 to 4 year olds and £9 for ages 5 and over, with under-2s still free. Aztec is walk-ins only for general play — it does not take bookings — and children under 148cm tall are welcome on the play frame. It is closed on Mondays.",
        "[Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) does not publish an entry price. It runs bookable play sessions through its booking page, with vouchers at £8.50 per session, or £10 for a hot drink and a play session, and a £20 monthly membership for regular visitors. [Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) also publishes no general admission prices — its Plans & Pricing page is empty — so ask them directly or check their Facebook page before travelling. Its party prices are published, and are in the birthday parties section below.",
        "For the trampoline park, Fusion Trampoline Park charges £12.45 per person for a one-hour peak jump session, £18.67 for two hours and £28 for three hours, with toddler tickets (ages 2 to 4) at £6.50. Its term-time toddler unlimited play runs Monday to Friday, 11am to 3pm, at £6.50 per person including parents. Grip socks are mandatory and cost £2.95 a pair. Walby Farm Park charges £16.45 per child and £14.95 per adult booked online, with under-1s free, and is open 10am to 5.30pm.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) has a dedicated under-3s area full of mirrors, liquid tiles, jigsaws and soft play shapes for building, separate from the main frame. [Aztec Adventure Play](/soft-play/carlisle/aztec-adventure-play) also has a full play area separate from the main frame for under-3s only, and adults are allowed onto the play area to supervise younger children.",
        "[Whale of a Time Soft Play](/soft-play/carlisle/whale-of-a-time-soft-play) is built entirely for the youngest children — ages 0 to 5, at £4.00 per hour — with hourly sessions through the week and on Saturday mornings. [Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) is built entirely around younger children: its themed role-play village — a shop, a café, a vets and a police station — is for ages 0 to 8, and it runs a baby and toddler social on Wednesdays from 11.30am to 1pm, for ages 0 to 4, at £2.50 to £5.",
        "[Fusion Trampoline Park Carlisle](/soft-play/carlisle/fusion-trampoline-park-carlisle) suits toddlers too: its term-time toddler unlimited play runs Monday to Friday from 11am to 3pm at £6.50 per person, with a toddler-exclusive hour from 1pm to 2pm when only toddlers and parents are on the arena, and weekend toddler sessions run 10am to 11am at £6.50.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) is the party specialist in town — it was voted Best Party or Entertainment Provider in the Cumbria Baby and Children's Business Awards 2026. Public parties during opening hours cost £5.50 per child and private parties with exclusive use of the whole centre cost £6 per child, both with a minimum of 20 children (maximum 35), a £30 non-refundable deposit and unlimited jugs of juice. Party boxes are £4.50 per child and hot dogs £2.50 per child, or you can bring your own food.",
        "[Aztec Adventure Play](/soft-play/carlisle/aztec-adventure-play) runs four party types — Laser Wars, Build a Bear, Lets Play and an after-school party — all two hours except the after-school party at an hour and a half, with a party host, reserved tables and unlimited juice jugs, but it does not publish party prices on its website, so ask for a quote.",
        "[Fusion Trampoline Park Carlisle](/soft-play/carlisle/fusion-trampoline-park-carlisle) runs parties for ages 5 and over lasting an hour and 45 minutes with a dedicated host: Standard parties are £14.95 per person off-peak and £16.95 at peak, Polar Krush parties £16.95 and £18.95, and VIP parties £18.95 and £20.95. Toddler parties for under-5s are £7.95 per person off-peak with cold food and £9.95 with hot food. [Whale of a Time Soft Play](/soft-play/carlisle/whale-of-a-time-soft-play) offers Sunday parties at £80 in total for up to 30 children: one hour in soft play and 45 minutes in the party room, with a £10 deposit at least two weeks ahead (food not included). [Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) also hosts parties and events — contact them directly, as no party price is published.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "Two Carlisle venues run bookable quiet sessions that are worth knowing about.",
        "Aztec Adventure Play runs SEN private sessions, bookable in advance, with the centre closed to the general public, no music and no flashing lights: the most recent was on Saturday 29 November, 10am to 11.30am, at £6 per ticket, and it ran a Halloween SEN session on 29 October. Bee Unique, the autism charity, runs exclusive soft play sessions hosted at [Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world), bookable through Bookwhen — one ran on 3 December 2026.",
        "If your child needs a quieter visit, term-time weekday mornings are generally the calmest time at all of these venues, and Fusion Trampoline Park's toddler-exclusive hour, weekdays 1pm to 2pm in term time, is a calmer slot for younger children. Ask any venue directly about quiet sessions before travelling, as SEN session dates are announced a few weeks ahead rather than running weekly.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Carlisle does have a trampoline park, and it is the best option in the city for older children. [Fusion Trampoline Park Carlisle](/soft-play/carlisle/fusion-trampoline-park-carlisle) on Millrace Road (CA2 5RS) has more than 100 wall-to-wall interconnected trampolines, a giant air bag and jump tower, climbing walls, slam dunk courts, a Skyrider ride and a three-floor soft play zone. A one-hour peak jump session is £12.45 per person, with two hours at £18.67 and three at £28, and grip socks cost £2.95. It is open Monday to Thursday 11am to 7pm, Friday 11am to 8pm, Saturday 10am to 6pm and Sunday 10am to 5pm. Its Friday-night Fusion Beat session for ages 8 to 16 costs £14 for two hours, and Jurassic Golf — available only at Carlisle — is £8.95 for over-12s, £6.95 for under-12s and £28 for a family of four.",
        "The dedicated soft play centres all top out young: [Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) is for ages 0 to 8, [Whale of a Time Soft Play](/soft-play/carlisle/whale-of-a-time-soft-play) is for ages 0 to 5 only, Aztec welcomes children under 148cm tall, and [Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) is built around an under-3s area and a frame for older children up to about 11. For children over 12, Fusion is the realistic option, alongside bowling at Hollywood Bowl on Currock Road.",
        "[Walby Farm Park](/soft-play/carlisle/walby-farm-park) is the other big day out for older children: its indoor adventure play barn has the 24-foot Demon Drop slide and a wavy Astra slide, and adults can join in on the play equipment. It charges £16.45 per child and £14.95 per adult booked online, with under-1s free, and is open 10am to 5.30pm.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Carlisle?',
        answer:
          "The cheapest is [Whale of a Time Soft Play](/soft-play/carlisle/whale-of-a-time-soft-play) at Harraby Community Centre, at £4.00 per hour per child for ages 0 to 5. Next is [Aztec Adventure Play](/soft-play/carlisle/aztec-adventure-play), at £5.50 for ages 2 to 4 and £6 for ages 5 and over off-peak, rising to £7 and £9 at peak, with under-2s free. [Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) does not publish its entry prices, so ask them directly before you go. [Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) charges £8.50 per play session via its booking page.",
      },
      {
        question: 'Where is the best soft play for toddlers in Carlisle?',
        answer:
          "[Whale of a Time Soft Play](/soft-play/carlisle/whale-of-a-time-soft-play) is built entirely for ages 0 to 5, at £4.00 per hour. [Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) has a dedicated under-3s area with mirrors, liquid tiles, jigsaws and soft shapes, and [Aztec Adventure Play](/soft-play/carlisle/aztec-adventure-play) has a separate under-3s area of its own. [Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) is built entirely for ages 0 to 8, with a role-play village and a Wednesday baby and toddler social for ages 0 to 4. [Fusion Trampoline Park Carlisle](/soft-play/carlisle/fusion-trampoline-park-carlisle) runs toddler unlimited play on weekday mornings in term time at £6.50 per person, with a toddler-exclusive hour from 1pm to 2pm.",
      },
      {
        question: 'Can I book a birthday party at soft play in Carlisle?',
        answer:
          "Yes. [Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) offers public parties at £5.50 per child and private parties with exclusive use at £6 per child, both with a minimum of 20 children and a £30 deposit. [Aztec Adventure Play](/soft-play/carlisle/aztec-adventure-play) runs Laser Wars, Build a Bear, Lets Play and after-school parties but does not publish prices. [Fusion Trampoline Park Carlisle](/soft-play/carlisle/fusion-trampoline-park-carlisle) charges from £14.95 per person for ages 5 and over, and £7.95 per person for toddler parties. [Whale of a Time Soft Play](/soft-play/carlisle/whale-of-a-time-soft-play) offers Sunday parties at £80 in total for up to 30 children. [Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) also hosts parties — ask them directly for prices.",
      },
      {
        question: 'Is there SEN-friendly soft play in Carlisle?',
        answer:
          "None of the venues listed for Carlisle is currently marked as SEN-friendly. Aztec Adventure Play runs bookable SEN private sessions with the centre closed to the public, no music and no flashing lights — the most recent was 29 November 2026 at £6 per ticket. Bee Unique, the autism charity, runs exclusive soft play sessions hosted at Wee Rascalz Adventure World, bookable through Bookwhen. Term-time weekday mornings are generally the quietest time to visit.",
      },
      {
        question: 'Is there a trampoline park in Carlisle?',
        answer:
          "Yes. [Fusion Trampoline Park Carlisle](/soft-play/carlisle/fusion-trampoline-park-carlisle) on Millrace Road (CA2 5RS) has more than 100 interconnected trampolines, a giant air bag, climbing walls, a Skyrider and a three-floor soft play zone. A one-hour peak jump session is £12.45 per person, toddler tickets (ages 2 to 4) are £6.50, and grip socks cost £2.95. It is open Monday to Thursday 11am to 7pm, Friday 11am to 8pm, Saturday 10am to 6pm and Sunday 10am to 5pm. Jurassic Golf is £8.95 for over-12s and £6.95 for under-12s.",
      },
      {
        question: 'What soft play in Carlisle is open latest?',
        answer:
          "Aztec Adventure Play stays open latest of the dedicated soft play centres, until 5.30pm Tuesday to Friday, 5pm on Saturdays and 4pm on Sundays, and it is closed on Mondays. Wee Rascalz Adventure World closes at 4.30pm on weekdays but at 2.45pm on Saturdays and Sundays, so a weekend afternoon visit will not work there. Fusion Trampoline Park is open latest overall, until 8pm on Fridays.",
      },
      {
        question: 'Is there soft play near Carlisle city centre?',
        answer:
          "Yes. [Aztec Adventure Play](/soft-play/carlisle/aztec-adventure-play) on Crown Street is a short walk from the city centre shops, and [Daisy Lane Carlisle](/soft-play/carlisle/daisy-lane-carlisle) is on West Tower Street in the city centre. [Wee Rascalz Adventure World](/soft-play/carlisle/wee-rascalz-adventure-world) is on Currock Road, a short drive south of the centre, with free parking on site. Aztec is closed on Mondays and Wee Rascalz closes at 2.45pm at weekends, so check times before setting off.",
      },
    ],
  },

  beverley: {
    // Beverley guide, checked 3 December 2026 against each venue's own website or Google listing.
    // Live page lists 3 venues, matching towns.json (venueCount 3, avgRating 4.4); data export has
    // 4 rows. The extra row, Sweet Soft Play, is a mobile party-hire service with no rating and
    // does not appear on the live page, so it is not linked below. Only Jack in the Box is a
    // dedicated soft play centre in Beverley itself; East Riding Leisure is a leisure centre
    // with soft play, and Let Loose is an adventure park on Hull Road in Woodmansey, south of
    // Beverley, named in its real town below. Jump Inc by AirHop Beverley at Flemingate CLOSED
    // in July 2026, so Beverley currently has no trampoline park. Prices verified from its own
    // site for Jack in the Box only. Let Loose no longer runs daily drop-ins, so it publishes
    // no regular entry price; East Riding Leisure publishes no soft play price.
    // No Beverley blog post exists (/blog/best-soft-play-in-beverley 404s), so none is linked.
    // Price/hour conflicts are flagged [VERIFY] in the report, not in the text below.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    kind: 'listings',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'hull', label: 'Hull' }, { slug: 'driffield', label: 'Driffield' }, { slug: 'bridlington', label: 'Bridlington' }],
    sections: [
      { heading: 'Soft play in Beverley: where it is', paragraphs: [
        "Beverley has three soft play venues listed, but only one of them is a dedicated soft play centre in the town itself. [Jack in the Box Soft Play and Role Play](/soft-play/beverley/jack-in-the-box-soft-play-and-role-play) on Annie Reed Road, on the Grovehill industrial estate, is the highest rated at 4.6 from 697 reviews, with a multi-level soft play frame and a role play village upstairs. [East Riding Leisure Beverley](/soft-play/beverley/east-riding-leisure) is the council leisure centre on Flemingate, right in the town centre, rated 4.3 from 677 reviews, with a soft play area alongside its pools, Clip 'n Climb and sports hall. [Let Loose Yorkshire](/soft-play/beverley/let-loose-yorkshire) is a 4-acre adventure park on Hull Road in Woodmansey, just south of Beverley, rated 4.4 from 328 reviews, with indoor soft play inside its giant geo-dome alongside climbing, ropes and outdoor activities.",
        "That split matters before you set off: Let Loose is no longer a turn-up-and-play venue. Since coming under new charity ownership in 2024 it has stopped daily public drop-ins and now opens for group bookings, schools and special open days through the year, plus a Thursday Stay & Play session (see below). If you want a straightforward drop-in soft play visit, Jack in the Box is the reliable option, and East Riding Leisure is the town-centre alternative — but check its soft play session times before you go, as they are not published alongside the leisure centre's opening hours.",
        "Beverley is a small scene, so families often look to Hull as well — it is about a 20-minute drive and has 16 listed venues. The Hull guide already points back here, and for the wider choice see [soft play in Hull](/soft-play/hull).",
      ] },
      { heading: 'Prices: what soft play costs in Beverley', paragraphs: [
        "Only one Beverley venue publishes full entry prices, so this section is short. The figures below are as published on Jack in the Box's own website and booking system on 3 December 2026.",
        "At [Jack in the Box Soft Play and Role Play](/soft-play/beverley/jack-in-the-box-soft-play-and-role-play), weekends, school holidays and school closure days are 2.5-hour timed slots: babies under 6 months go free, 6 to 11 month olds are £4.75, 1 year olds £10.85, 2 to 3 year olds £11.85, 4 to 12 year olds £12.35 and adults £4.25. On term-time weekdays before 3:30pm it is cheaper and you can stay and play all day: from £3.75 for 6 to 11 month olds, £7.85 for 1 year olds, £8.85 for 2 to 3 year olds and for 4 to 12 year olds, and from £2.00 for adults, with under 6 months free. Its after-school Play & Eat sessions are £10.50, including a child's entry and a meal from the children's menu. Booking online in advance is recommended, as it is the only way to guarantee entry at weekends and in holidays.",
        "The role play village upstairs is booked separately: 90-minute sessions from £8.95 per child, from £3.95 per adult, from £4.00 for 6 to 11 month olds and free for under 6 months, with a combi ticket covering both soft play and role play on term-time weekdays.",
        "At [Let Loose Yorkshire](/soft-play/beverley/let-loose-yorkshire) in Woodmansey there is no regular drop-in price to quote, because there are no regular drop-ins. Its Thursday term-time Stay & Play session is £3.50 per adult and child, with additional children £1 each and under 12 months free — the cheapest soft play session in the Beverley area. Open park days are listed at £7 per child aged 1 to 17 and £2 per adult, with babies under 12 months free, but check when booking, as the venue's own ticket page currently shows no tickets on sale.",
        "We could not find a published soft play entry price for [East Riding Leisure Beverley](/soft-play/beverley/east-riding-leisure). The leisure centre is pay-as-you-go with no membership needed, and memberships start from £15.50 a month, but soft play session prices are not listed on its website — ask at reception or call 01482 393980 before travelling.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Jack in the Box Soft Play and Role Play](/soft-play/beverley/jack-in-the-box-soft-play-and-role-play) is the best set up for the youngest children. It has a baby area for 18 months and under, with a baby ball pool, sensory lights and soft play elements, a toddler soft play area for 4s and under, and a bigger-kids frame for 4 to 12 year olds. Jack's Toybox, a calmer space for under-5s with giant LEGO bricks, toy trucks and wall puzzles, is open 9:30am to 3pm, Monday to Friday in term time. The role play village upstairs suits pre-walkers upwards, with 14 play settings including a supermarket, bakery and ice cream van.",
        "At [Let Loose Yorkshire](/soft-play/beverley/let-loose-yorkshire) in Woodmansey, the Thursday term-time Stay & Play session, 10am to 2pm, is aimed at bumps, babies, toddlers and pre-schoolers, with extended soft play inside the heated geo-dome and a cafe, at £3.50 per adult and child. It is the quietest, gentlest session in the area — but it only runs on Thursdays in term time, so plan around it.",
        "[East Riding Leisure Beverley](/soft-play/beverley/east-riding-leisure) suits babies and toddlers as a second option: reviewers praise its soft play for little ones, and its learner pool is aimed at toddlers. For term-time weekday mornings, Jack in the Box is the calmest bet — it runs at 65% of its previous capacity, and weekday daytime sessions are stay-as-long-as-you-like.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "Only one Beverley venue publishes party prices. At [Jack in the Box Soft Play and Role Play](/soft-play/beverley/jack-in-the-box-soft-play-and-role-play), weekend and school-holiday parties are £19.95 per child and after-school parties are £14.95 per child, both including one free adult entry per child booked, for a minimum of 12 and a maximum of 24 children.",
        "[East Riding Leisure Beverley](/soft-play/beverley/east-riding-leisure) lists parties among its facilities, including pool parties, but publishes no Beverley party price on its website — contact the centre for packages and prices. [Let Loose Yorkshire](/soft-play/beverley/let-loose-yorkshire) in Woodmansey takes group bookings and venue hire and asks you to email for packages and prices, but it does not publish a standard children's party package. Sweet Soft Play, a mobile soft play hire service based outside Beverley, is not a drop-in centre and is not listed on the live Beverley page, but it hires soft play equipment out for parties at home — worth knowing if you want the party at your own venue. Party prices and availability are set by each venue, so ask them directly.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "None of the three venues listed for Beverley is currently marked as SEN-friendly on this site, and none publishes a regular SEN session time. The nearest dedicated SEN sessions used to be at Jump Inc by AirHop Beverley, which ran them on Monday evenings — but that venue closed in July 2026, so those sessions no longer run.",
        "The best options now are the quieter sessions rather than a labelled SEN slot. [Jack in the Box Soft Play and Role Play](/soft-play/beverley/jack-in-the-box-soft-play-and-role-play) has sensory areas — its baby area has twinkling sensory lights and its toddler zone has interactive wall games — and it caps numbers at 65% of previous capacity, so term-time weekday mornings are noticeably calmer than weekends. Jack's Toybox, its under-5s space, is open weekday mornings in term time and is designed as a calmer area. The Thursday Stay & Play at [Let Loose Yorkshire](/soft-play/beverley/let-loose-yorkshire) in Woodmansey is a small, relaxed session inside the geo-dome. Ask each venue what it can do before you visit, as several run quieter provision without advertising it.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Beverley no longer has a trampoline park. Jump Inc by AirHop Beverley at Flemingate closed in July 2026, and its own website now carries a closure notice. The nearest trampoline and inflatable parks are in Hull, about a 20-minute drive — see [soft play in Hull](/soft-play/hull) for the Hull venues.",
        "For older children in Beverley itself, the dedicated soft play tops out at age 12: [Jack in the Box Soft Play and Role Play](/soft-play/beverley/jack-in-the-box-soft-play-and-role-play) is for babies through to 12 year olds, with its role play village, driving school track and game zone alongside the main frame. [East Riding Leisure Beverley](/soft-play/beverley/east-riding-leisure) suits older children better, with Clip 'n Climb, 45-minute pool inflatable sessions, a wave machine and flume in the main pool, and sports hall games. [Let Loose Yorkshire](/soft-play/beverley/let-loose-yorkshire) in Woodmansey is aimed at older children and teenagers as well as little ones, with high and low ropes, a climbing wall, a leap of faith and drop slide — but remember it is group bookings and open days only, not daily drop-in.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Beverley?',
        answer:
          "The cheapest session is the Thursday term-time Stay & Play at Let Loose Yorkshire in Woodmansey, at £3.50 per adult and child, with additional children £1 each and under 12 months free — but it only runs on Thursdays, 10am to 2pm, in term time. For a regular drop-in, Jack in the Box is cheapest on a term-time weekday, from £7.85 for a 1 year old and £8.85 for ages 2 to 12, with adults from £2.00; at weekends and in school holidays it is £10.85 to £12.35 per child and £4.25 per adult. East Riding Leisure publishes no soft play price, so check with the centre.",
      },
      {
        question: 'Which soft play in Beverley is best for toddlers?',
        answer:
          "Jack in the Box is best for toddlers: it has a baby area for 18 months and under, a toddler soft play area for 4s and under, and Jack's Toybox, a calmer under-5s space open 9:30am to 3pm on term-time weekdays. The Thursday Stay & Play at Let Loose Yorkshire in Woodmansey is also aimed at babies, toddlers and pre-schoolers, at £3.50 per adult and child. East Riding Leisure has a learner pool for toddlers alongside its soft play.",
      },
      {
        question: 'Can I book a birthday party at soft play in Beverley?',
        answer:
          "Yes, at Jack in the Box: weekend and school-holiday parties are £19.95 per child and after-school parties are £14.95 per child, for 12 to 24 children, including one free adult per child. East Riding Leisure lists parties as a facility but publishes no Beverley party price, and Let Loose Yorkshire in Woodmansey takes group bookings by email rather than publishing a standard party package. Ask each venue directly for availability.",
      },
      {
        question: 'Is there SEN-friendly soft play in Beverley?',
        answer:
          "None of the three Beverley venues is currently marked as SEN-friendly and none publishes a regular SEN session. Jump Inc by AirHop Beverley used to run SEN sessions on Monday evenings, but it closed in July 2026. The calmest options now are term-time weekday mornings at Jack in the Box, which caps numbers at 65% of capacity and has sensory areas, and the small Thursday Stay & Play session at Let Loose Yorkshire in Woodmansey. Ask each venue what it can offer before you visit.",
      },
      {
        question: 'Is there a trampoline park in Beverley?',
        answer:
          "No — not any more. Jump Inc by AirHop Beverley at Flemingate closed in July 2026. The nearest trampoline and inflatable parks are in Hull, about a 20-minute drive; see soft play in Hull for those venues. For older children in Beverley itself, East Riding Leisure has Clip 'n Climb and pool inflatables, and Let Loose Yorkshire in Woodmansey has ropes courses and a climbing wall on its open days.",
      },
      {
        question: 'What soft play in Beverley is open latest?',
        answer:
          "Jack in the Box is open latest for dedicated soft play: 9:30am to 6pm Monday to Friday and 9:30am to 5:30pm on Saturdays and Sundays, with 2.5-hour timed slots at weekends and in school holidays. East Riding Leisure's building is open until 9pm on weekdays and 8:30pm at weekends, but those are leisure centre hours, not soft play session times, so check with the centre. Let Loose Yorkshire is only open on Thursdays from 10am to 2pm for its Stay & Play session, plus group bookings and special open days.",
      },
      {
        question: 'Is there soft play near Beverley town centre?',
        answer:
          "Yes. East Riding Leisure Beverley is on Flemingate in the town centre, with a soft play area, pools and Clip 'n Climb, and up to 4 hours free parking for leisure centre users. Jack in the Box is on Annie Reed Road on the Grovehill industrial estate, a short drive from the centre. Let Loose Yorkshire is further out, on Hull Road in Woodmansey, south of Beverley — and it is open days and group bookings only, so check dates before travelling.",
      },
    ],
  },

  bournemouth: {
    // Bournemouth guide, checked 3 December 2026 against each venue's own website or Google listing.
    // Live page states 22 venues; data/generated/venues.json has 32 rows with townSlug
    // 'bournemouth'. The 22 = the 22 rows with venueType 'indoor' (lib/venueTypes.ts);
    // the other 10 rows (3 leisure-centre, 6 family-attraction, 1 play-farm) are not in the
    // main listing. The fetched live page rendered 19 cards; Little Pickles is confirmed in
    // the 22 by the page FAQ, and Indoor Play Solutions and Neptunes did not render in the
    // fetch but are 'indoor' rows. Only 10 of the 22 are in Bournemouth itself (BH1-BH11);
    // the rest are in Poole (5), Ferndown, Christchurch (3), Ringwood (2), New Milton and
    // Blandford Forum, named in their real towns below.
    // Prices verified from own sites for Lemur Landings (2026 price image), Oasis Fun,
    // Lollipops, Mini Monsters, Little Pickles, Wild Ones, Itsy Bitsyccino, Kids Play Cafe
    // (via Day Out With The Kids), Little Bugs, The Hideout (2023 Mumbler review only),
    // Jungle City (own-site price image), The Ark, The Barnyard, Ringwood PlayZone,
    // Discovery Village, Crazy Monsters, BCP Kings Park Action Zone and BH Live soft play.
    // No published entry prices found for Neptunes, Party & Play, Soft Play Room, BH2 Leisure
    // or The Junction, so none is quoted for them.
    // Reported closed: Cosy Village Play Cafe (June 2026) and Little Treasures Village
    // (closed 31 Jan 2026, relocating). Not soft play at all: Jurassic Play Jungle is an
    // outdoor playground in Central Gardens, and Indoor Play Solutions is a soft play
    // equipment supplier, not a public venue. Kids Play Cafe Charminster is up for sale.
    // Blog /blog/best-soft-play-in-bournemouth exists (updated 24 Oct 2026) but still says
    // 28 venues — stale against the live 22 — so it is linked below with that caveat in [VERIFY].
    // No Poole, Christchurch, Wimborne, Ringwood or Ferndown hub exists in towns.json, so
    // nearbyHubs uses Southampton, Portsmouth and Salisbury.
    // Price/hour conflicts are flagged [VERIFY] in the report, not in the text below.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'southampton', label: 'Southampton' }, { slug: 'portsmouth', label: 'Portsmouth' }, { slug: 'salisbury', label: 'Salisbury' }],
    sections: [
      { heading: 'Soft play in Bournemouth: where it is', paragraphs: [
        "Bournemouth itself has ten soft play venues on this page, and most of them are small play cafes rather than big centres. In the town centre is [Oasis Fun Bournemouth](/soft-play/bournemouth/oasis-fun-bournemouth) on Glen Fern Road, the town's big indoor fun centre with soft play, bowling and mini golf, rated 4.2 from 1,028 reviews. In Westbourne is [Lollipops Café](/soft-play/bournemouth/lollipops-caf) on Landseer Road, a three-storey soft play frame inside a converted church, rated 4.5 from 402 reviews. In Charminster is [Kids Play Cafe - Charminster](/soft-play/bournemouth/kids-play-cafe-charminster), a role play cafe for ages 0 to 6, rated 4.6 from 236 reviews. Around Winton and Moordown are [Mini Monsters Play Cafe](/soft-play/bournemouth/mini-monsters-childrens-play-cafe-0-5-years) on Wimborne Road, rated 5.0 from 32 reviews, [Itsy Bitsyccino](/soft-play/bournemouth/itsy-bitsyccino), rated 4.9 from 62 reviews, and [Little Pickles Play Room](/soft-play/bournemouth/little-pickles-play-room) on Wimborne Road in Moordown, rated 4.6 from 189 reviews. In Kinson is [Wild Ones Play Cafe](/soft-play/bournemouth/wild-ones-play-cafe-bournemouth), rated 4.8 from 87 reviews, and [Soft Play Room](/soft-play/bournemouth/soft-play-room) on Moore Avenue, which has a single Google review and no published prices or hours — check before travelling.",
        "Two Bournemouth venues on this page are reported closed. [Cosy Village Play Cafe](/soft-play/bournemouth/cosy-village-play-cafe-bournemouth) in Kinson is reported closed down since June 2026. [Jurassic Play Jungle](/soft-play/bournemouth/jurassic-play-jungle-bournemouth) on Bradburne Road is not a soft play centre at all: it is an outdoor playground in Central Gardens, with wooden climbing frames, swings, a zip wire and a sandpit. The town centre also has a soft play venue that is not in our directory yet: Roobidoos, a new soft play and role play village at the Piccadilly Hotel on Bath Road, with a toddler area for ages 0 to 24 months, a cafe and birthday parties from £250.",
        "The highest-rated venue on this page is [Mini Monsters Play Cafe](/soft-play/bournemouth/mini-monsters-childrens-play-cafe-0-5-years) at 5.0 from 32 reviews. The best-reviewed venues with the most reviews are not in Bournemouth at all: [Discovery Village](/soft-play/bournemouth/discovery-village) in Christchurch is rated 4.9 from 299 reviews, [The Barnyard](/soft-play/bournemouth/the-barnyard) in Ringwood is rated 5.0 from 15 reviews, and [Little Bugs Soft Play](/soft-play/bournemouth/little-bugs-soft-play) in Ferndown is rated 4.9 from 51 reviews. The most-reviewed venues overall are [Tower Park](/soft-play/bournemouth/tower-park) in Poole (4.3 from 8,442 reviews), [BH2 Leisure](/soft-play/bournemouth/bh2-leisure-bournemouth) in Bournemouth town centre (4.4 from 3,619 reviews), [Snowtrax Alpine Activity Centre & Snowsports Shop](/soft-play/bournemouth/snowtrax-alpine-activity-centre-and-snowsports-shop) in Christchurch (4.5 from 1,571 reviews) and [Oasis Fun Bournemouth](/soft-play/bournemouth/oasis-fun-bournemouth) (4.2 from 1,028 reviews).",
        "The rest of this page covers the towns around Bournemouth, and they are not Bournemouth venues. Poole has five: [Lemur Landings](/soft-play/bournemouth/lemur-landings) and [Jungle City Soft Play](/soft-play/bournemouth/jungle-city-soft-play) at Tower Park and Alder Hills, [The Ark](/soft-play/bournemouth/the-ark) at Poole Park, [Neptunes Family Entertainment Centre](/soft-play/bournemouth/neptunes-family-entertainment-centre) on Poole Quay and [The Hideout Soft Play](/soft-play/bournemouth/the-hideout-soft-play) in Canford Heath. Ferndown has [Little Bugs Soft Play](/soft-play/bournemouth/little-bugs-soft-play) on Ringwood Road. Christchurch has [Little Treasures Village](/soft-play/bournemouth/little-treasures-village) in Saxon Square, which is closed while it relocates, [Discovery Village](/soft-play/bournemouth/discovery-village) at Merritown Lane and [Snowtrax Alpine Activity Centre & Snowsports Shop](/soft-play/bournemouth/snowtrax-alpine-activity-centre-and-snowsports-shop) at Matchams Lane. Ringwood has [The Barnyard](/soft-play/bournemouth/the-barnyard) on Kings Arms Lane and [Ringwood Health and Leisure](/soft-play/bournemouth/ringwood-health-and-leisure) on Parsonage Barn Lane. [Party & Play](/soft-play/bournemouth/party-play-bournemouth) is in New Milton, [Crazy Monsters Soft Play](/soft-play/bournemouth/crazy-monsters-soft-play) is in Blandford Forum, and [Salt Pig the Farm - Putlake](/soft-play/bournemouth/salt-pig-the-farm-putlake) is a farm park near Swanage. [BCP Leisure, Kings Park Leisure and Learning Centre](/soft-play/bournemouth/bcp-leisure-kings-park-leisure-and-learning-centre-bournemouth) in Bournemouth has a soft play area, the Action Zone, for ages 18 months to 12 years. [The Junction Sports & Leisure Centre](/soft-play/bournemouth/the-junction-sports-leisure-centre-bournemouth) is in Broadstone, Poole, and the Corfe Mullen, Ferndown and Wareham children's centres ([Corfe Mullen Children's Centre](/soft-play/bournemouth/corfe-mullen-childrens-centre), [Ferndown children's centre](/soft-play/bournemouth/ferndown-childrens-centre) and [Wareham Children's Centre](/soft-play/bournemouth/wareham-childrens-centre)) run stay-and-play groups rather than drop-in soft play. [Indoor Play Solutions](/soft-play/bournemouth/indoor-play-solutions-bournemouth) in Christchurch is a soft play equipment supplier, not a public play centre. For Southampton, see [soft play in Southampton](/soft-play/southampton), and for Portsmouth, [soft play in Portsmouth](/soft-play/portsmouth).",
      ] },
      { heading: 'Prices: what soft play costs in Bournemouth', paragraphs: [
        "Most Bournemouth venues publish entry prices, and the play cafes are far cheaper than the big centres. The figures below are as published on each venue's own website on 3 December 2026. The cheapest soft play anywhere in the area is the BH Live under-5s soft play at Corfe Mullen leisure centre at £1.50 per child, followed by Pelhams at £2.50 and Littledown at £3 — none of the three is in our directory yet, so check BH Live Active before you go.",
        "In Bournemouth itself, [Lollipops Café](/soft-play/bournemouth/lollipops-caf) charges £1 for 0 to 6 month olds, £4.50 for 7 to 11 month olds and £5.50 for 12 months to 7 years, with adults free, and is card only. [Mini Monsters Play Cafe](/soft-play/bournemouth/mini-monsters-childrens-play-cafe-0-5-years) charges £5 per child with one free adult and £1 for extra adults, for ages 0 to 5. [Little Pickles Play Room](/soft-play/bournemouth/little-pickles-play-room) charges £4.50 for under 6 months including a free hot drink, £5 for 6 months to 1 year and £6 for 1 to 5 years, with one free adult per child, £1 for extra adults and £2 off per additional sibling. [Wild Ones Play Cafe](/soft-play/bournemouth/wild-ones-play-cafe-bournemouth) charges £4 for under 6 months and £6.50 for 6 months to 4 years, with babes in arms free and two siblings for £10, and a Wednesday one-hour session from £3. [Itsy Bitsyccino](/soft-play/bournemouth/itsy-bitsyccino) works differently: there is no play charge as such — you pay £6.50 for the first child, fully redeemable in the coffee shop, and £2 for additional siblings, also redeemable, for ages 0 to 6. [Kids Play Cafe - Charminster](/soft-play/bournemouth/kids-play-cafe-charminster) charges £5 per child, with two adults free and pre-walkers free with a paying sibling, for ages 0 to 6.",
        "The big centres cost roughly twice as much. [Lemur Landings](/soft-play/bournemouth/lemur-landings) in Poole charges, off-peak in term time, £4.30 for under 1s with a parent, £8.50 for 12 to 23 months, £11 for 2 to 3 years, £12.50 for 4 to 11 years and £4.30 for adults; at peak times (weekends and Dorset school holidays) it is £4.50, £8.75, £11.50, £13 and £4.50. Every ticket must be booked online in advance — there are no walk-ins — and every visiting adult needs a ticket. [Oasis Fun Bournemouth](/soft-play/bournemouth/oasis-fun-bournemouth) charges £5 for ages 1 to 2, £8 for ages 3 to 5 and £9.50 for ages 6 to 11, with under 1s free and adult spectators at £1.50, for two-hour soft play tickets; bowling is £8 a game for 16 and under and £9 for 17 and over. [The Ark](/soft-play/bournemouth/the-ark) in Poole charges £6.50 to £7.50 for ages 1 to 3 and £7.50 to £8.50 for ages 3 to 11, with babies aged 0 to 1 at £1.50, non-crawling babies free and spectators at £2.50. [Jungle City Soft Play](/soft-play/bournemouth/jungle-city-soft-play) in Poole charges £2.50 for 4 to 12 months, £5.50 for 1 to 2 years, £7 for 3 to 5 years and £8.50 for 6 to 12 years, with 0 to 3 month olds free, two adults free per child and extra adults at £2. At Kings Park, the [BCP Leisure, Kings Park Leisure and Learning Centre](/soft-play/bournemouth/bcp-leisure-kings-park-leisure-and-learning-centre-bournemouth) Action Zone charges £3.50 for 0 to 5 years and £6 for juniors aged 6 to 15 off-peak on weekdays, with adults £1, and £4 for 0 to 5 years at weekends.",
        "Outside Bournemouth, [Little Bugs Soft Play](/soft-play/bournemouth/little-bugs-soft-play) in Ferndown charges £4.95 for 5 months to 5 years, with 0 to 4 month olds and adults free, walk-ins only and card only. [The Hideout Soft Play](/soft-play/bournemouth/the-hideout-soft-play) in Canford Heath, Poole, is listed at £2.50 for 0 to 6 months and £4.95 for 6 months to 5 years, with adults free, for book-ahead sessions of 1 hour 45 minutes. [The Barnyard](/soft-play/bournemouth/the-barnyard) in Ringwood charges £4.50 for its Baby & Sensory zone for 4 to 18 months and £7.50 for soft play for 18 months and over, in 90-minute sessions booked online. [Ringwood Health and Leisure](/soft-play/bournemouth/ringwood-health-and-leisure) charges £7.50 for children aged 2 and over, £5.40 for 1 to 2 year olds and £1.90 for under 1s, free with a paying sibling, for 75-minute PlayZone sessions. [Discovery Village](/soft-play/bournemouth/discovery-village) in Christchurch charges £7.95 for a crawling child and £9.95 for a walking child off-peak, or £9.95 and £12.85 at weekends and in school holidays, with adults at £2.75 each for the first two and £4.55 for additional adults, and babies in arms free. [Crazy Monsters Soft Play](/soft-play/bournemouth/crazy-monsters-soft-play) in Blandford Forum charges, in term time, £4 for 6 to 12 months, £7 for 13 to 23 months, £9 for 2 to 3 years and £10.50 for 4 years and over, with under 6 months free and adults £2; in school holidays it is £4.50, £7.50, £9.50 and £11.",
        "We could not find published entry prices for [Neptunes Family Entertainment Centre](/soft-play/bournemouth/neptunes-family-entertainment-centre) in Poole, [Party & Play](/soft-play/bournemouth/party-play-bournemouth) in New Milton, [Soft Play Room](/soft-play/bournemouth/soft-play-room), [BH2 Leisure](/soft-play/bournemouth/bh2-leisure-bournemouth) or [The Junction Sports & Leisure Centre](/soft-play/bournemouth/the-junction-sports-leisure-centre-bournemouth), so check with them directly before travelling. [Snowtrax Alpine Activity Centre & Snowsports Shop](/soft-play/bournemouth/snowtrax-alpine-activity-centre-and-snowsports-shop) is not soft play: its Ringos tubing sessions are for ages 5 and over, over 1m tall, at £12 to £13 for 30 minutes, and its Alpine Adventure Park is £6 per child.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "Bournemouth is strongest for under-5s: five of its ten venues are play cafes built for babies and toddlers. [Mini Monsters Play Cafe](/soft-play/bournemouth/mini-monsters-childrens-play-cafe-0-5-years) is for ages 0 to 5, with soft play and role play, 1.5-hour sessions and walk-ins if there is space. [Little Pickles Play Room](/soft-play/bournemouth/little-pickles-play-room) is for under 5s, walk-in with no set session times, and is open weekdays only — weekends are for parties. [Wild Ones Play Cafe](/soft-play/bournemouth/wild-ones-play-cafe-bournemouth) is for ages 0 to 4, in 1.5-hour sessions, with a Sunday Dads Club from 10am to 11.30am. [Itsy Bitsyccino](/soft-play/bournemouth/itsy-bitsyccino) is for ages 0 to 6, with imagination-led role play and no set sessions — just walk in. [Kids Play Cafe - Charminster](/soft-play/bournemouth/kids-play-cafe-charminster) is a role play cafe for ages 0 to 6, open weekdays 9am to 3pm and Saturdays 9.45am to 2.45pm.",
        "[Lollipops Café](/soft-play/bournemouth/lollipops-caf) suits babies and toddlers too: its frame is for ages 0 to 7, it runs a Little Tots session for under 2s on Tuesdays from 9am to 10am at £4.50 per child, and under 6 month olds go in for £1. The big centres have dedicated areas for the youngest children: [The Ark](/soft-play/bournemouth/the-ark) in Poole has a new under-3s area where no older children are allowed, [Jungle City Soft Play](/soft-play/bournemouth/jungle-city-soft-play) in Poole has a dedicated baby area, [Little Bugs Soft Play](/soft-play/bournemouth/little-bugs-soft-play) in Ferndown has an under-2s area and is only for ages 0 to 5, and [The Barnyard](/soft-play/bournemouth/the-barnyard) in Ringwood has a Baby & Sensory zone for 4 to 18 months, limited to eight children a session. [Discovery Village](/soft-play/bournemouth/discovery-village) in Christchurch is a role play village for ages 1 to 8, with nine themed areas and performer-led sessions, and has a space for non-mobile babies.",
        "The live city page lists no venue on this page as having a dedicated toddler area, so the details above come from the venues' own sites — ask each venue what is running on the day you visit. For the gentlest and cheapest outings, the BH Live under-5s soft play areas at Corfe Mullen (£1.50), Pelhams (£2.50) and Littledown (£3) are the cheapest in the area, and the [BCP Leisure, Kings Park Leisure and Learning Centre](/soft-play/bournemouth/bcp-leisure-kings-park-leisure-and-learning-centre-bournemouth) Action Zone is £3.50 for 0 to 5 years on weekdays. Term-time weekday mornings are generally the quietest time at all of these venues.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "Most Bournemouth play cafes run parties, and most charge a flat fee for exclusive hire rather than per child. [Oasis Fun Bournemouth](/soft-play/bournemouth/oasis-fun-bournemouth) charges £170 for a standard soft play party for a minimum of 10 children without food (£17 per extra child), £220 with food (£22 per extra child), and £370 for a private party for up to 40 children on Saturday evenings or Sunday afternoons; a bowling or mini golf party is £140. [Mini Monsters Play Cafe](/soft-play/bournemouth/mini-monsters-childrens-play-cafe-0-5-years) charges £175 for its Bronze package (two hours' exclusive hire for up to 16 children, bring your own food) and £200 for Silver with a cold food buffet. [Little Pickles Play Room](/soft-play/bournemouth/little-pickles-play-room) charges £170, £200 or £250 for two hours' exclusive hire for up to 16 children, depending on whether food is included. [Wild Ones Play Cafe](/soft-play/bournemouth/wild-ones-play-cafe-bournemouth) charges £165, £200 or £285 for private hire for up to 10 children. [Lollipops Café](/soft-play/bournemouth/lollipops-caf) charges £285 for two hours' exclusive hire for up to 25 children, with £7 per extra child. [Itsy Bitsyccino](/soft-play/bournemouth/itsy-bitsyccino) charges £290 for its Snack & Vibes party for up to 18 children, with two hours' exclusive hire and a graze board.",
        "Outside Bournemouth, [The Ark](/soft-play/bournemouth/the-ark) in Poole charges £395 to £425 for two hours' exclusive soft play for up to 20 children, from 5.45pm to 7.45pm daily. [Jungle City Soft Play](/soft-play/bournemouth/jungle-city-soft-play) in Poole charges £225 for a party for up to 25 children, with 1.5 hours in the soft play and 30 minutes in its party room. [The Barnyard](/soft-play/bournemouth/the-barnyard) in Ringwood charges £250 for its Standard weekend party and £375 for Plus, both for two hours' exclusive hire for up to 25 children. [Ringwood Health and Leisure](/soft-play/bournemouth/ringwood-health-and-leisure) charges from £288.43 for a PlayZone party with a picnic lunch for up to 25 guests. [Crazy Monsters Soft Play](/soft-play/bournemouth/crazy-monsters-soft-play) in Blandford Forum charges from £13.95 per child for a minimum of 10 children. [Little Bugs Soft Play](/soft-play/bournemouth/little-bugs-soft-play) in Ferndown offers exclusive hire for two hours on Saturday afternoons and Sundays, and [The Hideout Soft Play](/soft-play/bournemouth/the-hideout-soft-play) in Canford Heath offers private hire — neither publishes a party price, so ask for a quote. [Kids Play Cafe - Charminster](/soft-play/bournemouth/kids-play-cafe-charminster) offers four party packages but publishes no prices. [Snowtrax Alpine Activity Centre & Snowsports Shop](/soft-play/bournemouth/snowtrax-alpine-activity-centre-and-snowsports-shop) in Christchurch runs Ringo birthday parties for ages 5 to 11, for groups of 8 to 18. Party prices and availability are set by each venue, so confirm with the venue before booking.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "None of the 22 venues on this page is currently marked as SEN-friendly in our listings, and none of the Bournemouth-proper venues publishes a regular SEN session — but several venues nearby do, and they are worth knowing about. [Lemur Landings](/soft-play/bournemouth/lemur-landings) in Poole runs BCP Short Breaks sessions for disabled children and their siblings during the school holidays, on Tuesdays from 6.30pm to 8.30pm, for ages 5 to 19, at £10 for one adult and one child with £2.50 per additional person — pre-registration is essential. [Jungle City Soft Play](/soft-play/bournemouth/jungle-city-soft-play) in Poole runs weekly SEN sessions on Wednesdays, for under 5s from 9.30am to 11.30am and over 5s from 3.30pm to 5.30pm. [Ringwood Health and Leisure](/soft-play/bournemouth/ringwood-health-and-leisure) runs SEN soft play sessions on Thursdays from 12.50pm to 2.05pm, with capacity reduced to 30 and reduced lighting where possible, at £2.50 for 6 months to 2 years and £4 for ages 3 and over.",
        "For a calmer visit without a dedicated session, [The Barnyard](/soft-play/bournemouth/the-barnyard) in Ringwood has a Baby & Sensory zone limited to eight children, and [Lollipops Café](/soft-play/bournemouth/lollipops-caf) runs a quiet Little Tots session for under 2s on Tuesday mornings. [Crazy Monsters Soft Play](/soft-play/bournemouth/crazy-monsters-soft-play) in Blandford Forum gives 50% off admission to fostered and disabled children with a Max Card. Session times for SEN sessions change, so ask each venue what is running and when — and in general, term-time weekday mornings are the quietest time to visit any of these venues.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Bournemouth itself has no trampoline park, and neither does Poole. The nearest is Flip Out Southampton, about 28 miles away, where a one-hour jump starts from £5 on weekdays and a two-hour jump from £7.50. Soft play in Bournemouth tops out early: the play cafes are for ages 0 to 7 at most, [Lemur Landings](/soft-play/bournemouth/lemur-landings) and [Oasis Fun Bournemouth](/soft-play/bournemouth/oasis-fun-bournemouth) are for ages up to 11, and [Jungle City Soft Play](/soft-play/bournemouth/jungle-city-soft-play) in Poole, [Ringwood Health and Leisure](/soft-play/bournemouth/ringwood-health-and-leisure) and the [BCP Leisure, Kings Park Leisure and Learning Centre](/soft-play/bournemouth/bcp-leisure-kings-park-leisure-and-learning-centre-bournemouth) Action Zone go up to age 12.",
        "Older children are better served by the activities around the soft play. [Oasis Fun Bournemouth](/soft-play/bournemouth/oasis-fun-bournemouth) has six bowling lanes at £8 a game for 16 and under and £9 for 17 and over, plus mini golf, pool tables and an arcade, and its main area stays open until 10pm on Fridays and Saturdays. [The Ark](/soft-play/bournemouth/the-ark) in Poole has an ice rink and a pottery painting studio alongside its soft play. [Snowtrax Alpine Activity Centre & Snowsports Shop](/soft-play/bournemouth/snowtrax-alpine-activity-centre-and-snowsports-shop) in Christchurch has a dry ski slope with taster lessons from age 2, and Ringos tubing for ages 5 and over at £12 to £13 for 30 minutes. At Tower Park in Poole, [Tower Park](/soft-play/bournemouth/tower-park) has a cinema, bowling and Splashdown Waterpark next to [Lemur Landings](/soft-play/bournemouth/lemur-landings).",
        "For our editorial picks, read [Best Soft Play in Bournemouth (2026 Parent Guide)](/blog/best-soft-play-in-bournemouth); this page is the complete, current list. For soft play further afield, see [soft play in Southampton](/soft-play/southampton) and [soft play in Portsmouth](/soft-play/portsmouth).",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Bournemouth?',
        answer:
          "The cheapest soft play in the area is the BH Live under-5s soft play at Corfe Mullen leisure centre at £1.50 per child, then Pelhams at £2.50 and Littledown at £3 — though none of the three is in our directory yet. In Bournemouth itself, the Action Zone at Kings Park Leisure and Learning Centre is £3.50 for 0 to 5 years on weekdays. Of the dedicated soft play venues, Little Bugs Soft Play in Ferndown charges £4.95 for 5 months to 5 years with adults free, Lollipops Café charges £5.50 for 12 months to 7 years with adults free, and Mini Monsters Play Cafe charges £5 per child with one free adult. The big centres are dearer: Lemur Landings in Poole starts at £8.50 for 12 to 23 months and £12.50 for 4 to 11 years off-peak, and Oasis Fun charges up to £9.50 for ages 6 to 11.",
      },
      {
        question: 'Which soft play in Bournemouth is best for toddlers?',
        answer:
          "Mini Monsters Play Cafe is the best-rated for little ones, at 5.0 from 32 reviews, for ages 0 to 5 with soft play and role play. Little Pickles Play Room is for under 5s with walk-in sessions and no set times, Wild Ones Play Cafe is for ages 0 to 4 with 1.5-hour sessions, and Itsy Bitsyccino is for ages 0 to 6 with role play and no set sessions. Lollipops Café has a frame for ages 0 to 7 and a Little Tots session for under 2s on Tuesday mornings. Outside Bournemouth, Little Bugs Soft Play in Ferndown is only for ages 0 to 5 with an under-2s area, and Discovery Village in Christchurch is a role play village for ages 1 to 8.",
      },
      {
        question: 'Can I book a birthday party at soft play in Bournemouth?',
        answer:
          "Yes. Oasis Fun charges £170 for a standard soft play party for a minimum of 10 children without food, or £220 with food, and £370 for a private party for up to 40 children. Mini Monsters charges £175 for Bronze and £200 for Silver, both for two hours' exclusive hire. Little Pickles charges £170, £200 or £250 for two hours' exclusive hire for up to 16 children. Wild Ones charges £165, £200 or £285 for up to 10 children. Lollipops Café charges £285 for two hours' exclusive hire for up to 25 children. Outside Bournemouth, The Ark in Poole charges £395 to £425 for two hours' exclusive soft play for up to 20 children, and The Barnyard in Ringwood charges £250 or £375 for two hours for up to 25 children.",
      },
      {
        question: 'Is there SEN-friendly soft play in Bournemouth?',
        answer:
          "None of the venues on this page is currently marked as SEN-friendly in our listings, and none of the Bournemouth-proper venues publishes a regular SEN session. The nearest dedicated sessions are in Poole and Ringwood: Lemur Landings runs BCP Short Breaks sessions in the school holidays on Tuesdays from 6.30pm to 8.30pm for ages 5 to 19 at £10 for one adult and one child, Jungle City runs weekly SEN sessions on Wednesdays, and Ringwood Health and Leisure runs SEN soft play sessions on Thursdays from 12.50pm to 2.05pm with reduced capacity and lighting. For a calmer visit, The Barnyard in Ringwood has a Baby & Sensory zone limited to eight children, and term-time weekday mornings are generally the quietest time to visit.",
      },
      {
        question: 'Is there a trampoline park in Bournemouth?',
        answer:
          "No, there is no trampoline park in Bournemouth or Poole. The nearest is Flip Out Southampton, about 28 miles away, where a one-hour jump starts from £5 on weekdays and a two-hour jump from £7.50. For older children in Bournemouth itself, Oasis Fun has bowling at £8 a game for 16 and under and £9 for 17 and over, plus mini golf and an arcade, The Ark in Poole has an ice rink and a pottery studio, and Snowtrax in Christchurch has Ringos tubing for ages 5 and over at £12 to £13 for 30 minutes.",
      },
      {
        question: 'Which soft play in Bournemouth is open latest?',
        answer:
          "Most Bournemouth soft play closes between 5pm and 6pm. The latest soft play session is at Ringwood Health and Leisure, where the last PlayZone slot runs 6.10pm to 7.25pm on weekdays. Lemur Landings in Poole closes at 6pm, Oasis Fun's soft play ends at 6pm (though its bowling and main area stay open until 10pm on Fridays and Saturdays), and The Ark in Poole is open daily 10am to 5pm. Crazy Monsters in Blandford Forum stays open until 5.30pm at weekends.",
      },
      {
        question: 'Is there soft play in Bournemouth town centre?',
        answer:
          "Yes. Oasis Fun on Glen Fern Road is the main town-centre option, with soft play for ages up to 11, bowling and mini golf. BH2 Leisure on Exeter Crescent is also in the town centre, rated 4.4 from 3,619 reviews, though we could not confirm its drop-in soft play prices or hours. The town centre also has a new soft play venue not yet in our directory: Roobidoos, a soft play and role play village at the Piccadilly Hotel on Bath Road, with a toddler area for ages 0 to 24 months and parties from £250. Most of Bournemouth's play cafes — Mini Monsters, Little Pickles, Itsy Bitsyccino, Wild Ones and Lollipops — are a short drive out of the centre in Winton, Moordown, Kinson and Westbourne.",
      },
    ],
  },

  plymouth: {
    // Plymouth guide, checked 3 December 2026 against each venue's own website or Google listing.
    // Live page lists exactly 3 venues, matching the 3 rows in data/generated/venues.json, and
    // all three are in Plymouth itself — there is no "Soft play near Plymouth" section on the
    // live page. No venue is wrongly filed from another town. towns.json says venueCount 3,
    // avgRating 4.8, which matches the live page (Hub 4.8 from 21, PSPC 4.7 from 74).
    // Prices verified from the venues' own sites for all three: Plymouth Soft Play Café
    // (pmch.org.uk), The Hub at Foulston Park (foulstonpark.co.uk) and Wild Things Play Project
    // (wildthingsplay.co.uk). No Plymouth blog post exists: /blog/best-soft-play-in-plymouth
    // redirects to the city page, so none is linked. nearbyHubs verified in
    // data/generated/towns.json (exeter and st-austell both exist as hubs; torquay, ivybridge,
    // saltash, tavistock and paignton do not).
    // Biggest gap: Jump Plymouth (Christian Mill Business Park, PL6 5DS), which calls itself
    // the largest dedicated indoor soft play centre in the South West, is NOT in the directory,
    // and neither is Teddy's Village (52 Ebrington Street, ages 0–6, rated 4.7 from 29 reviews)
    // or Mini City on Royal Parade. All three are named unlinked below.
    // Price/hour conflicts are flagged [VERIFY] in the report, not in the text below.
    verifiedOn: '3 December 2026',
    contentUpdated: '2026-12-03',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'exeter', label: 'Exeter' }, { slug: 'st-austell', label: 'St Austell' }],
    sections: [
      { heading: 'Soft play in Plymouth: where it is', paragraphs: [
        "Plymouth has just three soft play venues in our directory, but all three are in the city itself, and two of them are in the city centre. [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) is inside Plymouth Methodist Central Hall on Eastlake Street, a family-friendly café with a soft play frame and play areas for children aged 0 to 8, and is rated 4.7 from 74 reviews. [Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) is on the upper level of Drake Circus shopping centre, next to the car park entrance, and is a wooden, sensory-led play space for ages 0 to 7 rather than a classic plastic frame. [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) is in Devonport, on Madden Road, with a three-storey junior play frame, a toddler area, a sensory zone and a mini penalty shootout area, and is rated 4.8 from 21 reviews.",
        "The list understates what Plymouth actually has. The biggest omission is Jump Plymouth at Christian Mill Business Park in Crownhill (PL6 5DS), which describes itself as the largest dedicated indoor soft play centre in the South West, with a huge play frame, inflatables, an indoor football pitch, a separate toddler area and a sensory room, for ages 0 to 12, and is rated 4.2 from 1,117 reviews — but it is not in our directory. Teddy's Village on Ebrington Street is a Montessori-inspired imaginative play café for babies and children aged 0 to 6, with role-play shops, a soft baby area and a garden mud kitchen, rated 4.7 from 29 reviews, and is also missing, as is Mini City, a small play café on Royal Parade. Until those are added, the Plymouth page is a partial picture of the city.",
        "In practice, the choice is between the two city-centre venues and the Hub in Devonport. The Soft Play Café and Wild Things are both a short walk from each other in the centre, so they suit a shopping trip, while the Hub suits a longer visit, with its gym, esports arena and community café alongside the soft play. All three need booking or are much safer booked: the Soft Play Café says to book as numbers are limited, the Hub says booking in advance is essential, and Wild Things says to expect it to be busy on wet days.",
      ] },
      { heading: 'Prices: what soft play costs in Plymouth', paragraphs: [
        "All three Plymouth venues publish their entry prices on their own websites, so the comparison below is from those pages, checked 3 December 2026.",
        "The cheapest is [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe): under 6 months go free, 6 to 12 months pay £1.50, 12 to 23 months pay £3.70, 2 to 8 year olds pay £4.70 and adults pay £1.50, for 90-minute sessions. It is open Tuesday, Wednesday and Friday 9.30am to 1pm and Saturday 9.30am to 3pm, and is closed on Mondays, Thursdays and Sundays.",
        "At [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park), midweek prices are £5.50 for 1 to 10 year olds and £1.50 for 0 to 12 months, with the first adult free and each additional adult £1.50. At weekends it is £7.50 for 1 to 10 year olds and £2 for 0 to 12 months, with the first adult free and additional adults £2. Soft play runs in two-hour sessions — 9 to 11am, 11.30am to 1.30pm and 2 to 4pm, every day — and you need a free membership account to book. A monthly soft play membership for one adult and one child is £16.50, and an annual pass is £165.",
        "At [Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth), stay-and-play prices are 0 to 2 months free, 3 to 6 months £3, 7 to 18 months £5.95, 18 months to 2 years £7.50, 3 and 4 year olds £9.50, 5 year olds and over £9.95 and adults £2.50, with a £1 transaction fee, for two-hour sessions. Monthly passes are £19.95 for babies (3 to 18 months), £24.95 for toddlers (18 months to 2 years) and £29.95 for 2 years and over, each including one adult. Its after-school Pizza & Play deal, on weekdays in term time from 4 to 6pm, is child admission plus a 9-inch pizza for £7.95 per child.",
        "For a family with a 3 year old and a baby, the Soft Play Café is the cheapest by a clear margin, at £4.70 for the child plus £1.50 for the adult. The Hub is the best value at weekends for a family that visits often, thanks to its £16.50 monthly membership, and Wild Things is the dearest per visit for children aged 3 and over — though its prices are labelled summer 2026 on its own site, so check before you go.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "All three Plymouth venues are built around younger children, which is unusual for a city page — none of them takes children over 11, and two of them top out at 7 or 8.",
        "[Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) is the most baby-focused of the three: it is designed for ages 0 to 7, with climbing frames, sand play, sensory spaces, a crafty corner and a dedicated under-3s area, all built from wood with no plastic and no screens. Babies aged 0 to 2 months go free and 3 to 6 month olds pay £3. It is open seven days a week, 10am to 6pm Monday to Saturday and 10.30am to 4.30pm on Sundays, with no booking required, though phone bookings are taken.",
        "[The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) has a dedicated toddler area alongside its three-storey junior frame, and its own site says it has a new sensory zone designed for 0 to 3 year olds, with interactive elements, soothing lights and tactile textures. Its soft play is for ages 0 to 11, and babies under one pay £1.50 midweek or £2 at weekends.",
        "[Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) is for children aged 0 to 8, with toys and ride-ons for toddlers alongside its soft play frame, and a café serving barista coffee, sandwiches and home-made traybakes. Sessions are 90 minutes and numbers are limited, so book ahead. On Mondays and Thursdays in term time, when the soft play café itself is closed, the hall hosts Totstop, a stay-and-play group from 9.30 to 10.45am. For the very youngest, Teddy's Village on Ebrington Street — not yet in our directory — is aimed at ages 0 to 6 and has a padded baby area.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "Two of the three listed venues run birthday parties, and the cheapest per-child option is at Wild Things. [Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) offers Stay and Play parties from £11.95 per head for ages 3 and under and £13.95 per head for ages 4 and over, with two hours of play and reserved seating, and Workshop parties at £17.95 per head for ages 4 and over, with an hour of exclusive use of the workshop room plus an hour of play. Parties are for 1st birthdays, toddler parties and pre-school birthdays, and the venue says it can tailor parties for children who prefer something quieter.",
        "[The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) has three soft play party packages, all for ages 2 to 9 and including party food and squash: a non-exclusive party at £145 for up to 10 children (£12 per additional child, maximum 20), with an hour and a half of soft play during a public session followed by 30 minutes in a private party food room; an exclusive party at £325 for up to 10 children (£7.50 per additional child, maximum 30), with two hours of exclusive soft play; and an exclusive off-peak party at £195 for up to 10 children, on Monday to Friday from 4.30 to 5.45pm. It also runs sports parties from £145 and gaming parties from £175. Parties must be booked and paid in full at least 14 days in advance, and no outside food is allowed, though a birthday cake is welcome in the party room.",
        "The hall at [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) can be booked for parties, according to the Methodist Central Hall site, but no party price or package is published — ask the venue directly. Outside our directory, Teddy's Village on Ebrington Street offers two hours of exclusive use for parties for ages 0 to 6, from £150, and Jump Plymouth in Crownhill has five themed party rooms, with prices shown at booking.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "None of the three venues listed for Plymouth is currently marked as SEN-friendly on this site, and none publishes a regular SEN session time on its own website — but there is SEN provision in the city if you know where to look.",
        "[The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) is the strongest lead: its activities timetable lists a Soft Play SEND session at £5.50, described as a calm environment with reduced numbers, sensory-friendly play and low sound and lighting, and the Hub also runs SEND esports sessions and Argyle 4 Autism football. Its new sensory zone for 0 to 3 year olds is also relevant for children who find busy frames overwhelming. We could not confirm the current SEND soft play session time from the Hub's own site, so ring 01752 427144 before setting off.",
        "[Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) says its play is designed for children of all abilities, with sensory spaces and a crafty corner alongside its climbing frames, and that it can tailor parties for children who prefer something quieter — but it does not advertise a dedicated SEN session. [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) does not advertise SEN provision either, but its small size, limited numbers and 90-minute sessions make a term-time weekday morning its calmest time.",
        "The clearest dedicated SEN session in Plymouth is outside our directory: Clip 'n Climb Plymouth runs SEN sessions at £10, alongside its Mini Mountaineers sessions for ages 2 to 7. Term-time weekday mornings are generally the quietest time at all of these venues.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Soft play in Plymouth tops out early: [Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) is for ages 0 to 7, [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) is for ages 0 to 8 and [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) is for ages 0 to 11. Children over 11 need something else, and Plymouth has two good options, neither of which is in our directory yet.",
        "Adrenalin Adventure Park, in the Ship building at Derriford, is Plymouth's trampoline park, with more than 25,000 square feet of trampolines, inflatables and a VR arena for ages 7 and over. General Bounce sessions are for ages 5 and over, Family Bounce sessions are for ages 3 to 12 with parents, and Mini Adrenalin sessions run daily for under-5s with a participating adult. Grip socks cost £3 a pair and must be Adrenalin's own, a waiver must be signed before arrival, and booking online is strongly recommended. Prices are shown only in its booking system, so check there before you go. It also runs Friday and Saturday evening discos and trampoline parties.",
        "Next door, Clip 'n Climb Plymouth at 17 Brest Way is the UK's largest indoor climbing centre, with standard sessions at £15.50 peak or £11.99 off-peak for adults and children, a family ticket for three at £41.85, and Mini Mountaineers sessions for ages 2 to 4 at £10.50 including a snack pot — soft play for under-4s is included free with those sessions. Its SEN sessions cost £10. Jump Plymouth in Crownhill, also not yet in our directory, suits older children too, with a football pitch, inflatables, laser action and a sensory room for ages 0 to 12. For soft play further afield, see [soft play in Exeter](/soft-play/exeter).",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Plymouth?',
        answer:
          "The cheapest child ticket we verified is at [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe): £4.70 for 2 to 8 year olds, £3.70 for 12 to 23 month olds and £1.50 for 6 to 12 month olds, with under 6 months free and adults £1.50. [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) is £5.50 midweek and £7.50 at weekends for 1 to 10 year olds, with the first adult free. [Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) is dearest for children aged 3 and over, at £9.50 for 3 and 4 year olds and £9.95 for ages 5 and over, though babies under 3 months go free. Prices as published on the venues' own websites on 3 December 2026.",
      },
      {
        question: 'Which soft play in Plymouth is best for toddlers?',
        answer:
          "[Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) is the most toddler-focused: it is designed for ages 0 to 7, with an under-3s area, sensory spaces, sand play and a crafty corner, and babies under 3 months go free. [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) has a dedicated toddler area and a sensory zone for 0 to 3 year olds, and [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) has toys and ride-ons for toddlers alongside its frame, for ages 0 to 8. For the very youngest, Teddy's Village on Ebrington Street is aimed at ages 0 to 6 with a padded baby area, but it is not yet in our directory.",
      },
      {
        question: 'Can I book a birthday party at soft play in Plymouth?',
        answer:
          "Yes. [Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) is cheapest per child, from £11.95 per head for ages 3 and under and £13.95 for ages 4 and over, with Workshop parties at £17.95. [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) charges £145 for up to 10 children for a non-exclusive soft play party, £325 for exclusive hire and £195 for exclusive off-peak hire, all including party food. The hall at [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) can be booked for parties, but no price is published. Outside our directory, Teddy's Village offers two hours of exclusive use from £150.",
      },
      {
        question: 'Is there SEN-friendly soft play in Plymouth?',
        answer:
          "None of the three Plymouth venues is currently marked as SEN-friendly, and none publishes a regular SEN session time. [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) lists a Soft Play SEND session at £5.50 in its activities timetable, with reduced numbers and low sound and lighting, but we could not confirm the current time, so ring 01752 427144 first. [Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) says its play is designed for children of all abilities and can tailor parties for quieter children. Clip 'n Climb Plymouth runs SEN sessions at £10, but it is not yet in our directory.",
      },
      {
        question: 'Is there a trampoline park in Plymouth?',
        answer:
          "Yes — Adrenalin Adventure Park in the Ship building at Derriford is Plymouth's trampoline park, with trampolines, inflatables and a VR arena for ages 7 and over. General Bounce sessions are for ages 5 and over, Family Bounce for ages 3 to 12, and Mini Adrenalin sessions run daily for under-5s with a participating adult. Grip socks cost £3 and must be Adrenalin's own, and booking online is strongly recommended. It is not yet in our directory, so we cannot link to it here, and prices are shown only in its booking system.",
      },
      {
        question: 'What soft play in Plymouth is open latest?',
        answer:
          "[Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) stays open latest, until 6pm Monday to Saturday and 4.30pm on Sundays, with two-hour sessions and last admission 30 minutes before closing. [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) runs soft play sessions until 4pm every day, although the Hub building itself is open until 9pm on weekdays for the gym and other activities. [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) closes earliest — 1pm on Tuesdays, Wednesdays and Fridays and 3pm on Saturdays — and is closed on Mondays, Thursdays and Sundays.",
      },
      {
        question: 'Is there soft play in Plymouth city centre?',
        answer:
          "Yes — two of the three venues are in the city centre. [Plymouth Soft Play Café](/soft-play/plymouth/plymouth-soft-play-cafe) is on Eastlake Street inside Plymouth Methodist Central Hall, open Tuesday, Wednesday, Friday and Saturday mornings, and [Wild Things Play Project Drake Circus](/soft-play/plymouth/wild-things-play-project-plymouth) is on the upper level of Drake Circus shopping centre, open seven days a week. [The Hub at Foulston Park](/soft-play/plymouth/the-hub-at-foulston-park) is outside the centre, in Devonport on Madden Road.",
      },
    ],
  },
  nuneaton: {
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'coventry', label: 'Coventry' },
      { slug: 'tamworth', label: 'Tamworth' },
      { slug: 'leicester', label: 'Leicester' },
    ],
    sections: [
      {
        heading: 'Soft play in Nuneaton: where it is',
        paragraphs: [
          "Nuneaton has three soft play centres, all within a short drive of the town centre. [Bermuda Adventure Soft Play World](/soft-play/nuneaton/bermuda-adventure-soft-play-world-leicester) is the biggest, on Bermuda Leisure Park off the A444 to the south of town, with a three-level frame, a toddler area and an outdoor climbing galleon. [Cheeky Monkeys Playcentre](/soft-play/nuneaton/cheeky-monkeys-playcentre-leicester) is in Whitestone, on the south-east edge of town, and [Krazy Krocs Play Centre](/soft-play/nuneaton/krazy-krocs-play-centre-leicester) is on St Mary's Road near the town centre.",
          "All three publish their prices, and all three run bookable sessions. Bermuda and Cheeky Monkeys ask you to pre-book, and Krazy Krocs runs mostly as a private party venue at weekends, so check its Facebook page before you travel. If you are willing to drive a little further, Hinckley and Atherstone each have soft play too, and [Coventry](/soft-play/coventry) has the widest choice nearby.",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Nuneaton',
        paragraphs: [
          "The cheapest standard entry is [Cheeky Monkeys Playcentre](/soft-play/nuneaton/cheeky-monkeys-playcentre-leicester): £3.95 for babies aged 6 to 12 months, £7.95 for ages 1 to 3, £8.95 for ages 4 and over, and £1.99 per adult. [Bermuda Adventure Soft Play World](/soft-play/nuneaton/bermuda-adventure-soft-play-world-leicester) charges £6.95 for ages 1 to 3 and £9.45 for ages 4 and over, with under-1s free, one adult free per child and extra adults at £1.85. [Krazy Krocs Play Centre](/soft-play/nuneaton/krazy-krocs-play-centre-leicester) charges £4.95 for ages 1 to 2, £6.95 for ages 3 and over and £7.95 for ages 7 to 12, with adults at £1.00.",
          "Bermuda also runs toddler sessions at £4.95, which is the cheapest way into the biggest centre with a younger child. Bermuda runs 1.5-hour sessions and Cheeky Monkeys runs 2.5-hour sessions, and both ask you to pre-book. Socks are required at Bermuda, so bring your own or buy a pair on the day.",
          "There is more soft play just outside Nuneaton. Funtastic in Nuneaton town centre is a large centre with more than 580 Google reviews, but it does not publish its entry prices. Bubbles Active Play in Hinckley charges £6.50 for ages 1 to 4 and £7.50 for ages 5 and over, with adults free. Berzerk Active Play in Atherstone charges £4.95 in term time and £8.95 at weekends and in school holidays, and also has go-karts. Dobbies in Atherstone has a soft play area too, but does not publish its prices.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Bermuda has a dedicated toddler area and runs toddler sessions at £4.95 on weekday mornings in term time, which suits under-4s who would be overwhelmed by the main frame. Cheeky Monkeys has a role-play street, Imagination Avenue, that works well for toddlers, and charges £3.95 for babies aged 6 to 12 months. Krazy Krocs takes children from age 1, with a separate price band for ages 1 to 2.",
          "Under-1s go free at Bermuda. At Cheeky Monkeys, babies under 6 months are not listed in the published prices, so check with the centre before you go. All three centres run in bookable sessions, so a weekday morning is the quietest time for a baby or toddler.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Bermuda runs parties from £13.75 per child, with a choice of party packages — book ahead, as sessions are timed. Cheeky Monkeys runs parties from £12.50 per child, with exclusive hire from £14.50 per child midweek and £18.50 per child at weekends, plus extras such as a disco room, a dedicated party host and a candy cart.",
          "Krazy Krocs is the party-led option: it runs exclusive parties from £400 at weekends, with the whole venue to yourselves. That makes it a good choice for a larger group, but it means the centre is not open for ordinary play on Saturday and Sunday — check its Facebook page before travelling at the weekend.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "None of the three Nuneaton centres advertises a regular SEN or quiet session. The calmest time to visit is a weekday morning in term time, when Bermuda runs its toddler sessions and the centres are at their quietest.",
          "If your child needs a quieter session, call the centre before you go and ask — smaller centres will often tell you which sessions are least busy. We will add SEN sessions here as soon as any Nuneaton venue advertises one.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "Nuneaton has no trampoline park of its own. The nearest is Jump Xtreme in Tamworth, which has more than 115 interconnected trampolines. In Nuneaton itself, the older-children options are the big frames: Bermuda takes children up to age 12, Cheeky Monkeys has a large frame and a disco room, and Krazy Krocs charges a separate band for ages 7 to 12.",
          "For older children who want more than soft play, Berzerk Active Play in Atherstone adds go-karts alongside its soft play, and [Tamworth](/soft-play/tamworth) has the wider choice of activities nearby.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Nuneaton?',
        answer:
          "Cheeky Monkeys Playcentre is the cheapest for a standard visit: £3.95 for babies aged 6 to 12 months, £7.95 for ages 1 to 3 and £8.95 for ages 4 and over, with adults at £1.99. Bermuda's toddler sessions at £4.95 are the cheapest way into the biggest centre with a younger child. Krazy Krocs charges £4.95 for ages 1 to 2.",
      },
      {
        question: 'Is there soft play for toddlers in Nuneaton?',
        answer:
          "Yes. [Bermuda Adventure Soft Play World](/soft-play/nuneaton/bermuda-adventure-soft-play-world-leicester) has a dedicated toddler area and runs toddler sessions at £4.95 on weekday mornings in term time. [Cheeky Monkeys Playcentre](/soft-play/nuneaton/cheeky-monkeys-playcentre-leicester) has a role-play street that suits toddlers, and charges £3.95 for babies aged 6 to 12 months.",
      },
      {
        question: 'Where can I book a soft play birthday party in Nuneaton?',
        answer:
          "Bermuda runs parties from £13.75 per child. [Cheeky Monkeys Playcentre](/soft-play/nuneaton/cheeky-monkeys-playcentre-leicester) runs parties from £12.50 per child, with exclusive hire from £14.50 midweek and £18.50 at weekends. [Krazy Krocs Play Centre](/soft-play/nuneaton/krazy-krocs-play-centre-leicester) runs exclusive weekend parties from £400.",
      },
      {
        question: 'Is there SEN-friendly soft play in Nuneaton?',
        answer:
          "None of the three centres advertises a regular SEN or quiet session. The calmest time to visit is a weekday morning in term time, when Bermuda runs its toddler sessions and the centres are at their quietest.",
      },
      {
        question: 'Is there a trampoline park in Nuneaton?',
        answer:
          "No — the nearest trampoline park is Jump Xtreme in Tamworth. In Nuneaton itself, Bermuda takes children up to age 12 and Krazy Krocs has a separate price band for ages 7 to 12.",
      },
      {
        question: 'Which soft play in Nuneaton is open latest?',
        answer:
          "Bermuda is open latest, until 6.10pm Monday to Saturday, with its last session starting at 4.10pm. Cheeky Monkeys runs its last session from 4pm to 6pm. Krazy Krocs is a private party venue at weekends, so check its Facebook page before travelling.",
      },
      {
        question: 'Is there soft play near Nuneaton town centre?',
        answer:
          "Yes — [Krazy Krocs Play Centre](/soft-play/nuneaton/krazy-krocs-play-centre-leicester) is on St Mary's Road, near the town centre. [Bermuda Adventure Soft Play World](/soft-play/nuneaton/bermuda-adventure-soft-play-world-leicester) is on Bermuda Leisure Park, off the A444 to the south of town, and [Cheeky Monkeys Playcentre](/soft-play/nuneaton/cheeky-monkeys-playcentre-leicester) is in Whitestone, on the south-east edge of town.",
      },
    ],
  },

  dumfries: {
    kind: 'listings',
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [{ slug: 'carlisle', label: 'Carlisle' }],
    sections: [
      {
        heading: 'Soft play in Dumfries: where it is',
        paragraphs: [
          "Dumfries has one listed soft play centre, and it is not in Dumfries itself. [Dino Soft Play at Hetland](/soft-play/dumfries/dino-soft-play-at-hetland) is at Hetland Garden Centre in Carrutherstown, about seven miles from Dumfries on the A75 towards Annan. It is open to the public and you do not need to book — just turn up. The outdoor Dino Park next door is seasonal and closes over winter, but the soft play is open all year.",
          "There is more soft play in Dumfries town itself that is not yet on our listings. Farmers Den is on Glasgow Street in the town centre, and Dalscone Farm Fun is on Edinburgh Road on the edge of town. Tiny Town, a role-play town for under-8s, is on Queensberry Street in the town centre. All three are worth checking before you drive out to Hetland.",
          "Further afield, there is soft play in Annan, Castle Douglas, Twynholm and Stranraer. [Carlisle](/soft-play/carlisle) is the nearest larger town with a full soft play listing.",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Dumfries',
        paragraphs: [
          "Dino Soft Play charges £7.50 for ages 1 to 2 and £9.50 for ages 3 and over, with a family ticket for two adults and two children at £50 that also covers the outdoor Dino Park. There is no time limit and no booking needed.",
          "In town, Farmers Den charges £5 per child, and Dalscone Farm Fun charges £7.50 per child in winter, with adults free at both. Busy Bees Soft Play at Ernespie Farm in Castle Douglas charges £6 for ages 0 to 3 and £9 for ages 4 and over, with adults free. The Cocoabean Company in Twynholm charges £8 for ages 4 and over, £5 for ages 1 to 3 and under-1s free, with adults free. Sweet Like Candy in Annan charges £6 for ages 1 to 3, with under-1s free.",
          "Tiny Town in Dumfries runs bookable two-hour role-play sessions, but does not publish a headline price — check its booking page. The cheapest verified entry in Dumfries itself is Farmers Den at £5 per child.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Dalscone Farm Fun has a dedicated toddler zone for under-4s, and its soft play is part of a farm park with animals to see as well. Farmers Den runs Early Tots sessions for under-5s on weekday mornings. Tiny Town is built for under-8s, with role-play shops, a café and a soft play area, and runs baby group and toddler club sessions in term time.",
          "Busy Bees in Castle Douglas has a quiet under-4s area, and the Cocoabean Company has an under-4s zone with a ball pit. Dino Soft Play does not advertise a separate toddler area — its play is for ages 1 and over, with the youngest band priced at £7.50.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Dino Soft Play runs birthday parties at £12.99 per child, for a minimum of 10 children, with 90 minutes of play. Farmers Den and Tiny Town both run parties too — Farmers Den has a party room and Tiny Town offers exclusive hire — but neither publishes a party price, so ask the venue for a quote.",
          "Dalscone Farm Fun runs parties on the farm, and Busy Bees in Castle Douglas and the Cocoabean Company in Twynholm also offer party packages. Prices are not published for these, so contact the venue directly.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "No Dumfries venue advertises a regular SEN or quiet session. The quietest time to visit Dino Soft Play is a weekday morning in term time, when it opens at 10am and the outdoor park is closed over winter.",
          "The DG1 Leisure Complex in Dumfries runs an inflatable pirate ship on Sunday and Monday mornings, which suits younger children. If your child needs a quieter session, call the venue before you go — we will add SEN sessions here as soon as any Dumfries venue advertises one.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "Dumfries has no trampoline park. The nearest is Fusion Trampoline Park in Carlisle, which has more than 100 trampolines and a three-storey soft play zone. In Dumfries itself, the older-children options are Dalscone Farm Fun, which suits children up to age 11, and the DG1 Leisure Complex, which has a swimming pool, climbing wall and sports hall alongside its inflatable sessions.",
          "Dino Soft Play takes children up to age 11, and the family ticket covers the outdoor Dino Park as well as the soft play in the warmer months. For a full day out, Dalscone Farm Fun combines soft play with farm animals, a café and outdoor play.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Dumfries?',
        answer:
          "Farmers Den on Glasgow Street is the cheapest verified option in town, at £5 per child. Dalscone Farm Fun charges £7.50 per child in winter, with adults free. [Dino Soft Play at Hetland](/soft-play/dumfries/dino-soft-play-at-hetland) charges £7.50 for ages 1 to 2 and £9.50 for ages 3 and over.",
      },
      {
        question: 'Is there soft play for toddlers in Dumfries?',
        answer:
          "Yes. Dalscone Farm Fun has a dedicated toddler zone for under-4s, Farmers Den runs Early Tots sessions for under-5s, and Tiny Town on Queensberry Street is a role-play town built for under-8s. [Dino Soft Play at Hetland](/soft-play/dumfries/dino-soft-play-at-hetland) takes children from age 1, but does not advertise a separate toddler area.",
      },
      {
        question: 'Where can I book a soft play birthday party in Dumfries?',
        answer:
          "[Dino Soft Play at Hetland](/soft-play/dumfries/dino-soft-play-at-hetland) runs parties at £12.99 per child, for a minimum of 10 children. Farmers Den and Tiny Town both run parties too, but neither publishes a party price — ask the venue for a quote.",
      },
      {
        question: 'Is there SEN-friendly soft play in Dumfries?',
        answer:
          "No Dumfries venue advertises a regular SEN or quiet session. The quietest time to visit is a weekday morning in term time. The DG1 Leisure Complex runs an inflatable pirate ship on Sunday and Monday mornings, which suits younger children.",
      },
      {
        question: 'Is there a trampoline park in Dumfries?',
        answer:
          "No — the nearest trampoline park is Fusion in Carlisle, which has more than 100 trampolines and a three-storey soft play zone. In Dumfries itself, Dalscone Farm Fun and the DG1 Leisure Complex are the best options for older children.",
      },
      {
        question: 'Which soft play in Dumfries is open latest?',
        answer:
          "Dalscone Farm Fun is open until 5pm, Monday to Saturday. [Dino Soft Play at Hetland](/soft-play/dumfries/dino-soft-play-at-hetland) is open until 5pm at weekends and 4pm on weekdays in term time. Farmers Den is open until 5pm every day.",
      },
      {
        question: 'Is there soft play near Dumfries town centre?',
        answer:
          "Yes — Farmers Den is on Glasgow Street in the town centre, and Tiny Town is on Queensberry Street, also in the centre. Dalscone Farm Fun is on Edinburgh Road, on the edge of town. [Dino Soft Play at Hetland](/soft-play/dumfries/dino-soft-play-at-hetland) is about seven miles out, at Hetland Garden Centre in Carrutherstown.",
      },
    ],
  },

  cannock: {
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'stafford', label: 'Stafford' },
      { slug: 'walsall', label: 'Walsall' },
      { slug: 'wolverhampton', label: 'Wolverhampton' },
    ],
    sections: [
      {
        heading: 'Soft play in Cannock: where it is',
        paragraphs: [
          "Cannock has three soft play centres, all within a short drive of the town centre. [Kidz 2 Play](/soft-play/cannock/kidz-2-play) is on Lakeside Business Park, off the A5 on the south side of town. [Little Brown Mouse Play Cafe](/soft-play/cannock/little-brown-mouse-play-cafe) is in Bridgtown, just south of the town centre, and [The Beach Hut](/soft-play/cannock/the-beach-hut) is in Norton Canes, on the A5 to the east of town.",
          "All three publish their prices. Kidz 2 Play is the biggest of the three, with a large frame and a separate under-3s area. Little Brown Mouse is a play café for under-5s, with a café you can sit in while the children play. The Beach Hut has a baby area, a toddler area and a junior frame, and runs regular SEND sessions.",
          "There is more soft play nearby that is not yet on our listings. Kids Rule Play Cafe in Heath Hayes charges £6.50 per walking child and runs SEN sessions on Wednesdays. Little Land of Play in Cannock is for under-4s but does not publish its prices, and The Fun House in Hednesford and Jungle Juniorz in Rugeley are also close by. [Stafford](/soft-play/stafford), [Walsall](/soft-play/walsall) and [Wolverhampton](/soft-play/wolverhampton) all have more soft play within a short drive.",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Cannock',
        paragraphs: [
          "The cheapest of the three listed centres is [Little Brown Mouse Play Cafe](/soft-play/cannock/little-brown-mouse-play-cafe), at £4.50 for a 90-minute session, with under-6-month-olds free and adults at £0.50. [Kidz 2 Play](/soft-play/cannock/kidz-2-play) charges £0.50 for babies up to 4 months, £3.50 for ages 5 months to 1 year and £6.90 for ages 1 and over, with adults at £1.50. [The Beach Hut](/soft-play/cannock/the-beach-hut) charges £6.75 off-peak and £7.75 at peak times for children aged 12 months and over, with adults at £1.75 off-peak and £2.00 at peak times.",
          "All three centres run in timed sessions: 90 minutes at Little Brown Mouse and two hours at Kidz 2 Play. Kidz 2 Play is closed on Mondays. The Beach Hut is closed on the first Monday of each month. Book ahead at Little Brown Mouse, where sessions are bookable; Kidz 2 Play takes walk-ins.",
          "Nearby, Kids Rule Play Cafe in Heath Hayes charges £6.50 per walking child. The Play Shed in Stafford charges £9.40 online or £9.95 on the door for ages 3 and over, and Active Kids Zone at Burntwood Leisure Centre charges £3 per child for 60 minutes.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Little Brown Mouse is built for under-5s, with a play café you can sit in while younger children play — the cheapest option for a baby or toddler at £4.50 a session. Kidz 2 Play has a separate under-3s area and charges £0.50 for babies up to 4 months and £3.50 for ages 5 months to 1 year.",
          "The Beach Hut has a baby area and a toddler area alongside its junior frame, so it works for a mixed-age group. Kids Rule Play Cafe in Heath Hayes is also aimed at younger children, and Little Land of Play in Cannock is for under-4s.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Kidz 2 Play runs parties at £15 per child for a traditional party and £19 per child for an exclusive party. Little Brown Mouse offers exclusive hire from £125. The Beach Hut runs parties too, but does not publish its party prices — ask the venue for a quote.",
          "All three centres are small enough that parties are worth booking well ahead, especially at weekends. Kidz 2 Play is closed on Mondays, so weekend party slots go first.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "The Beach Hut runs regular SEND sessions — check its website for the current days and times. Kids Rule Play Cafe in Heath Hayes runs SEN sessions on Wednesdays, and Active Kids Zone at Burntwood Leisure Centre runs SEND sessions on Wednesday mornings from 9am to 10am.",
          "Neither Kidz 2 Play nor Little Brown Mouse advertises a regular SEN session. The quietest time to visit is a weekday morning in term time, when the centres are at their least busy.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "Cannock has no trampoline park — Boing Zone in Cannock has closed permanently. The nearest trampoline parks are Jump Xtreme in Tamworth and AirHop in Birmingham.",
          "For older children, Kidz 2 Play has a large frame and The Beach Hut has a junior frame alongside its baby and toddler areas. The Play Shed in Stafford, which charges £9.40 online for ages 3 and over, is the nearest larger centre for older children.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Cannock?',
        answer:
          "[Little Brown Mouse Play Cafe](/soft-play/cannock/little-brown-mouse-play-cafe) is the cheapest of the three listed centres, at £4.50 for a 90-minute session, with under-6-month-olds free. [Kidz 2 Play](/soft-play/cannock/kidz-2-play) charges £6.90 for ages 1 and over, and [The Beach Hut](/soft-play/cannock/the-beach-hut) charges £6.75 off-peak. Active Kids Zone at Burntwood Leisure Centre, nearby, charges £3 per child for 60 minutes.",
      },
      {
        question: 'Is there soft play for toddlers in Cannock?',
        answer:
          "Yes. [Little Brown Mouse Play Cafe](/soft-play/cannock/little-brown-mouse-play-cafe) is built for under-5s. [Kidz 2 Play](/soft-play/cannock/kidz-2-play) has a separate under-3s area, and [The Beach Hut](/soft-play/cannock/the-beach-hut) has a baby area and a toddler area.",
      },
      {
        question: 'Where can I book a soft play birthday party in Cannock?',
        answer:
          "[Kidz 2 Play](/soft-play/cannock/kidz-2-play) runs parties at £15 per child for a traditional party and £19 per child for an exclusive party. [Little Brown Mouse Play Cafe](/soft-play/cannock/little-brown-mouse-play-cafe) offers exclusive hire from £125. [The Beach Hut](/soft-play/cannock/the-beach-hut) runs parties too, but does not publish its prices.",
      },
      {
        question: 'Is there SEN-friendly soft play in Cannock?',
        answer:
          "Yes — [The Beach Hut](/soft-play/cannock/the-beach-hut) runs regular SEND sessions, and Kids Rule Play Cafe in Heath Hayes runs SEN sessions on Wednesdays. Active Kids Zone at Burntwood Leisure Centre runs SEND sessions on Wednesday mornings from 9am to 10am.",
      },
      {
        question: 'Is there a trampoline park in Cannock?',
        answer:
          "No — Boing Zone in Cannock has closed permanently. The nearest trampoline parks are Jump Xtreme in Tamworth and AirHop in Birmingham.",
      },
      {
        question: 'Which soft play in Cannock is open latest?',
        answer:
          "[The Beach Hut](/soft-play/cannock/the-beach-hut) is open until 6pm, Monday to Friday, and until 5.30pm at weekends. [Kidz 2 Play](/soft-play/cannock/kidz-2-play) is open until 6pm on Saturdays and 5.30pm on weekdays, and is closed on Mondays.",
      },
      {
        question: 'Is there soft play near Cannock town centre?',
        answer:
          "Yes — [Little Brown Mouse Play Cafe](/soft-play/cannock/little-brown-mouse-play-cafe) is in Bridgtown, just south of the town centre. [Kidz 2 Play](/soft-play/cannock/kidz-2-play) is on Lakeside Business Park off the A5, and [The Beach Hut](/soft-play/cannock/the-beach-hut) is in Norton Canes, on the A5 to the east of town.",
      },
    ],
  },

  swansea: {
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'llanelli', label: 'Llanelli' },
      { slug: 'cardiff', label: 'Cardiff' },
    ],
    sections: [
      {
        heading: 'Soft play in Swansea: where it is',
        paragraphs: [
          "Only four of the 14 soft play centres listed under Swansea are actually in Swansea itself. [Playzone](/soft-play/swansea/playzone) is in Llansamlet, [ZunoPlay](/soft-play/swansea/zunoplay) is in Fforestfach, [Brodie's Funhouse Indoor Play Centre](/soft-play/swansea/brodies-funhouse-indoor-play-centre) is in Cwmbwrla, and [Moss and Maple Play Cafe](/soft-play/swansea/moss-and-maple-play-cafe-swansea) is in Gorseinon. The rest are in Neath, Port Talbot, Llanelli, Bridgend, Maesteg, Aberdare, Merthyr Tydfil and Ammanford — this guide names each one in its real town.",
          "In the city centre itself, the LC Swansea on Oystermouth Road has a four-storey soft play tower with a dedicated under-3s area, and Parc Tawe has Ninja Warrior and Tenpin for older children. Dobbies Garden Centre on Enterprise Park has a soft play area for ages 0 to 8 at £3.50, and BUZZ Trampoline Park in Llansamlet has a dedicated soft play area for ages 6 months to 6 years.",
          "Around Swansea, the biggest centres are [Area 51 Play Centre](/soft-play/swansea/area-51-play-centre) in Neath, [Play-zone at Trago](/soft-play/swansea/play-zone-at-trago) in Merthyr Tydfil, [Dragons Den Soft Play](/soft-play/swansea/dragons-den-soft-play) in Aberdare and [Tiny Tots Town](/soft-play/swansea/tiny-tots-town) in Llanelli. [Soft Landings Play Zone](/soft-play/swansea/soft-landings-play-zone) is in Bridgend, [Dreamz Funhouse](/soft-play/swansea/dreamz-funhouse) is in Port Talbot, [Willows Playhouse Ltd](/soft-play/swansea/willows-playhouse-ltd) is in Maesteg and [Cwtsh Bach](/soft-play/swansea/cwtsh-bach) is in Ammanford.",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Swansea',
        paragraphs: [
          "The cheapest entry we found is at [Dragons Den Soft Play](/soft-play/swansea/dragons-den-soft-play) in Aberdare: £2.50 for ages 1 to 11 in weekday term time, with under-1s free, and a £5 meal deal. [Play-zone at Trago](/soft-play/swansea/play-zone-at-trago) in Merthyr Tydfil charges £2.79 off-peak, £4.49 for ages 1 to 3 and £5.99 for ages 4 and over at peak times, with adults always free. Dobbies in Swansea charges £3.50 for ages 0 to 8.",
          "In Swansea itself, [Playzone](/soft-play/swansea/playzone) charges £5.25 for ages 3 and under and £7.25 for ages 4 to 14 at peak times, or £4.95 and £6.75 off-peak, with under-1s at £1 and adults at £2. [ZunoPlay](/soft-play/swansea/zunoplay) charges between £5.95 and £9.95 by age, with different prices at peak times — check its booking page before you go, as its pricing page and booking page show different figures. [Moss and Maple Play Cafe](/soft-play/swansea/moss-and-maple-play-cafe-swansea) in Gorseinon charges £7.00 per child, including one free adult. [Brodie's Funhouse Indoor Play Centre](/soft-play/swansea/brodies-funhouse-indoor-play-centre) does not publish an entry price — prices vary by day and time, so check its booking page.",
          "Elsewhere, [Area 51 Play Centre](/soft-play/swansea/area-51-play-centre) in Neath charges £5.99 for ages 1 to 2 and £6.99 for ages 3 to 10, or £7.99 and £8.99 at peak times, with under-1s at £3.00. [Tiny Tots Town](/soft-play/swansea/tiny-tots-town) in Llanelli charges £7.95 for over-6-month-olds and £3.95 for under-6-month-olds, with additional adults at £3.95. [Dreamz Funhouse](/soft-play/swansea/dreamz-funhouse) in Port Talbot charges £6.50 for ages 3 and over and £5.50 for ages 1 to 2 at weekends and in school holidays, with adults free. [Cwtsh Newydd](/soft-play/llanelli/cwtsh-newydd) in Ammanford has a Play and Eat deal at £10.95 per child. [Cwtsh Bach](/soft-play/swansea/cwtsh-bach) in Ammanford and [Willows Playhouse Ltd](/soft-play/swansea/willows-playhouse-ltd) in Maesteg do not publish their prices.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Moss and Maple Play Cafe in Gorseinon is for under-5s only, with an open-plan café so you can watch the children play. Tiny Tots Town in Llanelli is a role-play mini-town with a two-tier soft play and a sensory room, built for babies and toddlers. Playzone in Llansamlet has a dedicated toddler area for under-4s, and the LC Swansea has a designated under-3s area alongside its four-storey play tower.",
          "BUZZ Trampoline Park in Llansamlet has a dedicated soft play area for ages 6 months to 6 years at £6 per child, with adults free, and runs Tots Takeover sessions on weekday mornings. ZunoPlay in Fforestfach has a junior zone for under-5s and a sensory room. Area 51 in Neath runs Toddler Tuesday, a reduced-capacity calmer session with a sensory room.",
          "Under-1s go free at Dragons Den in Aberdare in weekday term time, at Play-zone at Trago off-peak, and at the LC Swansea. At Playzone, under-1s are £1. At ZunoPlay, babies under 12 months are free with an older sibling.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Playzone runs daytime parties at £11.50 per child, with two hours of play, a dedicated host and a private party room, and evening private parties at £13.50 per child. Area 51 in Neath runs parties at £10.99 per child, with 90 minutes of play and 30 minutes in the party room. Play-zone at Trago in Merthyr Tydfil charges £8.50 per child in weekday term time and £9.50 at weekends and in school holidays.",
          "Tiny Tots Town in Llanelli runs exclusive-hire parties from £275 for up to 15 children, with its Ultimate Birthday Party at £425. Brodie's Funhouse runs midweek parties at £11 per child and weekend parties at £13 per child. Dobbies in Swansea runs children's parties at £12 per child, with 90 minutes of soft play and a hot meal or afternoon tea.",
          "Dreamz Funhouse in Port Talbot, Soft Landings Play Zone in Bridgend, Willows Playhouse in Maesteg and Cwtsh Bach in Ammanford all run parties, but none publishes a party price — ask the venue for a quote. Dragons Den in Aberdare lists several different party prices on its website, so check the current figure with the venue before booking.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "Soft Landings Play Zone in Bridgend runs a private ASD session on Sunday mornings from 9.30am to 11.30am, with strictly limited numbers for a low-sensory visit. The LC Swansea runs Quiet Time soft play on Sunday mornings at 9am, designed for children who prefer a quieter session.",
          "Dragons Den in Aberdare runs a monthly session with Cynon Valley PALS on the first Wednesday of each month. Dreamz Funhouse in Port Talbot runs ALN sessions on Wednesdays from 4pm to 6pm. Tiny Tots Town in Llanelli has ALN sessions on its timetable, and Area 51 in Neath runs Toddler Tuesday, a reduced-capacity calmer session.",
          "No SEN session was found for Playzone, ZunoPlay, Brodie's Funhouse, Moss and Maple, Cwtsh Bach or Willows Playhouse. The quietest time to visit is a weekday morning in term time.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "BUZZ Trampoline Park in Llansamlet is the main trampoline option, with two hours of jumping for £15 and a dedicated soft play area for ages 6 months to 6 years at £6 per child. Ninja Warrior UK in Parc Tawe charges £9.95 for one hour, £12.95 for 90 minutes and £14.95 for two hours, with a minimum age of 4. Tenpin in Parc Tawe has bowling, karaoke, escape rooms and an arcade.",
          "Playzone takes children up to age 14, with huge slides, rope walkways and fireman's poles, and runs adult-only nights on the first and third Friday of each month. Area 51 in Neath takes ages 0 to 11, with wave and spiral slides, tunnels and a splash pad area. Play-zone at Trago in Merthyr Tydfil claims to be the biggest soft play centre in South Wales, with 1,400 square metres of play.",
          "Limitless Activity Centre in Swansea has trampolines and inflatables alongside a soft play area for smaller children. The LC Swansea has a waterpark, swimming pool and climbing wall alongside its soft play tower, so it works for a mixed-age family day out.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Swansea?',
        answer:
          "[Dragons Den Soft Play](/soft-play/swansea/dragons-den-soft-play) in Aberdare is the cheapest we found: £2.50 for ages 1 to 11 in weekday term time, with under-1s free. [Play-zone at Trago](/soft-play/swansea/play-zone-at-trago) in Merthyr Tydfil charges £2.79 off-peak. In Swansea itself, Dobbies charges £3.50 for ages 0 to 8, and [Playzone](/soft-play/swansea/playzone) charges £4.95 for ages 3 and under off-peak.",
      },
      {
        question: 'Is there soft play for toddlers in Swansea?',
        answer:
          "Yes. [Moss and Maple Play Cafe](/soft-play/swansea/moss-and-maple-play-cafe-swansea) in Gorseinon is for under-5s only. [Playzone](/soft-play/swansea/playzone) has a dedicated toddler area for under-4s, [ZunoPlay](/soft-play/swansea/zunoplay) has a junior zone for under-5s and a sensory room, and the LC Swansea has a designated under-3s area. BUZZ Trampoline Park has a dedicated soft play area for ages 6 months to 6 years.",
      },
      {
        question: 'Where can I book a soft play birthday party in Swansea?',
        answer:
          "[Playzone](/soft-play/swansea/playzone) runs daytime parties at £11.50 per child. [Area 51 Play Centre](/soft-play/swansea/area-51-play-centre) in Neath charges £10.99 per child, and [Play-zone at Trago](/soft-play/swansea/play-zone-at-trago) in Merthyr Tydfil charges £8.50 per child in weekday term time. [Tiny Tots Town](/soft-play/swansea/tiny-tots-town) in Llanelli runs exclusive-hire parties from £275.",
      },
      {
        question: 'Is there SEN-friendly soft play in Swansea?',
        answer:
          "Yes — [Soft Landings Play Zone](/soft-play/swansea/soft-landings-play-zone) in Bridgend runs a private ASD session on Sunday mornings, and the LC Swansea runs Quiet Time soft play on Sunday mornings at 9am. [Dragons Den Soft Play](/soft-play/swansea/dragons-den-soft-play) in Aberdare runs a monthly session with Cynon Valley PALS, and [Dreamz Funhouse](/soft-play/swansea/dreamz-funhouse) in Port Talbot runs ALN sessions on Wednesdays.",
      },
      {
        question: 'Is there a trampoline park in Swansea?',
        answer:
          "Yes — BUZZ Trampoline Park in Llansamlet has two hours of jumping for £15, plus a dedicated soft play area for ages 6 months to 6 years. Ninja Warrior UK in Parc Tawe charges £9.95 for one hour. Limitless Activity Centre in Swansea has trampolines and inflatables alongside a soft play area.",
      },
      {
        question: 'Which soft play in Swansea is open latest?',
        answer:
          "BUZZ Trampoline Park is open until 8pm, Monday to Sunday. [Playzone](/soft-play/swansea/playzone) is open until 6pm on weekdays and 5pm at weekends. [Area 51 Play Centre](/soft-play/swansea/area-51-play-centre) in Neath is open until 6pm on weekdays. Tenpin in Parc Tawe is open until midnight, but it is bowling, not soft play.",
      },
      {
        question: 'Is there soft play near Swansea city centre?',
        answer:
          "Yes — the LC Swansea on Oystermouth Road has a four-storey soft play tower with an under-3s area, and Parc Tawe has Ninja Warrior and Tenpin for older children. [Brodie's Funhouse Indoor Play Centre](/soft-play/swansea/brodies-funhouse-indoor-play-centre) in Cwmbwrla and [ZunoPlay](/soft-play/swansea/zunoplay) in Fforestfach are both a short drive from the centre. [Playzone](/soft-play/swansea/playzone) is in Llansamlet, on the eastern edge of the city.",
      },
    ],
  },
  leeds: {
    // New verified guide 5 December 2026, replacing the data-driven guide. Prices read
    // from each venue's own website; venues that only show prices when you book are
    // named as not publishing prices. Replaces the 'best-soft-play-in-leeds' blog post,
    // which 301s to /soft-play/leeds.
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'bradford', label: 'Bradford' },
      { slug: 'halifax', label: 'Halifax' },
      { slug: 'huddersfield', label: 'Huddersfield' },
      { slug: 'york', label: 'York' },
    ],
    sections: [
      {
        heading: 'Soft play in Leeds: where it is',
        paragraphs: [
          "In Leeds itself, [The Kidsplay](/soft-play/leeds/the-kidsplay-formerly-kidzplay) in Seacroft and [Monster Kidz](/soft-play/leeds/monster-kidz-leeds) in Bramley are the biggest dedicated soft play centres, with a second Monster Kidz in Beeston. [The Hidden Village](/soft-play/leeds/the-hidden-village-children-s-role-play-village-caf-leeds) on Call Lane is a role-play village in the city centre, and [Little Leeds](/soft-play/leeds/little) in Moortown is a role-play café. [Tiny Boo](/soft-play/leeds/tiny-boo-ltd-leeds) in Headingley is for under-5s only, inside the HEART Centre on Bennett Road. [Craftea Cafe](/soft-play/leeds/craftea-cafe-leeds) in Meanwood and [The Calf Shed](/soft-play/leeds/the-calf-shed-leeds) are smaller café-style venues.",
          "Horsforth has [Kids Club House](/soft-play/leeds/kids-club-house-leeds) and [Jigsaw Juniors](/soft-play/leeds/jigsaw-juniors-horsforth-leeds); Yeadon has [Kids About TARN](/soft-play/leeds/kids-about-tarn-ltd-leeds) and [Yanki Doodlz](/soft-play/leeds/yanki-doodlz-playzone-diner-leeds); Garforth has [Monkey Maze](/soft-play/leeds/monkey-maze-leeds) and [Kidzone Play Centre](/soft-play/leeds/kidzone-play-centre-leeds); Morley has [Munchkins](/soft-play/leeds/munchkins-soft-play-leeds) and [The Play Lounge](/soft-play/leeds/the-play-lounge-leeds); Pudsey and Stanningley have [Jigsaw Gyms](/soft-play/leeds/jigsaw-gyms), [Tiny Tykes Play](/soft-play/leeds/tiny-tykes-play) and [Little Burrowers](/soft-play/leeds/little-burrowers-leeds); Farsley has [Jackaboos](/soft-play/leeds/jackaboos-ltd-leeds). Wetherby has [Crazy Tykes](/soft-play/leeds/crazy-tykes-indoor-and-outdoor-children-s-soft-play-centre) at Thorp Arch and Stockeld Park, and Rothwell has [Swithens Farm](/soft-play/leeds/swithens-farm).",
          "A few listings filed under Leeds are actually in other towns — Cheeky Monkeys is in Wakefield, Daisy's Play Centre and Yeah! Days Out are in Batley, Skye Pie's is in Castleford, and the Squinting Cat Wacky Warehouse, World of Their Own and The Little Bees are in Harrogate — so check the address before you travel.",
        ],
      },
      {
        heading: 'Prices: what soft play costs in Leeds',
        paragraphs: [
          "The cheapest published price we found is at [Swithens Farm](/soft-play/leeds/swithens-farm) in Rothwell, where the Play Barn is £3.00 per child with adults free — but it is closed for the season from 2 November to 15 January. Among the centres open now, [Munchkins](/soft-play/leeds/munchkins-soft-play-leeds) in Morley is cheapest: £5.00 for walkers aged 2 and over, £4.00 for walking toddlers under 2 and £3.00 for crawlers, for two-hour sessions. [Tiny Tykes Play](/soft-play/leeds/tiny-tykes-play) in Stanningley charges £6.95 per child with adults free and pre-walkers £2.95. [Monster Kidz](/soft-play/leeds/monster-kidz-leeds) in Bramley charges £7.00 for ages 5 and over, £6.00 for ages 2 to 4, £4.00 for 1-year-olds and £3.00 for under-1s, with adults £1.00. [Kids Club House](/soft-play/leeds/kids-club-house-leeds) in Horsforth charges £8.00 for over-4s, £7.00 for ages 2 to 3, £6.00 for under-2s and £3.50 for pre-walkers, with adults £1.50. [Jigsaw Juniors](/soft-play/leeds/jigsaw-juniors-horsforth-leeds) in Horsforth charges £8.50 for ages 5 and over, £7.50 for ages 1 to 4 and £3.00 for babies under 1, with one free adult per child. [Crazy Tykes](/soft-play/leeds/crazy-tykes-indoor-and-outdoor-children-s-soft-play-centre) near Wetherby charges £8.50 for over-1s, £3.50 for ages 6 to 11 months and £2.50 per adult.",
          "The trampoline parks are a separate tier: [Flip Out](/soft-play/leeds/flip-out) in Seacroft charges from £15.25 for one hour, and [Jump Inc](/soft-play/leeds/jump-inc-by-airhop-adventure-trampoline-park) in Holbeck from £9.99 for 60 minutes of open jump.",
          "The Kidsplay, Monkey Maze, Kidzone, Grass Hoppers, Kids About TARN, Yanki Doodlz, Jackaboos, Jigsaw Gyms, The Play Lounge, The Hidden Village, Gravity Active and Ninja Warrior do not publish entry prices on their own websites — prices appear only when you book — so check with the venue before you go. Prices as published by each venue on 5 December 2026; check before you travel.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Tiny Boo in Headingley is for under-5s only, with pay-on-the-door play Monday to Friday or a pre-booked table of four. Jigsaw Juniors in Horsforth is for ages birth to 6, with a sensory room for babies under 12 months. Tiny Tykes Play in Stanningley is for ages birth to 5, with a sensory area, and Little Burrowers in Pudsey is for ages 0 to 5, with a sensory baby room for birth to 18 months and a role-play town for 18 months to 5 years. Munchkins in Morley has a dedicated under-2s area, and Crazy Tykes near Wetherby has an indoor toddler area for under-3s. Kids Club House in Horsforth has a separate pre-walker and toddler area, and The Kidsplay in Seacroft has a gated toddler area for under-4s. The Play Lounge in Morley is listed with a baby area.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Monster Kidz in Bramley runs standard parties at £11.50 per child, with 80 minutes of play, food and a mascot. Kidzone in Garforth charges from £12.50 per child in term-time weekdays and £15 at weekends and in school holidays. Munchkins in Morley charges from £11.00 per child. Little Burrowers in Pudsey charges £160 for two hours of exclusive use for up to 10 children. Jump Inc in Holbeck runs trampoline parties from £22.95, with its Ultimate party at £32.95. Jigsaw Juniors, Kids Club House, The Kidsplay, Kids About TARN, Monkey Maze, Crazy Tykes, Tiny Tykes Play, Jackaboos and The Play Lounge all run parties too, but none publishes a party price on its own website — ask the venue for a quote.",
        ],
      },
      {
        heading: 'SEN-friendly soft play',
        paragraphs: [
          "Jump Inc in Holbeck runs SEN sessions from £9.95 off-peak, which are quieter, capped in numbers and without music, and Gravity Active in Kirkstall lists SEN sessions. Jigsaw Juniors in Horsforth has a sensory room for babies under 12 months, The Little Bees in Harrogate has a sensory room for under-3s, and Kids About TARN in Yeadon has a sensory room. No SEN session was found for the other soft play centres; the quietest time to visit is a weekday morning in term time.",
        ],
      },
      {
        heading: 'Trampoline parks and older children',
        paragraphs: [
          "Flip Out in Seacroft charges from £15.25 for one hour and is open until 9pm Wednesday to Sunday, but is closed on Mondays and Tuesdays. Jump Inc in Holbeck charges from £9.99 for 60 minutes of open jump and runs SEN sessions. Gravity Active in Kirkstall and Ninja Warrior UK in Seacroft both price by booking — Gravity is closed on Mondays, and Ninja Warrior's Mini Ninjas soft play suits younger children. Hollywood Bowl in Kirkstall is bowling, not soft play.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Leeds?',
        answer:
          "[Swithens Farm](/soft-play/leeds/swithens-farm) in Rothwell charges £3.00 per child for its Play Barn, with adults free — but it is closed for the season from 2 November to 15 January. Among the centres open now, [Munchkins](/soft-play/leeds/munchkins-soft-play-leeds) in Morley is cheapest at £5.00 for walkers aged 2 and over, then [Tiny Tykes Play](/soft-play/leeds/tiny-tykes-play) in Stanningley at £6.95 per child with adults free.",
      },
      {
        question: 'Is there soft play for toddlers in Leeds?',
        answer:
          "Yes. Tiny Boo in Headingley is for under-5s only. Jigsaw Juniors in Horsforth is for ages birth to 6 with a sensory room, Tiny Tykes Play in Stanningley is for ages birth to 5, and Little Burrowers in Pudsey is for ages 0 to 5 with a sensory baby room. [Munchkins](/soft-play/leeds/munchkins-soft-play-leeds) in Morley has a dedicated under-2s area, and The Kidsplay in Seacroft has a gated area for under-4s.",
      },
      {
        question: 'Where can I book a soft play birthday party in Leeds?',
        answer:
          "Monster Kidz in Bramley charges £11.50 per child, Kidzone in Garforth from £12.50 per child in term-time weekdays, and [Munchkins](/soft-play/leeds/munchkins-soft-play-leeds) in Morley from £11.00 per child. Little Burrowers in Pudsey charges £160 for two hours of exclusive use for up to 10 children, and Jump Inc in Holbeck runs trampoline parties from £22.95.",
      },
      {
        question: 'Is there SEN-friendly soft play in Leeds?',
        answer:
          "Jump Inc in Holbeck runs SEN sessions from £9.95, and Gravity Active in Kirkstall lists SEN sessions. Jigsaw Juniors in Horsforth, The Little Bees in Harrogate and Kids About TARN in Yeadon all have sensory rooms.",
      },
      {
        question: 'Is there a trampoline park in Leeds?',
        answer:
          "Yes — Flip Out in Seacroft from £15.25 for one hour, Jump Inc in Holbeck from £9.99 for 60 minutes, Gravity Active in Kirkstall and Ninja Warrior UK in Seacroft, both priced by booking.",
      },
      {
        question: 'Which soft play in Leeds is open latest?',
        answer:
          "Flip Out in Seacroft is open until 9pm Wednesday to Sunday, and Jump Inc in Holbeck until 8pm. Gravity Active in Kirkstall is open until 8pm Tuesday to Saturday. Most dedicated soft play centres close between 5pm and 6pm, and several of the under-5s venues close by 3pm.",
      },
      {
        question: 'Is there soft play near Leeds city centre?',
        answer:
          "Yes — The Hidden Village on Call Lane is a role-play village in the city centre. Jump Inc in Holbeck and Gravity Active in Kirkstall are both a short drive out, and Little Leeds in Moortown is a role-play café to the north.",
      },
    ],
  },

  // ── Batch 8 (5 Dec 2026): Bridlington, Tamworth, Rugby, Telford, Guildford ─────────────
  // Facts read from each venue's own website on 5 Dec 2026 unless the text says otherwise.
  // Where a venue's own site could not be read (Montyzoomers, Top Fun, Bounce at The Forum,
  // The Little Play Company, Coffee & Crepes, Jungle Madness, Panda-Monium, The Big Play Barn,
  // Little Rascals at Ego), the guide names it and its town only and says the details are not
  // published. Distances are straight-line from the town centre (postcodes.io).

  bridlington: {
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'beverley', label: 'Beverley' },
      { slug: 'hull', label: 'Hull' },
      { slug: 'york', label: 'York' },
    ],
    sections: [
      {
        heading: 'Rainy-day soft play in Bridlington: where it is',
        paragraphs: [
          "This list covers three different places, so it is worth knowing which is which before you set off. In Bridlington itself, the indoor options are close to the seafront: [Montyzoomers](/soft-play/bridlington/montyzoomers-bridlington) on Marlborough Terrace, and Bounce at The Forum and Top Fun UK on the Promenade and Esplanade. The town's one dedicated soft play centre, [Candy Kingdom](/soft-play/bridlington/candy-kingdom), is in Carnaby, a village about three miles south-west of the town centre, so you will need the car or a bus.",
          "The other two venues on this page are near Scarborough, about 14 to 15 miles north. [The Little Play Company](/soft-play/bridlington/the-little-play-company) is in Seamer, and [Play Planet Scarborough](/soft-play/bridlington/the-secret-realm-scarborough) is on Hopper Hill Road in Eastfield, in the building that used to be The Secret Realm (which has closed). They are worth the drive if you are staying between the two towns, but they are not in Bridlington.",
          "If you only have an hour and are already on the seafront, stay in town. If you want a full morning of proper soft play with a café and free parking, Candy Kingdom in Carnaby is the one to choose.",
        ],
      },
      {
        heading: 'Candy Kingdom, Carnaby: the main soft play centre',
        paragraphs: [
          "Candy Kingdom is an indoor adventure play centre for ages 0 to 12. It has a baby area for 0 to 3 years with ride-ons and a baby gym, a toddler area for 1 to 4 years with a two-lane slide and a ball pool, a three-storey junior frame for 5 to 12 year olds, and a sports arena with a mini football pitch and basketball nets. It has a café serving hot and cold food, and free parking.",
          "Off-peak (weekdays in term time) it is £7.50 for ages 1 to 12, including a free glass of juice, and £3.50 for babies aged 6 to 11 months. At weekends and in school holidays it is £9.00 for ages 1 to 12 and £4.00 for 6 to 11 months. Under-6-months are free, one adult goes in free with each paying child, and extra adults are £2.00. Its website says it is open 9.30am to 6pm every day, with last admission at 5pm, but that page has not been updated for a while, so check before a long drive. Socks must be worn.",
        ],
      },
      {
        heading: 'On and near the seafront',
        paragraphs: [
          "[Montyzoomers](/soft-play/bridlington/montyzoomers-bridlington), at 2 Marlborough Terrace just off the seafront, is listed locally as a café and bar with a children's play gym. It does not publish its prices or opening hours online, so ring ahead if you are planning around it.",
          "Bounce at The Forum, on the Promenade, is an inflatable bounce park rather than a soft play frame, and Top Fun UK is on the Esplanade. We could not read either venue's own website, so we can't confirm their current prices, ages or opening times. Treat them as a seafront fallback rather than a planned day out.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Candy Kingdom is the best choice for under-4s near Bridlington. It has separate baby (0 to 3) and toddler (1 to 4) areas away from the big frame, babies under 6 months go free, and 6 to 11 month olds are £3.50 off-peak.",
          "Near Scarborough, Play Planet has a baby soft play area alongside its main frame and role-play village. Babies under 1 are free, toddlers aged 1 to 3 are £8.50 and children 4 and over are £11.50, with adults £1.95. See [toddler soft play](/toddler-soft-play) for more across the country.",
        ],
      },
      {
        heading: 'Play Planet Scarborough and Seamer',
        paragraphs: [
          "Play Planet Scarborough has soft play, a role-play village, a baby area, a sensory room, the Snapdragon Café and free on-site parking. It runs 90-minute sessions. In term time they start at 9.15am, 11.15am, 1.15pm and 3.15pm at weekends (3.45pm on weekdays), and in school holidays they run every day at the same times. Walk-ins are taken, but it advises booking online. Carers go in free with a paying disabled child.",
          "[The Little Play Company](/soft-play/bridlington/the-little-play-company) is on Main Street in Seamer, just outside Scarborough. We could not read its website, so check its prices and session times with the venue directly.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Candy Kingdom's parties cost £14.25 per child, with a minimum of 10 children. They last two hours and include adventure play, a private party room, a buffet and unlimited squash. Every guest gets £1 off their next visit, and the birthday child gets a free return visit. Play Planet Scarborough also runs parties, but does not publish its prices on its main pages. Compare more options on our [soft play parties](/soft-play-parties) page.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Candy Kingdom in Bridlington?',
        answer:
          "It is in Carnaby, a village about three miles south-west of Bridlington town centre, with a Bridlington postcode (YO15 3QY) and free parking. It is not on the seafront, so you will need the car or a bus from town.",
      },
      {
        question: 'What is the cheapest soft play in Bridlington?',
        answer:
          "[Candy Kingdom](/soft-play/bridlington/candy-kingdom) is £7.50 for ages 1 to 12 on weekdays in term time, with a free glass of juice and one adult free per paying child. At weekends and in school holidays it is £9.00. The seafront venues do not publish their prices online.",
      },
      {
        question: 'Is there soft play on Bridlington seafront?',
        answer:
          "[Montyzoomers](/soft-play/bridlington/montyzoomers-bridlington) on Marlborough Terrace is a café-bar with a children's play gym just off the seafront, and Bounce at The Forum on the Promenade is an inflatable bounce park. None of them publish prices or hours online, so ring first. The nearest dedicated soft play centre is Candy Kingdom in Carnaby.",
      },
      {
        question: 'Are the Scarborough soft play centres near Bridlington?',
        answer:
          "They are about 14 to 15 miles north. [Play Planet Scarborough](/soft-play/bridlington/the-secret-realm-scarborough) (formerly The Secret Realm) is in Eastfield and [The Little Play Company](/soft-play/bridlington/the-little-play-company) is in Seamer. They are useful if you are staying between the two towns, but they are not in Bridlington.",
      },
      {
        question: 'Where can I book a soft play birthday party in Bridlington?',
        answer:
          "[Candy Kingdom](/soft-play/bridlington/candy-kingdom) in Carnaby charges £14.25 per child (minimum 10 children). That covers two hours with a private party room, a buffet and unlimited squash.",
      },
    ],
  },

  tamworth: {
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'nuneaton', label: 'Nuneaton' },
      { slug: 'walsall', label: 'Walsall' },
      { slug: 'cannock', label: 'Cannock' },
      { slug: 'birmingham', label: 'Birmingham' },
    ],
    sections: [
      {
        heading: 'Soft play in Tamworth: play cafés or a big frame?',
        paragraphs: [
          "Tamworth's soft play falls into two groups. The larger centres have big multi-level frames for children up to 8 or 12: the PAC-MAN soft play at [NAMCO Funscape](/soft-play/tamworth/kids-kingdom-soft-play-namco-funscape) by the Castle Grounds, and That Fun Place next to [Jump Xtreme](/soft-play/tamworth/jump-xtreme-trampoline-park-that-fun-place-tamworth) in Wilnecote. The play cafés are smaller places built around a café, mainly for babies and preschoolers. The main one is [Crumb & Play](/soft-play/tamworth/crumb-and-play-birmingham), about five miles west at Heart of the Country near Lichfield.",
          "Some listings here are outside Tamworth itself. Crumb & Play is near Swinfen, by Lichfield, and [Jungle Madness](/soft-play/tamworth/jungle-madness) is on Church Street in Donisthorpe, Leicestershire, about nine miles north-east. [Emily's Adventure Play](/soft-play/tamworth/emily-s-adventure-play) is inside Drayton Manor theme park, so it is part of a park day rather than a stand-alone soft play. [Coffee & Crepes](/soft-play/tamworth/coffee-crepes-cafe-and-soft-play-birmingham) (B77) is a café with soft play in Tamworth, but it does not publish its details online.",
        ],
      },
      {
        heading: 'Which venue suits which age',
        paragraphs: [
          "For under-4s, [Crumb & Play](/soft-play/tamworth/crumb-and-play-birmingham) is the obvious choice. Its soft play corner is for children up to age 4, and its role-play village, Crumbs Lane, is for ages 3 to 6. It is also the most expensive: £12.95 for children 2 and over (£13.95 peak) and £9.95 for under-2s (£10.95 peak), with the first adult free. Non-crawlers are £3.95 (£4.95 peak) and extra adults £2.",
          "For ages 1 to 8, the PAC-MAN soft play at [NAMCO Funscape](/soft-play/tamworth/kids-kingdom-soft-play-namco-funscape) is the cheapest larger frame. It takes children under 8 and up to 145cm tall, and costs £4.95 per child off-peak (Monday to Friday, not school holidays) or £6.50 at weekends and in school holidays. Adults and under-1s are £2, with a maximum of four adults per booking, and unlimited squash is included.",
          "For older children and mixed ages, That Fun Place at [Jump Xtreme](/soft-play/tamworth/jump-xtreme-trampoline-park-that-fun-place-tamworth) is for babies up to age 12 and sits next to the trampoline park. A soft play ticket does not include the trampolines. It is open 10am to 6pm, but closed on Tuesdays and Wednesdays in term time. It does not publish its general admission prices online.",
        ],
      },
      {
        heading: 'Sessions and booking rules',
        paragraphs: [
          "NAMCO Funscape runs pre-booked 90-minute sessions starting at 10am, 12pm, 2pm and 4pm, every day. You can't bring your own food or drink, but there is a Costa and Clyde's Bar & Grill on site. Crumb & Play sells tickets online, and pre-booked tickets are non-refundable. It has free parking. Jump Xtreme and That Fun Place also book online.",
          "At [Emily's Adventure Play](/soft-play/tamworth/emily-s-adventure-play) in Drayton Manor's Thomas Land, the maximum height is 1.3m. Children aged 4 and under use the toddler area with an adult, and the main frame is adult-free.",
        ],
      },
      {
        heading: 'Birthday parties: who publishes prices',
        paragraphs: [
          "That Fun Place publishes the clearest party prices. Its standard party is £20.95 per child at peak times (Friday to Sunday) and £18.95 off-peak. The Gold party is £22.95 or £19.95, and the VIP party £24.95 or £20.95. Each includes 90 minutes of soft play and 30 minutes in a party room with food, but not the trampolines. Book online at least a week ahead; for short notice, ring the park. The minimum is 10 children.",
          "NAMCO Funscape's kids' parties are bowling parties with food. They must be booked at least a week in advance, and prices are not published. Crumb & Play asks you to contact it for party packages. See [soft play parties](/soft-play-parties) for more.",
        ],
      },
      {
        heading: 'Nearby',
        paragraphs: [
          "[The Big Play Barn](/soft-play/middleton/the-big-play-barn-birmingham) at Ash End House Children's Farm in Middleton is about four miles south, but its website was unavailable when we checked, so confirm prices with the farm. For more play cafés, see our [play cafés](/play-cafes) page. For trampoline parks, see [trampoline parks](/trampoline-parks).",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Tamworth?',
        answer:
          "The PAC-MAN soft play at [NAMCO Funscape](/soft-play/tamworth/kids-kingdom-soft-play-namco-funscape) is £4.95 per child on weekdays outside school holidays, and £6.50 at weekends, including unlimited squash. Adults and under-1s are £2.",
      },
      {
        question: 'Is there a play café for toddlers near Tamworth?',
        answer:
          "Yes — [Crumb & Play](/soft-play/tamworth/crumb-and-play-birmingham) at Heart of the Country near Lichfield, about five miles west, has a soft play corner for under-4s and a role-play village for ages 3 to 6. It costs £12.95 for children 2 and over and £9.95 for under-2s (more at peak times), with the first adult free.",
      },
      {
        question: 'Which Tamworth soft play is best for older children?',
        answer:
          "That Fun Place at [Jump Xtreme](/soft-play/tamworth/jump-xtreme-trampoline-park-that-fun-place-tamworth) in Wilnecote takes children up to 12. The [NAMCO Funscape](/soft-play/tamworth/kids-kingdom-soft-play-namco-funscape) soft play is for under-8s and up to 145cm.",
      },
      {
        question: 'Where can I book a soft play party in Tamworth?',
        answer:
          "That Fun Place at Jump Xtreme publishes party prices from £18.95 per child off-peak to £24.95 per child at peak times (minimum 10). Book online at least a week ahead. NAMCO Funscape runs bowling parties, which must be booked at least a week ahead; it does not publish prices.",
      },
      {
        question: 'Do I need to book soft play in Tamworth?',
        answer:
          "At NAMCO Funscape, yes — sessions are pre-booked 90-minute slots at 10am, 12pm, 2pm and 4pm. Crumb & Play sells tickets online, and they are non-refundable once bought. That Fun Place is closed on Tuesdays and Wednesdays in term time.",
      },
    ],
  },

  rugby: {
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'coventry', label: 'Coventry' },
      { slug: 'nuneaton', label: 'Nuneaton' },
      { slug: 'leicester', label: 'Leicester' },
      { slug: 'northampton', label: 'Northampton' },
    ],
    sections: [
      {
        heading: 'Soft play in Rugby: the three options side by side',
        paragraphs: [
          "Rugby has three places to go, and they are quite different. [The Adventure Zone](/soft-play/rugby/the-adventure-zone-soft-play) is a dedicated soft play centre on Level 2 of the Rugby Central shopping centre, open five days a week with no booking needed. [Yum Yum World](/soft-play/rugby/yum-yum-world) on the High Street combines soft play, inflatables and free arcade games, but in term time it mostly opens at weekends. [The Queen's Diamond Jubilee Centre](/soft-play/rugby/the-queens-diamond-jubilee-centre) on Bruce Williams Way is a leisure-centre soft play run by Better, which you book through Better.",
          "For a weekday visit with a toddler, go to The Adventure Zone. For a Saturday with mixed ages, Yum Yum World has the most to do. For a party with a lot of children, the Jubilee Centre's room packages are the best value per head.",
        ],
      },
      {
        heading: 'The Adventure Zone, Rugby Central',
        paragraphs: [
          "The Adventure Zone is for ages 0 to 12, with a separate area for 0 to 4 year olds. It costs £6.00 for ages 1 to 12, and £1.80 for babies under 12 months and for adults, paid on arrival. You don't need to book: it is walk-in only, and when it is full it is one out, one in. At weekends and in school holidays there is a two-hour maximum stay.",
          "It is closed on Mondays and Tuesdays. It opens Wednesday to Saturday from 9.30am to 6pm, and Sunday from 10am to 5pm. The café seating is inside the soft play area, serving food and Lavazza coffee. Outside food is not allowed, apart from baby food and medical needs.",
        ],
      },
      {
        heading: 'Yum Yum World, High Street',
        paragraphs: [
          "Yum Yum World has a separate area for 0 to 2 year olds and a double-height soft play zone for 2 to 8 year olds, plus inflatables and free arcade games. It costs £6.95 for ages 3 to 11, £4.50 for 1 to 2 year olds, and £1 for babies under 12 months, who go free with a paying £6.95 child. Adults are £1.50. There is a two-hour maximum stay, and a café on site.",
          "Its hours vary through the year. Its website says it is generally closed Monday to Friday in term time and open on Saturdays (10am to 5pm) and Sundays (10am to 4pm), with extra days in school holidays and on teacher training days. Check its Facebook page before a weekday visit. Laser tag (Laser X) is £10 for two hours, for ages 7 and over, at weekends.",
        ],
      },
      {
        heading: "The Queen's Diamond Jubilee Centre (leisure centre)",
        paragraphs: [
          "The soft play at the Jubilee Centre is for children aged 11 and under, with three floors and a separate area for under-3s. It costs £3.75 for under-2s and £7.50 for over-2s, with one adult free per paying child and extra adults £5.00. Book through Better's website or app. Its online timetable did not list public soft play sessions when we checked, so ring the centre for current times before you go.",
        ],
      },
      {
        heading: 'Toddlers and babies',
        paragraphs: [
          "All three have a separate area for little ones: The Adventure Zone for ages 0 to 4, Yum Yum World for 0 to 2, and the Jubilee Centre for under-3s. For babies, The Adventure Zone is cheapest at £1.80 for under-12-months. The Jubilee Centre's £3.75 for under-2s is the cheapest for a walking one-year-old. None of the three publishes a dedicated SEN or quiet session. See [toddler soft play](/toddler-soft-play) for more.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "The Adventure Zone's soft play parties are £13.95 per child on selected weekdays and £15.95 at weekends, with a minimum of 10 children. That covers 90 minutes of play and 30 minutes of party food, and you can book online. Private hire of the whole venue is £395 for 16 children (£15.95 per extra child), arranged by phone or email.",
          "Yum Yum World's parties are £14.99 per child for ages 0 to 11, with a minimum of 12 children. They last two hours, with food after the first hour, and the party area is not exclusive. The Jubilee Centre's catered weekend packages are £165 for 10 to 20 children in a park room, or £297 for 18 to 30 in the jungle room. Two hours of exclusive soft play hire is £550 for up to 30 children, and its bookings are non-refundable.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to book soft play in Rugby?',
        answer:
          "Not at [The Adventure Zone](/soft-play/rugby/the-adventure-zone-soft-play), which is walk-in only (one out, one in when full). [The Queen's Diamond Jubilee Centre](/soft-play/rugby/the-queens-diamond-jubilee-centre) soft play is booked through Better, and [Yum Yum World](/soft-play/rugby/yum-yum-world) takes online bookings.",
      },
      {
        question: 'Which soft play in Rugby is open on weekdays?',
        answer:
          "[The Adventure Zone](/soft-play/rugby/the-adventure-zone-soft-play) is open Wednesday to Saturday from 9.30am to 6pm and Sunday from 10am to 5pm. It is closed on Mondays and Tuesdays. [Yum Yum World](/soft-play/rugby/yum-yum-world) is generally closed on weekdays in term time.",
      },
      {
        question: 'What is the cheapest soft play in Rugby?',
        answer:
          "[The Adventure Zone](/soft-play/rugby/the-adventure-zone-soft-play) is £6.00 for ages 1 to 12, with babies and adults £1.80. [Yum Yum World](/soft-play/rugby/yum-yum-world) is £4.50 for 1 to 2 year olds and £6.95 for 3 to 11. The Jubilee Centre is £3.75 for under-2s and £7.50 for over-2s.",
      },
      {
        question: 'Where can I have a soft play party in Rugby?',
        answer:
          "[The Adventure Zone](/soft-play/rugby/the-adventure-zone-soft-play) from £13.95 per child (minimum 10). [Yum Yum World](/soft-play/rugby/yum-yum-world) at £14.99 per child (minimum 12). [The Queen's Diamond Jubilee Centre](/soft-play/rugby/the-queens-diamond-jubilee-centre) has weekend room packages from £165 for 10 to 20 children, or exclusive hire from £550.",
      },
      {
        question: 'Is there soft play in Rugby town centre?',
        answer:
          "Yes — two. [The Adventure Zone](/soft-play/rugby/the-adventure-zone-soft-play) is on Level 2 of Rugby Central, and [Yum Yum World](/soft-play/rugby/yum-yum-world) is at 4 High Street. The Queen's Diamond Jubilee Centre is on Bruce Williams Way, about half a mile from the town centre.",
      },
    ],
  },

  telford: {
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'wombourne', label: 'Wombourne' },
      { slug: 'cannock', label: 'Cannock' },
      { slug: 'walsall', label: 'Walsall' },
    ],
    sections: [
      {
        heading: 'Role-play or traditional soft play?',
        paragraphs: [
          "Telford parents now have a real choice between two kinds of indoor play. Traditional soft play means padded frames, slides, ball pits and nets, which suit children who want to run and climb. Role-play centres are small pretend towns with a shop, a vet, a hairdresser and a fire station, where younger children play make-believe. They are calmer, smaller and usually booked by session. Our [role-play centres](/role-play-centres) page lists them across the country.",
          "[Pirates & Princesses Adventure Zone](/soft-play/telford/pirates-princesses-adventure-zone) in Halesfield, Madeley, is traditional soft play for ages 0 to 12. [Little Tots Play Village](/soft-play/telford/little-tots-play-village) in Newport is a role-play centre for babies up to age 8. For children who want both, Flip Out Telford (soft play only, no trampolines) has a big soft play and a toddler area.",
        ],
      },
      {
        heading: 'Traditional soft play in Telford',
        paragraphs: [
          "[Pirates & Princesses](/soft-play/telford/pirates-princesses-adventure-zone) is at Cedar Court, Halesfield 17, at the Madeley end of the Halesfield estate. It is for children up to 12, with a babies' and toddlers' area for under-2s, and a padded sensory room with fibre-optic lighting. It is open every day from 10am to 6pm and has on-site parking. Food is from its own restaurant; picnics aren't allowed. Prices start at £1.50, and it is cheapest if you book in advance.",
          "Flip Out Telford has no trampolines; its soft play includes a toddler area. Off-peak (weekdays in term time), an hour is £7 for under-1.2m children and participating adults, or £10 for those over 1.2m. Its Stay & Play for under-5s runs 10am to 12pm in term time, at £7.50 for one child and one adult. It books online, and asks you to arrive 15 minutes early.",
          "[Panda-Monium Telford](/soft-play/telford/panda-monium-telford-birmingham) is listed at The Bridges Business Park in Horsehay. We could not confirm from its own website what it currently runs there, so check before visiting.",
        ],
      },
      {
        heading: 'Role-play centres',
        paragraphs: [
          "[Little Tots Play Village](/soft-play/telford/little-tots-play-village) is in The Old Ballroom in central Newport, a separate market town about seven miles north of Telford town centre. It has seven themed zones, including a shop, vet, bakery, salon and emergency services. There is a parent café, and a sensory room with specialist SEN equipment. All sessions must be booked in advance, and include toddler-only and after-school sessions. It does not publish its prices online.",
          "In Madeley, Big Street Little Feet on Anstice Square is a role-play centre with a soft play zone and baby sessions, booked by timed session. It is not on our listings yet, so check its sessions directly.",
        ],
      },
      {
        heading: 'Nearby: Shifnal and Shrewsbury',
        paragraphs: [
          "These two are shown below the Telford list because they are not in Telford. [Apley Playbarn](/soft-play/shifnal/apley-playbarn) is at Apley Farm Shop in Norton, near Shifnal, on the A442 between Telford and Bridgnorth, about six miles south of the town centre. It is for children aged 8 and under. It costs £3.95 on term-time weekdays and £4.95 at weekends and in school holidays; adults and under-6-months go free. It is open 9.30am to 4pm daily, with last entry an hour before closing, and has the Apley Kitchen café.",
          "[Little Rascals at Ego](/soft-play/shrewsbury/little-rascals-at-ego) is at Bicton Heath on the western edge of Shrewsbury, about 15 miles from Telford. We could not read its own website, so check prices with the venue.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Apley Playbarn publishes the simplest prices. Shared parties for up to 20 children are £9.99 per child, including the party room, a buffet, ice cream and a party bag, plus free entry for up to two adults per child. Exclusive hire is £375 for up to 25 children or £475 for up to 35. Flip Out Telford parties are £19.95 per person midweek in term time, or £21 to £26 on Fridays, weekends and in school holidays, with a minimum of 10 guests. Little Tots Play Village offers private parties, but does not publish prices.",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the difference between role-play and soft play?',
        answer:
          "Soft play is padded climbing frames, slides and ball pits. Role-play centres such as [Little Tots Play Village](/soft-play/telford/little-tots-play-village) in Newport are miniature towns (a shop, vet, salon and so on) for make-believe play. They are usually calmer, best for under-6s and booked by session.",
      },
      {
        question: 'Is there SEN-friendly soft play in Telford?',
        answer:
          "[Pirates & Princesses](/soft-play/telford/pirates-princesses-adventure-zone) in Halesfield has a padded sensory room with fibre-optic lighting. [Little Tots Play Village](/soft-play/telford/little-tots-play-village) in Newport has a sensory room with specialist SEN equipment. Neither publishes a dedicated SEN session time, so ask when you book.",
      },
      {
        question: 'What is the cheapest soft play near Telford?',
        answer:
          "[Apley Playbarn](/soft-play/shifnal/apley-playbarn) near Shifnal is £3.95 on term-time weekdays and £4.95 at weekends, with adults free. In Telford, [Pirates & Princesses](/soft-play/telford/pirates-princesses-adventure-zone) starts at £1.50 when booked in advance.",
      },
      {
        question: 'Is Apley Playbarn in Telford?',
        answer:
          "No — it is at Apley Farm Shop in Norton, near Shifnal, on the A442 about six miles south of Telford town centre. That is why it is listed separately under Shifnal.",
      },
      {
        question: 'Where can I book a soft play party in Telford?',
        answer:
          "Flip Out Telford parties run from £19.95 per person midweek, with a minimum of 10 guests. [Apley Playbarn](/soft-play/shifnal/apley-playbarn) near Shifnal is £9.99 per child for a shared party, or £375 for exclusive hire for up to 25 children. [Little Tots Play Village](/soft-play/telford/little-tots-play-village) in Newport offers private parties on request.",
      },
    ],
  },

  guildford: {
    verifiedOn: '2026-12-05',
    contentUpdated: '2026-12-05',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'horley', label: 'Horley' },
      { slug: 'sunbury-on-thames', label: 'Sunbury-on-Thames' },
      { slug: 'london', label: 'London' },
    ],
    sections: [
      {
        heading: 'Soft play around Guildford: baby cafés or a big frame?',
        paragraphs: [
          "Most of the soft play around Guildford is aimed at babies and toddlers: small play cafés and hall sessions in the villages, with strict age limits and booked sessions. [Gym Jams](/soft-play/guildford/gym-jams-soft-play) in Normandy (west, about five miles) is for ages 0 to 3 only, and [Giggleville](/soft-play/guildford/giggleville-soft-play-compton) in Compton (south-west, about four miles) is a soft play café for ages 0 to 7.",
          "For bigger children, the main option in the town itself is Specky's Pirate Ship at Guildford Spectrum on Parkway. It has a four-storey frame for children aged 10 and under. Out of town, [Small+Mighty](/soft-play/guildford/small-mighty-family-club) in Godalming is a larger play café for under-6s.",
        ],
      },
      {
        heading: 'Baby and toddler play',
        paragraphs: [
          "[Gym Jams](/soft-play/guildford/gym-jams-soft-play) at Manor Fruit Farm, Normandy, is exclusively for ages 0 to 3; children aged 4 and over can't go in. It runs four 90-minute sessions, at 9.30am, 11.15am, 1pm and 2.45pm, on Wednesdays and Fridays, with occasional weekends and extra days in the school holidays. It costs £6.75 for under-1s and £8.50 for ages 1 to 3, with adults £4.25 and siblings under 9 months free. Booking is advised and is done by text message. It takes cash or cheque only, and parking is free.",
          "[Giggleville](/soft-play/guildford/giggleville-soft-play-compton) at The Compton Club, Spiceall, is an under-the-sea soft play café for ages 0 to 7. Sessions last 90 minutes, at 9.30am, 11.30am, 1.30pm and 3.30pm, and are booked online. It costs £8.50 for ages 1 to 7 and £5 for 6 to 12 month olds, and under-6-months go free. One adult per family is free and extra adults are £2.50. Parking is free.",
          "In Guildford itself, Ninja Warrior UK on Thornberry Way has a Mini Ninjas soft play for ages 0 to 4. It costs £3.95, including one adult, opens from 9am on weekdays, and all sessions must be pre-booked. The council's PlayZone at The Hive in Park Barn is a carpeted soft play room with a mini ball pond. It has an under-2s-only session on Monday afternoons and a Relaxed Play session on Tuesdays from 9am to 11am, with reduced noise and light. PlayZone does not publish its prices.",
        ],
      },
      {
        heading: "Larger play: Specky's Pirate Ship at Guildford Spectrum",
        paragraphs: [
          "Specky's Pirate Ship is a four-storey frame with ball pools, a tube slide and a cargo net, for children aged 10 and under. Sessions last 50 minutes, and each adult can supervise up to three children. It can't currently be booked online, so book by phone (01483 443322) or through the app. Spectrum does not publish its soft play prices on its website. There are more than 1,000 free parking spaces.",
        ],
      },
      {
        heading: 'Out of town: Godalming',
        paragraphs: [
          "[Small+Mighty Family Club](/soft-play/guildford/small-mighty-family-club) on Godalming High Street, about five miles south, is the biggest play café nearby. It has six play areas, including a sensory zone for pre-walkers, a bistro, and room for 60 per session, for children under 6. Sessions are from £4.95 and open seven days a week, from 9am on weekdays and 9.30am at weekends. Book ahead: walk-ins are only taken if there is room. The nearest car park is South Street.",
          "Bears Little Play, also in Godalming, hires out soft play equipment for parties and events rather than running public sessions, so it is not a venue you can turn up to.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Giggleville's non-exclusive parties are £17 per child for 5 to 12 children, and exclusive weekend hire is £375 for up to 20 children, with a £100 non-refundable deposit. Gym Jams can be hired exclusively on Wednesday and Friday afternoons (3pm to 5pm) for £115, or at weekends for £185. Small+Mighty's shared parties start from £63 for up to 10 children, and exclusive hire starts from £490 for up to 28 children. Guildford Spectrum's soft play parties are for up to 30 children; ring for prices.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there soft play for babies near Guildford?',
        answer:
          "Yes. [Gym Jams](/soft-play/guildford/gym-jams-soft-play) in Normandy is for ages 0 to 3 only, at £6.75 for under-1s. [Giggleville](/soft-play/guildford/giggleville-soft-play-compton) in Compton is free for under-6-months and £5 for 6 to 12 months. PlayZone at The Hive in Park Barn runs an under-2s-only session on Monday afternoons.",
      },
      {
        question: 'Do I need to book soft play in Guildford?',
        answer:
          "Mostly, yes. Giggleville and Ninja Warrior UK's Mini Ninjas are pre-booked online. Gym Jams is booked by text, and Specky's Pirate Ship at Guildford Spectrum by phone or the app. [Small+Mighty](/soft-play/guildford/small-mighty-family-club) in Godalming takes walk-ins only if there is space.",
      },
      {
        question: 'What age is Specky’s Pirate Ship for?',
        answer:
          "Children aged 10 and under. Sessions last 50 minutes, and one adult can supervise up to three children.",
      },
      {
        question: 'Where can I have a soft play party near Guildford?',
        answer:
          "[Giggleville](/soft-play/guildford/giggleville-soft-play-compton) in Compton charges £17 per child for a shared party, or £375 for exclusive weekend hire for up to 20. [Gym Jams](/soft-play/guildford/gym-jams-soft-play) is £115 for weekday exclusive hire and £185 at weekends. [Small+Mighty](/soft-play/guildford/small-mighty-family-club) in Godalming has parties from £63.",
      },
      {
        question: 'Is there a quiet or SEN soft play session in Guildford?',
        answer:
          "PlayZone at The Hive in Park Barn runs Relaxed Play on Tuesdays from 9am to 11am, with reduced noise, light and capacity. [Small+Mighty](/soft-play/guildford/small-mighty-family-club) in Godalming has no dedicated SEN session, but asks families to get in touch about calmer times.",
      },
    ],
  },

  // ── Batch 9 (6 Dec 2026): Yeovil, Derby, Southampton (the brief's reserve towns) ──────────
  // Facts read from each venue's own website on 6 Dec 2026 unless the text says otherwise.
  // Where a venue's own site could not be read (Cubs Soft Play: 404; Tubby Bear's Play Zone:
  // domain now shows unrelated content; Infinity Parks Derby: prices not rendered; WonderWorld
  // Southampton, Blossoms play cafe, Natural Explorers Play Garden: no own site found; Oxygen
  // Derby: 403), the guide names it and its area only and says the details are not published.
  // Oxygen's socks rule and Toddler Play ages are as already verified in lib/blogPostsSocks.ts.
  // Distances are straight-line from the town centre (postcodes.io).

  yeovil: {
    verifiedOn: '2026-12-06',
    contentUpdated: '2026-12-06',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'bridport', label: 'Bridport' },
      { slug: 'dorchester', label: 'Dorchester' },
      { slug: 'taunton', label: 'Taunton' },
    ],
    sections: [
      {
        heading: 'Soft play in Yeovil: one centre in town, two in nearby villages',
        paragraphs: [
          "Yeovil itself has one soft play centre: [Mini Kingdom Soft Play](/soft-play/yeovil/mini-kingdom-soft-play) on Sea King Road, on the western edge of town about a mile from the centre. The other two places on this page are outside Yeovil. [Play Haven Soft Play](/soft-play/yeovil/play-haven-soft-play) is on Tail Mill Lane in Merriott, about seven miles west, and [Cubs Soft Play](/soft-play/yeovil/cubs-soft-play-ltd) is at Broadoak Park in Ilminster, about 13 miles west.",
          "Mini Kingdom and Play Haven both publish prices, hours and rules on their own websites. Cubs Soft Play's website was not working when we checked, so its prices and opening times are not published online; contact the centre before you go.",
        ],
      },
      {
        heading: 'Mini Kingdom, Yeovil: prices, ages and sessions',
        paragraphs: [
          "[Mini Kingdom Soft Play](/soft-play/yeovil/mini-kingdom-soft-play) prices tickets for under-2s and for children aged 2 to 10. On weekdays in term time it is £3.95 for under-2s, £7.95 for ages 2 to 10 and £2 per adult. At weekends, on bank holidays and in the school holidays it is £4.50, £9.50 and £2.50. Babies up to six months go free with an older sibling, and there is a sibling discount. Tickets are sold online.",
          "In term time the doors open at 9:30am and close at 3pm on Mondays and Tuesdays, and at 6pm Wednesday to Friday. At weekends and in the holidays there are three sessions: 9:30am to 12pm, 12:30pm to 3pm and 3:30pm to 6pm. The opening times on its contact page do not always match the sessions page, so check before a late visit.",
          "As well as the soft play frame, Mini Kingdom has a role-play area upstairs called Mini Play Town, laser tag for ages 5 and over, a café, and SEN sessions for ages 2 to 16. You can't bring your own food or drink. There is some parking at the front and side of the building, and street parking, which fills up quickly.",
        ],
      },
      {
        heading: 'Play Haven, Merriott: booked slots for ages 0 to 12',
        paragraphs: [
          "[Play Haven Soft Play](/soft-play/yeovil/play-haven-soft-play) is a dedicated play centre for children from birth to 12, with areas for toddlers and older children. Entry is £9.10 for ages 1 to 12, £4.60 for under-1s and £1.90 per adult, and babies up to six months are free. Two sibling tickets for ages 1 to 12 are £14.67, and term-time Tuesdays have a Bring a Buddy ticket for £12. A 6% booking fee is added to every price.",
          "You book a time slot, and bookings are non-refundable. Every day has slots from 9:30am to 12pm and 12:30pm to 3pm, and on Tuesdays, Thursdays, Fridays and Saturdays there is also a 3:30pm to 6pm slot. Socks must be worn at all times. You can't bring your own food, but drinks and snacks are on sale, and there is plenty of parking. On the first Thursday of every month, the 3:30pm to 6pm session is an SEN session, with reduced capacity and no announcements.",
        ],
      },
      {
        heading: 'Birthday parties: who publishes prices',
        paragraphs: [
          "Play Haven publishes full party prices. A party is exclusive hire of the whole centre for 2 hours 15 minutes, for 15 to 35 children. The self-catered Classic Party is £270 at weekends, £200 on term-time weekdays and £225 on weekdays in the school holidays. The Fully Catered Party is £16.50 per child, with a minimum of 20 children. An £80 non-refundable deposit is needed, the balance is due seven days before the party, and you pay for the minimum number booked even if fewer children come.",
          "Mini Kingdom offers a Royal Party, with a private party room, 2½ hours of soft play, food, a party host and a visit from Scorchy the Dragon, and a simpler Easy Peasy Party. It does not publish the prices on its website. Only one Royal Party is run per session. See [soft play parties](/soft-play-parties) for more ideas.",
        ],
      },
      {
        heading: 'Further afield',
        paragraphs: [
          "Bridport, about 15 miles south, has its own page: [soft play in Bridport](/soft-play/bridport). For toddler-friendly options across the country, see [toddler soft play](/toddler-soft-play).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there soft play in Yeovil?',
        answer:
          "Yes. [Mini Kingdom Soft Play](/soft-play/yeovil/mini-kingdom-soft-play) on Sea King Road is the soft play centre in Yeovil itself. [Play Haven Soft Play](/soft-play/yeovil/play-haven-soft-play) in Merriott (about seven miles) and [Cubs Soft Play](/soft-play/yeovil/cubs-soft-play-ltd) in Ilminster (about 13 miles) are nearby.",
      },
      {
        question: 'How much is soft play in Yeovil?',
        answer:
          "At Mini Kingdom, children aged 2 to 10 are £7.95 on term-time weekdays and £9.50 at weekends and in the holidays, under-2s are £3.95 or £4.50, and adults £2 or £2.50. At Play Haven in Merriott, ages 1 to 12 are £9.10, under-1s £4.60 and adults £1.90, plus a 6% booking fee.",
      },
      {
        question: 'Do I need to book soft play near Yeovil?',
        answer:
          "At Play Haven, yes: you book a time slot online, and bookings are non-refundable. Mini Kingdom sells tickets online, and at weekends and in the holidays it runs three fixed sessions (9:30am, 12:30pm and 3:30pm).",
      },
      {
        question: 'Where can I have a soft play party near Yeovil?',
        answer:
          "Play Haven in Merriott publishes its prices: exclusive hire for 15 to 35 children from £200 (term-time weekday, self-catered) to £270 (weekend), or £16.50 per child fully catered with a minimum of 20. Mini Kingdom in Yeovil runs Royal and Easy Peasy parties but does not publish prices.",
      },
      {
        question: 'Is there an SEN soft play session near Yeovil?',
        answer:
          "Yes. Play Haven in Merriott runs an SEN session on the first Thursday of every month from 3:30pm to 6pm, with reduced capacity and no announcements. Mini Kingdom in Yeovil also runs SEN sessions, for ages 2 to 16.",
      },
    ],
  },

  derby: {
    verifiedOn: '2026-12-06',
    contentUpdated: '2026-12-06',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'nottingham', label: 'Nottingham' },
      { slug: 'leicester', label: 'Leicester' },
      { slug: 'loughborough', label: 'Loughborough' },
      { slug: 'matlock', label: 'Matlock' },
    ],
    sections: [
      {
        heading: 'Soft play in Derby: what is in the city and what is further out',
        paragraphs: [
          "Derby's soft play is in three groups. In the city there are dedicated soft play centres: [Berzerk Active Play](/soft-play/derby/berzerk-active-play-derby) off Kingsway, [Fun Valley Derby](/soft-play/derby/fun-valley-derby) on Shaftesbury Street South, and Freddy's Play Kingdom, listed here as [Freddy & Friends](/soft-play/derby/freddy-friends), in Spondon. [Tubby Bear's Play Zone](/soft-play/derby/tubby-bear-s-play-zone) at Carrington Court and [Infinity Parks Derby](/soft-play/derby/infinity-parks-derby) at Riverlights are also in the city, but we could not read prices on either website, and Tubby Bear's web address no longer shows the venue. [Oxygen Derby](/soft-play/derby/oxygen-derby) at the Soccerdome is a trampoline park with a soft play area for under-5s.",
          "The rest of the list is outside Derby. [JANGALA SoftPlay](/soft-play/derby/jangala-softplay) is at Hilton, about seven miles south-west, and [The Play Village](/soft-play/derby/the-play-village-ashbourne) is in Ashbourne, about 12 miles north-west. Burton upon Trent, eight to ten miles south-west, has [Mill House Wacky Warehouse](/soft-play/derby/mill-house-wacky-warehouse) in Stretton and Play World at [Meadowside Leisure Centre](/soft-play/derby/meadowside-leisure-centre). [Blossoms play cafe](/soft-play/derby/blossoms-play-cafe) is in Kilburn, near Belper, about seven miles north, and [Natural Explorers Play Garden](/soft-play/derby/natural-explorers-play-garden) is in Mickleover; neither publishes its details online.",
        ],
      },
      {
        heading: "Derby's own centres side by side",
        paragraphs: [
          "[Berzerk Active Play](/soft-play/derby/berzerk-active-play-derby) has large play frames, a separate area for under-5s, and go-karts at an extra charge. It is for children aged 1 to 10. Booked online, it is £6.99 per child on term-time weekdays and £8.50 at weekends and in the school holidays, adults are £1, and under-1s are £1.50 or free with an older sibling. Walk-ins are usually accepted, subject to capacity, with a £1.50 surcharge. It is open every day from 9:30am to 6pm, except Tuesdays, when it closes at 5pm and runs a SEND session from 5pm to 7pm. It is card-only, and you can't bring in outside food.",
          "[Fun Valley Derby](/soft-play/derby/fun-valley-derby) has a junior play frame and a toddler frame. It is £6.25 for ages 0 to 3, £7.25 for ages 4 and over and £2 per adult, with under-1s free alongside a paying sibling and 20% off on term-time weekdays. It opens Tuesday to Sunday from 10am to 6pm, and on Mondays only in the holidays. Parking is free.",
          "Freddy's Play Kingdom in Spondon ([Freddy & Friends](/soft-play/derby/freddy-friends)) needs no booking and has no time limit, so you can stay all day. In term time it is £5.50 for ages 1 to 3, £6.50 for ages 4 and over, £2 for babies of 6 to 12 months, and 50p per adult; at weekends and in the holidays the child prices are £6 and £7. Under-6-months are free. There is a toddler area for 0 to 3s and a three-storey frame for older children, a café and free parking. Its website gives two different sets of weekday closing times, so ring before an afternoon visit.",
        ],
      },
      {
        heading: 'Hilton, Ashbourne and Burton',
        paragraphs: [
          "[JANGALA SoftPlay](/soft-play/derby/jangala-softplay) at Hilton has a jungle play frame for toddlers to 10s and its own soft play space for babies. Everyone, including adults and babies, needs a ticket, booked online in advance. Tickets start from £1.95, and an adult goes free when booked online with a child, but adult tickets bought on the door are charged. Everyone on the frame must wear socks, adults included, and Jangala does not sell them. Food and drink from home is not allowed. It does not publish its opening hours on its website.",
          "[The Play Village](/soft-play/derby/the-play-village-ashbourne) in Ashbourne is role play rather than soft play, best for toddlers to primary-school age, with a baby play area. Off-peak, a one-hour session is £6 per child and £1 per adult, and two hours £10; at weekends and in the holidays it is £9.95 per child and £1.95 per adult. Sessions are booked, and the doors close once a session starts. For more role play, see [role-play centres](/role-play-centres).",
          "In Burton, [Mill House Wacky Warehouse](/soft-play/derby/mill-house-wacky-warehouse) is £5 per child with adults and under-1s free, and runs Tots Club on term-time weekdays from 9am to 3pm for £3.50. It is open 9am to 7pm Monday to Thursday and to 8pm on Fridays and Saturdays, with last entry an hour before closing. Walk-ins are accepted, but booking is advised. Play World at [Meadowside Leisure Centre](/soft-play/derby/meadowside-leisure-centre) is for babies up to age 12, with toddler areas, and is booked online through Everyone Active; its casual prices are not published on its pages.",
        ],
      },
      {
        heading: 'Birthday parties: who publishes prices',
        paragraphs: [
          "Most Derby centres publish party prices. [Berzerk](/soft-play/derby/berzerk-active-play-derby) parties are from £12.95 per child on term-time weekdays and from £15.95 at weekends, for 10 to 26 children, with food, a party room and a host; private hire on Saturday evenings is £395 for up to 50. [Fun Valley](/soft-play/derby/fun-valley-derby) parties last 105 minutes and are £13.20 per child off-peak and £16.50 at peak times, with a £50 deposit. Freddy's Play Kingdom prices parties per group: £80 for the Budget Saver and £115 for the Classic, each for up to 10 children, up to £312.50 for exclusive VIP use for 25, with a £50 non-refundable deposit.",
          "Outside the city, [JANGALA](/soft-play/derby/jangala-softplay) parties are £14.95 per child for 10 to 25 children, with a weekday toddler birthday for 4s and under at £10 per child. [Mill House Wacky Warehouse](/soft-play/derby/mill-house-wacky-warehouse) parties are £12 per child for groups of eight or more. [The Play Village](/soft-play/derby/the-play-village-ashbourne) is £295 for up to 15 children, or £695 for the whole venue for up to 30. See [soft play parties](/soft-play-parties) for more.",
        ],
      },
      {
        heading: 'Trampoline park soft play',
        paragraphs: [
          "[Oxygen Derby](/soft-play/derby/oxygen-derby) is a trampoline park with a soft play area for under-5s and Toddler Play sessions for ages 0 to 5. Only Oxygen-branded grip socks may be worn on the equipment; they cost £3 at reception and can be reused. Oxygen's website could not be read when we checked, so confirm session times and prices when you book. For more, see [trampoline parks](/trampoline-parks).",
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Derby?',
        answer:
          "In the city, Freddy's Play Kingdom in Spondon ([Freddy & Friends](/soft-play/derby/freddy-friends)) is £5.50 for ages 1 to 3 and £6.50 for ages 4 and over in term time, with adults 50p and no time limit. [Fun Valley Derby](/soft-play/derby/fun-valley-derby) is £6.25 and £7.25, with 20% off on term-time weekdays. Mill House Wacky Warehouse in Burton is £5 per child with adults free.",
      },
      {
        question: 'Do I need to book soft play in Derby?',
        answer:
          "Not at Freddy's Play Kingdom, which has no booking and no time limit. Berzerk recommends booking online, and walk-ins pay a £1.50 surcharge. JANGALA at Hilton asks everyone to book in advance online, and The Play Village in Ashbourne runs booked sessions.",
      },
      {
        question: 'Which Derby soft play is best for toddlers?',
        answer:
          "Freddy's Play Kingdom has a separate 0 to 3 area, Fun Valley Derby has a toddler frame, and Berzerk has a separate area for under-5s. Oxygen Derby runs Toddler Play sessions for ages 0 to 5. Mill House Wacky Warehouse in Burton has Tots Club on term-time weekdays for £3.50.",
      },
      {
        question: 'How much is a soft play party in Derby?',
        answer:
          "Berzerk is from £12.95 per child on term-time weekdays and from £15.95 at weekends (10 to 26 children). Fun Valley is £13.20 per child off-peak and £16.50 at peak times. Freddy's Play Kingdom has group prices from £80 for up to 10 children. JANGALA at Hilton is £14.95 per child.",
      },
      {
        question: 'Is there an SEN soft play session in Derby?',
        answer:
          "Yes. [Berzerk Active Play](/soft-play/derby/berzerk-active-play-derby) runs a SEND session on Tuesdays from 5pm to 7pm, after it closes to the public at 5pm.",
      },
    ],
  },

  southampton: {
    verifiedOn: '2026-12-06',
    contentUpdated: '2026-12-06',
    keepGeneratedTitle: true,
    nearbyHubs: [
      { slug: 'winchester', label: 'Winchester' },
      { slug: 'portsmouth', label: 'Portsmouth' },
      { slug: 'bournemouth', label: 'Bournemouth' },
      { slug: 'salisbury', label: 'Salisbury' },
    ],
    sections: [
      {
        heading: 'Soft play in Southampton: walk-in centres and booked sessions',
        paragraphs: [
          "Southampton's main walk-in soft play is [Monkey Bizness](/soft-play/southampton/monkey-bizness-southampton) on Empress Road, about a mile north of the centre, where no booking is needed. East of the city, [Jumpin' Jax](/soft-play/southampton/jumpin-jax-soft-play-and-party) is in Sholing, and [WonderWorld Soft Play](/soft-play/southampton/wonderworld-soft-play-and-kids-group-party-venue-southampton) is at Antelope Park on Bursledon Road. Neither publishes its prices online. [Inflatazone](/soft-play/southampton/inflatazone-indoor-soft-play-centre-and-inflatable-zone) at Testlands Wellbeing Hub in Nursling only opens during half terms.",
          "The other centres are outside the city, and we list them separately. [Play Shack](/soft-play/southampton/play-shack) is in Hedge End, about 4½ miles east, [Kids2Day](/soft-play/southampton/kids2day-ltd) is in Chandler's Ford, about five miles north, and [The Adventure Barn](/soft-play/southampton/the-adventure-barn) is at Marwell Resort, about eight miles north-east. Applemore PlayZone at [Applemore Health & Leisure](/soft-play/southampton/applemore-health-and-leisure) is across Southampton Water in Dibden, near Hythe.",
        ],
      },
      {
        heading: 'Monkey Bizness: prices and rules',
        paragraphs: [
          "[Monkey Bizness](/soft-play/southampton/monkey-bizness-southampton) is for children up to 12, with a height limit of 5ft 2in. Off-peak, it is £6.95 for ages 1 to 3, £7.95 for ages 4 and over, £3.95 for babies of 9 to 11 months and £2.50 per adult; under-9-months are free. At peak times (weekends, school and bank holidays, and teacher training days) children's prices rise to £9.95 and £10.95, and babies to £4.95. A visit is two hours of play, and last entry is an hour before closing.",
          "Walk-ins are welcome. On term-time weekdays, toddler mornings are £5.95 per child if you arrive before 10am. Children and adults on the equipment must wear socks, which are sold at reception. You can't bring your own food or drink. It is card-only, and its car park is first come, first served.",
        ],
      },
      {
        heading: 'Hedge End, Chandler’s Ford and Marwell',
        paragraphs: [
          "[Play Shack](/soft-play/southampton/play-shack) in Hedge End needs no booking. Off-peak (term-time weekdays) it is £5.95 for ages 1 to 3, £7.95 for ages 4 to 12 and £2.75 for under-1s, who are free alongside a full-paying sibling; at weekends and in the holidays each is £1 more. Adults are £1.50. It is for children up to 12, has an area just for 3s and under, and has free parking. It is open 9:30am to 5:30pm Monday to Thursday and to 6pm Friday to Sunday, and play may be limited to 90 minutes when busy.",
          "[Kids2Day](/soft-play/southampton/kids2day-ltd) in Chandler's Ford is open daily from 10am to 6pm. Off-peak, it is £7.50 for ages 1 to 3 and £9.50 for ages 4 to 12; at peak times it is £8.50 and £10.50. Babies of 9 to 11 months and adults are £2.50. Tickets are sold online, and visits are up to 90 minutes when busy.",
          "[The Adventure Barn](/soft-play/southampton/the-adventure-barn) at Marwell Resort is a soft play centre for children up to 10, with an outdoor adventure zone. Children aged 4 and under are £6.95, ages 5 and over £7.95 and non-walkers £2.95 (free with a full-paying child), and adults go free. Play is limited to 90 minutes. It is open 9:30am to 6:30pm, with last entry at 5pm, except on term-time Tuesdays, when it closes at 3:30pm. On term-time weekday mornings until 1pm, a toddler session for 4s and under is £5.50 including a drink and a biscuit.",
        ],
      },
      {
        heading: 'Leisure centre and inflatable sessions',
        paragraphs: [
          "Applemore PlayZone at [Applemore Health & Leisure](/soft-play/southampton/applemore-health-and-leisure) in Dibden is for babies up to age 12, with areas for babies, toddlers and children 6 and over. At peak times, weekends and in the school holidays, it runs fixed 75-minute sessions, and pre-booking is strongly advised. On Tuesdays, 9am to 10:15am is an SEN-only session. Its prices are not published online, so ask reception.",
          "[Inflatazone](/soft-play/southampton/inflatazone-indoor-soft-play-centre-and-inflatable-zone) at Testlands is an inflatable play centre with soft play for younger children. It only opens during half terms, so check its events page for dates. Sessions are 1 hour 45 minutes, children aged 0 to 4 must stay in the Early Years area, and socks must be worn on the inflatables.",
        ],
      },
      {
        heading: 'Birthday parties: who publishes prices',
        paragraphs: [
          "[Play Shack](/soft-play/southampton/play-shack) is £13.95 per child for its Classic Party, for at least 10 children, and £17.95 for a laser tag party, for 12 to 20 children on Fridays to Sundays. [Monkey Bizness](/soft-play/southampton/monkey-bizness-southampton) parties are for at least 12 children, from £12.95 per child off-peak and £14.95 at peak times, and exclusive evening hire is £325 off-peak or £395 at peak times. [The Adventure Barn](/soft-play/southampton/the-adventure-barn) runs weekend parties at £12.95 per child for 10 to 20 children. [Kids2Day](/soft-play/southampton/kids2day-ltd) is £16.50 per child, for at least 12 children. [Inflatazone](/soft-play/southampton/inflatazone-indoor-soft-play-centre-and-inflatable-zone) parties are £250, from 5pm to 7pm, during half terms only.",
          "If you want the party to come to you, Hampshire's Funky Playbus is a mobile soft play bus for hire, for ages 2 to 8, at £180 for an hour for up to 16 children. See [soft play parties](/soft-play-parties) for more.",
        ],
      },
      {
        heading: 'For older children',
        paragraphs: [
          "[Ninja Warrior UK Adventure](/soft-play/southampton/ninja-warrior-uk-adventure-southampton) next to Antelope Park is not soft play. It is an obstacle and activity park for ages 4 and over, with an hour from £15, and children under 3 are not allowed in during Ninja sessions. For trampolining, see [trampoline parks](/trampoline-parks).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to book soft play in Southampton?',
        answer:
          "Not at [Monkey Bizness](/soft-play/southampton/monkey-bizness-southampton) on Empress Road or at [Play Shack](/soft-play/southampton/play-shack) in Hedge End, where you walk in and pay at the door. Kids2Day in Chandler's Ford sells tickets online, and Applemore PlayZone strongly advises pre-booking at weekends and in the holidays.",
      },
      {
        question: 'What is the cheapest soft play near Southampton?',
        answer:
          "[Play Shack](/soft-play/southampton/play-shack) in Hedge End is £5.95 for ages 1 to 3 and £7.95 for ages 4 to 12 on term-time weekdays, with adults £1.50. At [The Adventure Barn](/soft-play/southampton/the-adventure-barn) at Marwell, adults go free, and children are £6.95 (4 and under) or £7.95.",
      },
      {
        question: 'Is there a toddler session in Southampton?',
        answer:
          "Yes. Monkey Bizness runs term-time toddler mornings on weekdays at £5.95 per child if you arrive before 10am, and The Adventure Barn at Marwell has a term-time toddler session for 4s and under at £5.50 until 1pm, including a drink and a biscuit. Play Shack has a play area just for 3s and under.",
      },
      {
        question: 'How much is a soft play party in Southampton?',
        answer:
          "Monkey Bizness is from £12.95 per child off-peak (minimum 12). Play Shack's Classic Party is £13.95 per child (minimum 10). The Adventure Barn is £12.95 per child for 10 to 20 at weekends, and Kids2Day £16.50 per child (minimum 12).",
      },
      {
        question: 'Is there an SEN soft play session near Southampton?',
        answer:
          "Yes. Applemore PlayZone at [Applemore Health & Leisure](/soft-play/southampton/applemore-health-and-leisure) in Dibden runs an SEN-only session every Tuesday from 9am to 10:15am.",
      },
    ],
  },
  colchester: {
    // Colchester verified guide, written 8 December 2026. Only 4 of the 19 rows filed
    // under Colchester in venuesByTown.json are actually in Colchester (CO1-CO6):
    // AirHop, Go Bananas, Jungle Adventure and Kidz Fun Place. The other 15 rows are
    // in Chelmsford (AirHop Chelmsford, Mace Playce, Mace Playce City Centre), Braintree
    // (Crazy Kids, Namco Funscape, Partyman World of Play), Clacton (Amazing Activities,
    // Clacton Pier, Discovery Bay, Playpalz), Halstead, Manningtree (Craft Nurseries Play
    // Barn, Manningtree Sports Centre), Tiptree and Sudbury (Rainbow Fun) — named in
    // their real towns below, never as Colchester venues. towns.json says the hub lists
    // 11 venues, avg rating 4.1; the export has 19 rows.
    // Prices verified from own sites 8 December 2026: Go Bananas, AirHop, Kidz Fun Place.
    // Jungle Adventure's own site is JavaScript-driven and its prices could not be read
    // directly: its figures below are third-party-reported (kidify.co.uk and Counting to
    // Ten, Jan 2026, agree and both cite jungleadventure.co.uk/day.htm) and are labelled
    // as such in the text. Its hours (9.30am-5.30pm daily) are likewise third-party-reported.
    // Play Den at Clip 'n Climb Colchester (Northern Gateway, CO4 5UP, opened 25 April
    // 2026) is a real soft play centre MISSING from the data — see [VERIFY] below — so
    // it is not named in this guide; the guide must be updated once it is added.
    // Kidz Fun Place is NOT named at its data-row address: its own site puts the soft
    // play centre at 1 Scheregate, CO2 7AS (phone 01206 615530), while the data row says
    // Scout Hut, 296 Shrub End Rd, CO3 4RL (phone 01206 615525) — that is its after-school
    // club setting. Guide uses the own-site address; see [VERIFY].
    // Go Bananas' own admission page repeats its price block three times with two
    // different sets: twice at £5.95/£8.95/£11.95 and once at £4.95/£7.95/£10.95 (the
    // lower set matches third-party listings from Jan 2026, so the higher set is taken
    // as current). See [VERIFY].
    // Leisure World Colchester runs tots soft play sessions (ages 1-5, £3.00 on its
    // ticket portal) but it is a leisure-centre session, not a dedicated centre, and it
    // is not in the data — see [VERIFY], not named below. Jungle Tumble at Colchester
    // Zoo is likewise zoo-gated soft play, not named below.
    // The blog post 'best-soft-play-in-colchester' (lib/blogPosts.ts line 535) exists
    // and should be removed with a 301 to /soft-play/colchester: it promotes Rainbow Fun
    // (Sudbury), Mace Playce (Chelmsford) and Partyman World of Play (Braintree) as
    // Colchester's best, all wrong-town venues.
    // No Chelmsford hub exists in towns.json, so Chelmsford is named unlinked in the text.
    verifiedOn: '8 December 2026',
    contentUpdated: '2026-12-08',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'ipswich', label: 'Ipswich' },
      { slug: 'harwich', label: 'Harwich' },
      { slug: 'cambridge', label: 'Cambridge' },
      { slug: 'norwich', label: 'Norwich' },
    ],
    sections: [
      { heading: 'Soft play in Colchester: where it is', paragraphs: [
        "Only four of the venues on the Colchester hub page are actually in Colchester itself — the rest are in Chelmsford, Clacton, Braintree and other nearby towns, and are named in their real towns below. The two biggest sit side by side at the Cowdray Centre on Cowdray Avenue (CO1 1BX), just south of the town centre. [AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) at 21 Mason Road is the city's trampoline park, rated 4.4 from 1,018 Google reviews, with wall-to-wall trampolines, a giant airbag, AR trampolines and an arcade. Next door, [Go Bananas](/soft-play/colchester/go-bananas) at 9 & 10 Mason Road is the dedicated soft play centre for ages 0 to 12, rated 3.9 from 233 Google reviews, with the Tiny Town area for ages 4 and under and the Aztec Adventure frame — including a 6-metre climbing wall — for older children.",
        "[Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) is out at Stanway Retail Park on Peartree Road (CO3 0LE), on the western edge of the city, rated 3.3 from 165 Google reviews. It is a family-run centre with a four-level jungle-themed frame, a toddler jungle for ages 0 to 4, and a role-play village that runs on weekday mornings in term time. [Kidz Fun Place](/soft-play/colchester/kidz-fun-place) is a smaller, childcare-run soft play and party centre at 1 Scheregate (CO2 7AS), south of the town centre, designed for babies, toddlers and preschool children, with a small designated baby area full of press-button toys.",
        "Venues filed under Colchester that belong elsewhere include AirHop Chelmsford and Mace Playce in Chelmsford, Partyman World of Play and Crazy Kids in Braintree, Discovery Bay at Clacton Pier, and Rainbow Fun in Sudbury. Heading north? See [soft play in Ipswich](/soft-play/ipswich) or [soft play in Harwich](/soft-play/harwich).",
      ] },
      { heading: 'Prices: what soft play costs in Colchester', paragraphs: [
        "The cheapest published child price in Colchester is [Kidz Fun Place](/soft-play/colchester/kidz-fun-place) at £6.00 for a one-hour soft play session, or £10.00 for two hours, with Stay and Play planned sessions at £7.00. It is a weekday-only, session-based centre aimed at babies, toddlers and preschool children, so it suits the youngest visitors rather than a full family day out. Prices below are as published on each venue's own website on 8 December 2026, except where labelled third-party; check before you travel.",
        "[Go Bananas](/soft-play/colchester/go-bananas) charges 0 to 5 months free, 6 to 11 months £5.95, 1 to 4 years £8.95, 5 to 12 years £11.95, and adults and spectators £3.00. No pre-booking is needed for normal admission, and sessions may be limited to 2 hours when the centre is busy. It is open Monday to Saturday 9.30am to 6.30pm and Sunday 10am to 6pm, with last entry 45 minutes before closing.",
        "[Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) publishes no prices that could be read directly from its own website on 8 December 2026, as the site is JavaScript-driven. Third-party listings that cite its own pricing page (kidify.co.uk and Counting to Ten) agree on under-1s £5.00, ages 1 to 4 £8.99, ages 5 and over £9.99, and adults £3.50, with discounted loyalty membership rates. Its hours are likewise third-party-reported as 9.30am to 5.30pm daily, and visits are booked online in sessions.",
        "At [AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park), Open Jump is £14.95 per person for 60 minutes and £18.95 for 90 minutes, for ages 4 and over, and booking in advance is recommended. Its Toddler Takeover sessions for ages 1 to 6 are from £9.45 per child including one free adult (£8.95 at peak), and Family Takeover sessions are £11.00. Term-time hours are Monday 10am to 7pm, Tuesday to Thursday 3.30pm to 7pm, Friday 10am to 8pm, Saturday 9am to 8pm and Sunday 9am to 6pm, with longer hours in school and public holidays.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Kidz Fun Place](/soft-play/colchester/kidz-fun-place) is built entirely around the youngest children: its soft play is designed for babies, toddlers and preschool children, with a small designated baby area full of press-button toys and a stay and play facility for meeting other parents. Sessions are £6.00 for one hour or £10.00 for two hours, and it is open Monday to Friday, 8am to 5pm — it does not open at weekends, so plan a weekday visit.",
        "[Go Bananas](/soft-play/colchester/go-bananas) has Tiny Town, a separate area for ages 4 and under, and charges 6 to 11 months £5.95 and 1 to 4 years £8.95, with under-5-months free. [Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) has its own toddler jungle for ages 0 to 4, plus a role-play village open from 9.30am to 2pm on weekdays in term time, and weekday activities such as Hartbeeps and baby ballet.",
        "[AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) runs Toddler Takeover sessions for ages 1 to 6, from £9.45 per child including one free adult, with sensory toys, ride-ons and bubble time, and Family Takeover sessions at £11.00 that lower the usual age limit from 4 years to 1 year so the whole family can jump together. Toddler Takeover runs 9am to 10am on the timetable.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Go Bananas](/soft-play/colchester/go-bananas) is the party specialist in Colchester, with the widest range of published packages. Daytime parties last 2 hours with a hot meal, a dedicated host, a private party room, free adult admission and unlimited squash and water, with a minimum charge for 10 children: the Go Bananas Party is £13.95 per child (ages 2 to 12, maximum 30), the Mini Disco Party £14.95 (ages 3 to 5, maximum 15), the Superstar Dance Party £15.95 (ages 4 to 12, maximum 25), the Neon Glow Party £16.95 (ages 5 to 12, maximum 25) and the Adventure Climber Party £17.95 (ages 6 to 12, maximum 10). Evening exclusive-hire parties include the Ultimate Nerf Battle Party at £24.95 per child and the Adventure Party at a £350 minimum for up to 40 children.",
        "[AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) runs five party types: Toddler Takeover parties at £14.45 per person, Essential parties from £16.95 per person, Premium 60 from £19.95, Premium 90 from £22.95 and Ultimate parties from £26.95, all including grip socks, food and drinks, with a dedicated host and party area.",
        "[Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) offers two party packages, Standard and Premium Jungle Play Party, each with a dedicated host and a jungle-themed party room, plus a Fun, Games and Disco add-on — but it does not publish party prices on its website, so ask for a quote. [Kidz Fun Place](/soft-play/colchester/kidz-fun-place) offers three party packages (Fun, Sparkle and Wow) and books one party at a time, giving the birthday child the whole premises for three hours, but it does not publish party prices either, so contact them directly.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "[AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) is the only Colchester venue with published SEN sessions. Its SEN sessions are quieter, capped sessions with no music, softer lighting and reduced noise, priced at £12.45, and the timetable shows them running on Mondays from 6pm to 7pm. Its Toddler Takeover sessions for ages 1 to 6 are also a calmer, capped alternative.",
        "No SEN or quiet sessions are published by [Go Bananas](/soft-play/colchester/go-bananas), [Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) or [Kidz Fun Place](/soft-play/colchester/kidz-fun-place). Jungle Adventure is listed by one directory as having SEN-friendly provision, but no session times are published, so ask them directly before travelling. If your child needs a quieter visit, term-time weekday mornings are generally the calmest time at all of these venues.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Colchester has one trampoline park. [AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) on Mason Road has wall-to-wall trampolines, a giant airbag, AR trampolines and reaction walls, plus an arcade and café. Open Jump is £14.95 per person for 60 minutes and £18.95 for 90 minutes, for ages 4 and over. On Friday and Saturday evenings its After Dark sessions turn the park into a glow-in-the-dark party aimed at teens, and it is open until 8pm on both days.",
        "The dedicated soft play centres top out young: [Go Bananas](/soft-play/colchester/go-bananas) is for ages 0 to 12, [Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) is for under-12s, and [Kidz Fun Place](/soft-play/colchester/kidz-fun-place) is designed for babies, toddlers and preschool children. Go Bananas is the best of the three for older children, with the Aztec Adventure frame, a 6-metre climbing wall and evening party packages for ages up to 17. For children over 12, AirHop is the realistic option in Colchester itself.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Colchester?',
        answer:
          "The cheapest published child price is [Kidz Fun Place](/soft-play/colchester/kidz-fun-place) at £6.00 for a one-hour soft play session, or £10.00 for two hours — but it is weekday-only and aimed at babies, toddlers and preschool children. Next is [Go Bananas](/soft-play/colchester/go-bananas) at £8.95 for ages 1 to 4 and £11.95 for ages 5 to 12, with under-5-months free and adults £3.00. [Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) is £8.99 for ages 1 to 4 and £9.99 for ages 5 and over according to third-party listings citing its own pricing page, and under-1s are £5.00. [AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) is the dearest at £14.95 for a 60-minute Open Jump, though its Toddler Takeover is from £9.45 including one free adult.",
      },
      {
        question: 'Where is the best soft play for toddlers in Colchester?',
        answer:
          "[Kidz Fun Place](/soft-play/colchester/kidz-fun-place) is built entirely for babies, toddlers and preschool children, with a dedicated baby area and stay and play sessions at £6.00 for one hour — but it is open Monday to Friday only. [Go Bananas](/soft-play/colchester/go-bananas) has Tiny Town, a separate area for ages 4 and under, at £5.95 for 6 to 11 months and £8.95 for 1 to 4 years. [Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) has a toddler jungle for ages 0 to 4 and a role-play village on weekday mornings in term time. [AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) runs Toddler Takeover sessions for ages 1 to 6 from £9.45 per child including one free adult.",
      },
      {
        question: 'Can I book a birthday party at soft play in Colchester?',
        answer:
          "Yes. [Go Bananas](/soft-play/colchester/go-bananas) has the widest choice, with daytime parties from £13.95 per child for ages 2 to 12, including a hot meal, a dedicated host and a private party room, with a minimum of 10 children. [AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) runs parties from £16.95 per person, with toddler parties at £14.45 per person. [Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) offers Standard and Premium Jungle Play parties but does not publish prices, and [Kidz Fun Place](/soft-play/colchester/kidz-fun-place) offers three party packages with exclusive use of the whole premises for three hours, again with no published prices — ask both directly.",
      },
      {
        question: 'Is there SEN-friendly soft play in Colchester?',
        answer:
          "[AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) is the only Colchester venue with published SEN sessions: quieter, capped sessions with no music, softer lighting and reduced noise, priced at £12.45, running on Mondays from 6pm to 7pm on its timetable. Its Toddler Takeover sessions for ages 1 to 6 are also a calmer, capped alternative. No SEN or quiet sessions are published by Go Bananas, Jungle Adventure or Kidz Fun Place, so ask them directly before travelling, and note that term-time weekday mornings are generally the quietest time to visit.",
      },
      {
        question: 'Is there a trampoline park in Colchester?',
        answer:
          "Yes. [AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) at 21 Mason Road, Cowdray Centre (CO1 1BX), has wall-to-wall trampolines, a giant airbag, AR trampolines and reaction walls, plus an arcade and café. Open Jump is £14.95 per person for 60 minutes and £18.95 for 90 minutes, for ages 4 and over. It is open Monday 10am to 7pm, Tuesday to Thursday 3.30pm to 7pm, Friday 10am to 8pm, Saturday 9am to 8pm and Sunday 9am to 6pm in term time, with longer hours in school holidays. Friday and Saturday evenings run After Dark glow-in-the-dark sessions for teens.",
      },
      {
        question: 'What soft play in Colchester is open latest?',
        answer:
          "[AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) is open latest overall, until 8pm on Fridays and Saturdays in term time. Of the dedicated soft play centres, [Go Bananas](/soft-play/colchester/go-bananas) stays open latest, until 6.30pm Monday to Saturday and 6pm on Sundays, with last entry 45 minutes before closing. [Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) closes at 5.30pm daily, and [Kidz Fun Place](/soft-play/colchester/kidz-fun-place) closes at 5pm on weekdays and does not open at weekends.",
      },
      {
        question: 'Is there soft play near Colchester town centre?',
        answer:
          "Yes. [Go Bananas](/soft-play/colchester/go-bananas) and [AirHop Adventure & Trampoline Park Colchester](/soft-play/colchester/airhop-adventure-trampoline-park) are both at the Cowdray Centre on Cowdray Avenue (CO1 1BX), just south of the town centre — Go Bananas at 9 & 10 Mason Road and AirHop at 21 Mason Road. [Kidz Fun Place](/soft-play/colchester/kidz-fun-place) is at 1 Scheregate (CO2 7AS), also south of the centre. [Jungle Adventure Ltd](/soft-play/colchester/jungle-adventure-ltd) is further out, at Stanway Retail Park on Peartree Road (CO3 0LE) on the western edge of the city.",
      },
    ],
  },
  aberdeen: {
    // Aberdeen verified guide, written 8 December 2026 from each venue's own website.
    // Data holds 15 rows; towns.json says the hub lists 10 venues (avg rating 4.4).
    // Only 9 rows are genuine Aberdeen: AirHop, Codona's, Smuggler's Cove, Fuzzy Ed's,
    // Innoflate, Osmans, The Den & The Glen, Wynford Farm Park, and Queens Links Leisure
    // Park (a leisure-park complex containing Codona's, not a soft play centre itself).
    // Named in their real towns, never as Aberdeen venues: BECS Inclusive Soft Play
    // Centre (Inverurie, AB51 4FS), Hoodles Playbarn (Oldmeldrum, AB51 0BB), Playtown
    // Inverurie (AB51 3XQ) and Skyline Trampoline Park (Inverurie, AB51 5QW) — all AB51.
    // BECS is the area's inclusive/SEN specialist (4.9 from 33 reviews) and is named
    // below only as the Inverurie option for SEN families.
    // NOT named: Daisy Play Softplay — a mobile soft play hire business (ball pits and
    // slides for weddings and events), not a fixed centre, and its August 2026 posts say
    // the business may be up for sale. The Wee Gym — THE WEE GYM LTD (SC736918) is
    // dissolved and no evidence was found that its planned Union Street centre ever opened.
    // Prices verified from own sites 8 December 2026: Fuzzy Ed's, The Den & The Glen,
    // AirHop, Innoflate. Smuggler's Cove publishes no standalone entry price on its own
    // site in fetchable text — its £5–£7 height-based prices below are from Kidify, a
    // third-party listing sourced from codonad.com/info, and are labelled as such.
    // Wynford Farm Park publishes no entry price on its own site as fetched 8 December
    // 2026 (its pricing page shows no figures; tickets go through a booking widget), and
    // third-party figures conflict (£6.45 / £9.95 / £13.95), so no Wynford price is given.
    // Osmans publishes no entry price on its own site; the £3 weekday / £5 weekend
    // figure below is user-reported on a third-party site, labelled as such.
    // Fuzzy Ed's is rated only 3.5 from 2 Google reviews — thin evidence, noted in text.
    // Innoflate hours conflict between its own pages (FAQ says Friday 1pm–8pm, sessions
    // page says Friday 1pm–6pm); the guide uses the FAQ hours and flags it [VERIFY].
    // Osmans hours conflict (own social pages say daily 10am–6pm; a third-party listing
    // says closed Monday–Tuesday); the guide uses the own-site figure and flags it.
    // The blog post 'best-soft-play-in-aberdeen' exists (lib/blogPosts.ts:986) and names
    // BECS of Inverurie as the best-reviewed venue — remove it with a 301 to
    // /soft-play/aberdeen.
    verifiedOn: '8 December 2026',
    contentUpdated: '2026-12-08',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'dundee', label: 'Dundee' },
      { slug: 'perth', label: 'Perth' },
      { slug: 'inverness', label: 'Inverness' },
      { slug: 'edinburgh', label: 'Edinburgh' },
    ],
    sections: [
      { heading: 'Soft play in Aberdeen: where it is', paragraphs: [
        "Aberdeen's soft play is split between the beach, the city centre and the outskirts, and the beach is where most of it sits. [Codona's](/soft-play/aberdeen/codona-s-aberdeen) on Beach Boulevard (AB24 5ED) is the big seafront amusement park, rated 4.0 from 3,173 Google reviews, and inside it [Smuggler's Cove](/soft-play/aberdeen/smuggler-s-cove-aberdeen), rated 4.1 from 126 reviews, is the award-winning indoor and outdoor adventure play area with huge soft play, slides, bridges and ropes, a dedicated 'Little Nippers' toddler area and a 'Smugglers Street' role-play village with a shop, vets, cinema, pizza restaurant, fire station and Starbucks cafe. Next door on the Esplanade is [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) at 1A Beach Esplanade (AB24 5NS), Scotland's first indoor inflatable theme park, rated 4.1 from 366 reviews. Both sit within [Queens Links Leisure Park](/soft-play/aberdeen/queens-links-leisure-park-aberdeen) on Links Road (AB24 5EN), rated 4.2 from 3,344 reviews — a leisure park of cinema, bowling, restaurants and rides rather than a soft play centre itself, open 9am to 11pm daily.",
        "The cheapest dedicated soft play in the city is [Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) at Toby Carvery Cocket Hat on North Anderson Drive (AB15 6DW), in the west end. It is a soft play kingdom with ball pits, climbing walls and slides for ages 0 to 12, with an under-5s area and a baby area, open 11am to 7pm every day. It is rated only 3.5, but from just 2 Google reviews, so treat that score with caution. In the city centre itself, [Osmans](/soft-play/aberdeen/osmans) at 262 George Street (AB25 1HN), rated 4.6 from 99 reviews, is a Turkish cafe with a giant soft play and role-play area for children up to 8, plus ceramics painting and a UV neon paint splatter room, and messy play mornings on Mondays and Thursdays.",
        "Out of the centre, [The Den & The Glen](/soft-play/aberdeen/the-den-the-glen-aberdeen) on South Deeside Road, Maryculter (AB12 5FT), rated 4.4 from 1,106 reviews, pairs an indoor soft play den with the Glen, 28 acres of outdoor storybook trails — pay for the Glen and entry to the Den is free. It is open 9.30am to 5.30pm, seven days a week, with last entry at 4pm and no booking needed. [Wynford Farm Park](/soft-play/aberdeen/wynford-farm-park-aberdeen) at Kingswells (AB15 8RQ), rated 4.5 from 1,304 reviews, is the north-east's biggest all-weather family day out: farm animals, an indoor PlayBarn with a huge soft play frame, ball pit and under-3s area, and an indoor role-play village. It is open Wednesday to Sunday, 10am to 5pm in term time, and seven days a week in school holidays — book online, as it regularly sells out. South of the city, [AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) on Craigshaw Road, West Tullos (AB12 3AP), rated 4.5 from 889 reviews, is the trampoline park with its own soft play for ages 6 and under. Heading south? See [soft play in Dundee](/soft-play/dundee).",
      ] },
      { heading: 'Prices: what soft play costs in Aberdeen', paragraphs: [
        "The cheapest soft play in Aberdeen is [Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) at Toby Carvery Cocket Hat, from £4.95 per child for ages 0 to 12, open 11am to 7pm daily. Prices below are as published on each venue's own website on 8 December 2026, except where labelled third-party; check before you travel.",
        "[The Den & The Glen](/soft-play/aberdeen/the-den-the-glen-aberdeen) charges £6.45 for ages 1 to 14 in the Den, with 6 to 11 month olds at £2, under-6-month-olds free and adults free. The Glen charges the same for children, but adults pay £6.45 too — and paying for the Glen gets you free entry to the Den. There is no booking: just turn up before the 4pm last entry.",
        "[Smuggler's Cove](/soft-play/aberdeen/smuggler-s-cove-aberdeen) does not publish a standalone entry price on its own website in fetchable text. A third-party listing (Kidify, sourced from Codona's own prices page) gives height-based prices for unlimited play: under 30 inches, £5 off-peak and £6 at peak; over 30 inches, £6 off-peak and £7 at peak, with off-peak Monday to Thursday 10am to 5pm and Friday 10am to 3pm, and peak Friday 3pm to Sunday 6pm plus school holidays. Children under 9 months go free with a paying older sibling. No booking is required, and it is open Monday to Friday 10am to 5pm and Saturday and Sunday 10am to 6pm. Codona's also sells an Indoor Fully Loaded deal at £24.99 per person online (£29.99 at the venue) covering bowling, Congo indoor golf, two goes at Smuggler's Cove, laser tag or karting, and food.",
        "[AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) charges £5.95 per person for a 60-minute soft play session for ages 6 and under, with adults free to supervise. Its Open Jump sessions for ages 4 and over start at £15.45 for 60 minutes, £19.45 for 90 minutes and £21.45 for 120 minutes, and Family Takeover sessions (ages 1 and over) start at £9.60 for ages 1 to 3 with one adult and one child. [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) is the priciest per visit: Open Bounce is £14.95 for 60 minutes or £17.95 for 90 minutes, with one supervising adult free for children aged 0 to 5, and bounce socks cost £2.75. Its toddler-only Innotots hour is £9.95 including a supervising adult, and its Relaxed ASN session is £9.95. [Osmans](/soft-play/aberdeen/osmans) publishes no entry price on its own website; user reports on a third-party site put soft play at £3 on weekdays and £5 at weekends — ask them directly before you go. [Wynford Farm Park](/soft-play/aberdeen/wynford-farm-park-aberdeen) also publishes no entry price on its own site as fetched on 8 December 2026, and third-party figures disagree, so no price is given here — check its booking page before travelling.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) is the best set up for the very youngest: its soft play is for ages 6 and under at £5.95 for 60 minutes, its Toddler Takeover sessions are for ages 1 to 6 with sensory toys, ride-ons and bubble time, and Family Takeover lowers the age limit to 1 year so the whole family can bounce together. [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) runs Innotots for children up to 5 on Saturdays and Sundays from 9.30am to 10.30am, at £9.95 including a supervising adult.",
        "[Smuggler's Cove](/soft-play/aberdeen/smuggler-s-cove-aberdeen) has Little Nippers, a dedicated toddler area with a 42-inch maximum height, inside the main cove, plus the Smugglers Street role-play village. [Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) has an under-5s area and a baby area for ages 0 to 4, within a frame for ages 0 to 12. [Osmans](/soft-play/aberdeen/osmans) suits younger children too: its soft play is for children up to 8, and it runs messy play mornings on Mondays and Thursdays. [The Den & The Glen](/soft-play/aberdeen/the-den-the-glen-aberdeen) is the cheapest option for babies — under-6-month-olds go free and 6 to 11 month olds pay £2 — and [Wynford Farm Park](/soft-play/aberdeen/wynford-farm-park-aberdeen) has a dedicated under-3s area in its PlayBarn plus an indoor role-play village.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[The Den & The Glen](/soft-play/aberdeen/the-den-the-glen-aberdeen) publishes the clearest party deal in the city: £13.99 per child, minimum 15 and maximum 30 children, for two hours — 1 hour 15 minutes in the Den and 45 minutes in the party room — with unlimited access to the Glen, and a £100 non-refundable deposit. Book by phone on 01224 732941, as it does not take party bookings through its website. [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) offers a Mega Bounce party at £22 per guest with a minimum of 10 people, for ages 16 and under, and an Innotots party at £17.95 per guest with a minimum of 10, for under-5s.",
        "[Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) hosts parties with a minimum of 12 children (16 for a private party) and a £5 deposit per child, but it publishes no party price on the Toby Carvery website — its Facebook page lists the party package at £11.95 per child, so confirm that before booking. [AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) offers soft play and Toddler Takeover birthday parties for its youngest visitors, with prices on enquiry by email. [Codona's](/soft-play/aberdeen/codona-s-aberdeen) offers Smugglers Cove parties across four dedicated play areas, plus bowling, laser tag and adventure golf parties, but publishes no party prices — ask for a quote. [Osmans](/soft-play/aberdeen/osmans) hosts birthday parties and [Wynford Farm Park](/soft-play/aberdeen/wynford-farm-park-aberdeen) takes party enquiries by email, but neither publishes party prices, so contact them directly.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "Two Aberdeen venues run bookable quiet sessions that are worth knowing about. [AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) runs SEN sessions on Mondays from 6pm to 7pm, with reduced capacity, no music and reduced lighting. [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) runs Relaxed ASN sessions at £9.95 per person, with carer admission listed on its price list — check its sessions page for the next date, as they do not run weekly.",
        "The area's SEN specialist is not in Aberdeen itself: BECS Inclusive Soft Play Centre in Inverurie, about 16 miles north-west, is rated 4.9 from 33 reviews and is described by visitors as a lovely, quiet, stimulating atmosphere with lots of areas to explore. None of the dedicated Aberdeen soft play centres — Fuzzy Ed's, Smuggler's Cove, Osmans or The Den & The Glen — advertise SEN sessions on their own websites, so ask them directly about quiet times before travelling. Term-time weekday mornings are generally the calmest time at all of these venues.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Aberdeen has two trampoline parks, and they are the best options in the city for older children. [AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) on Craigshaw Road (AB12 3AP) has wall-to-wall trampolines, a giant airbag, Clip 'n Climb, Aerostrike and dodgeball, with Open Jump for ages 4 and over from £15.45 for 60 minutes. Its After Dark sessions on Fridays and Saturdays, £19.45 for two hours for ages 4 and over, turn the park into a glow-in-the-dark party. It is open Friday 10am to 8pm, Saturday 9am to 8pm and Sunday 9am to 5pm in term time, but only 3.30pm to 6.30pm on Tuesday to Thursday afternoons, so check the timetable before setting off.",
        "[Innoflate Aberdeen](/soft-play/aberdeen/innoflate) on Beach Esplanade is Scotland's first indoor inflatable theme park, with giant inflatable slides, obstacle and bish-bash courses and running walls. Open Bounce is £14.95 for 60 minutes or £17.95 for 90 minutes, Disco Night runs Fridays 6pm to 7.30pm at £14.95, and Nerf Wars runs Saturdays 6pm to 7.30pm at £14.95 for ages 6 and over. In term time it is closed on Tuesdays and Wednesdays, open Monday and Thursday 3pm to 7pm, Friday 1pm to 8pm, Saturday 9.30am to 8pm and Sunday 9.30am to 6pm.",
        "The dedicated soft play centres top out young: Fuzzy Ed's is for ages 0 to 12, Smuggler's Cove has a 58-inch maximum height, Osmans is for children up to 8, and The Den welcomes ages 1 to 14. For children over 12, AirHop and Innoflate are the realistic options, alongside laser tag (ages 6 and over) and gel blaster (ages 8 and over) at Codona's, and the go-karts there for anyone over 54 inches tall.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Aberdeen?',
        answer:
          "The cheapest is [Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) at Toby Carvery Cocket Hat, from £4.95 per child for ages 0 to 12. Next is [AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park), at £5.95 per person for a 60-minute soft play session for ages 6 and under, with adults free to supervise. [The Den & The Glen](/soft-play/aberdeen/the-den-the-glen-aberdeen) charges £6.45 for ages 1 to 14, with under-6-month-olds free and 6 to 11 month olds at £2. [Smuggler's Cove](/soft-play/aberdeen/smuggler-s-cove-aberdeen) is £5 to £7 by height according to a third-party listing, as Codona's publishes no standalone price on its own site. [Osmans](/soft-play/aberdeen/osmans) and [Wynford Farm Park](/soft-play/aberdeen/wynford-farm-park-aberdeen) publish no entry price, so ask them directly.",
      },
      {
        question: 'Where is the best soft play for toddlers in Aberdeen?',
        answer:
          "[AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) is best set up for toddlers: soft play for ages 6 and under at £5.95 for 60 minutes, Toddler Takeover sessions for ages 1 to 6, and Family Takeover from age 1. [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) runs Innotots for under-5s on Saturday and Sunday mornings at £9.95 including a supervising adult. [Smuggler's Cove](/soft-play/aberdeen/smuggler-s-cove-aberdeen) has a dedicated Little Nippers toddler area, [Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) has an under-5s area and a baby area for ages 0 to 4, and [Wynford Farm Park](/soft-play/aberdeen/wynford-farm-park-aberdeen) has an under-3s area in its PlayBarn.",
      },
      {
        question: 'Can I book a birthday party at soft play in Aberdeen?',
        answer:
          "Yes. [The Den & The Glen](/soft-play/aberdeen/the-den-the-glen-aberdeen) charges £13.99 per child, minimum 15 and maximum 30 children, for two hours with unlimited access to the Glen, with a £100 deposit — book by phone. [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) offers a Mega Bounce party at £22 per guest (minimum 10) and an Innotots party at £17.95 per guest (minimum 10). [Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) needs a minimum of 12 children; its Facebook page lists £11.95 per child, but the Toby Carvery site publishes no party price. [AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park), [Codona's](/soft-play/aberdeen/codona-s-aberdeen), [Osmans](/soft-play/aberdeen/osmans) and [Wynford Farm Park](/soft-play/aberdeen/wynford-farm-park-aberdeen) all host parties — ask them directly for prices.",
      },
      {
        question: 'Is there SEN-friendly soft play in Aberdeen?',
        answer:
          "Yes, at the trampoline parks. [AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) runs SEN sessions on Mondays from 6pm to 7pm, with reduced capacity, no music and reduced lighting. [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) runs Relaxed ASN sessions at £9.95 per person. The area's SEN specialist is BECS Inclusive Soft Play Centre in Inverurie, rated 4.9 from 33 reviews, described by visitors as a lovely, quiet, stimulating atmosphere. None of the dedicated Aberdeen soft play centres advertise SEN sessions, so ask them directly about quiet times.",
      },
      {
        question: 'Is there a trampoline park in Aberdeen?',
        answer:
          "Yes, two. [AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) on Craigshaw Road (AB12 3AP) has wall-to-wall trampolines, a giant airbag, Clip 'n Climb and dodgeball, with Open Jump for ages 4 and over from £15.45 for 60 minutes, and After Dark sessions on Fridays and Saturdays at £19.45 for two hours. [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) on Beach Esplanade (AB24 5NS) is an indoor inflatable theme park with giant slides and obstacle courses, at £14.95 for 60 minutes or £17.95 for 90 minutes, plus Disco Night on Fridays and Nerf Wars on Saturdays.",
      },
      {
        question: 'What soft play in Aberdeen is open latest?',
        answer:
          "[AirHop Adventure & Trampoline Park Aberdeen](/soft-play/aberdeen/airhop-adventure-trampoline-park) and [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) stay open latest, both until 8pm on Fridays and Saturdays. Of the dedicated soft play centres, [Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) is open latest, until 7pm every day. [Smuggler's Cove](/soft-play/aberdeen/smuggler-s-cove-aberdeen) closes at 6pm at weekends and 5pm on weekdays, [The Den & The Glen](/soft-play/aberdeen/the-den-the-glen-aberdeen) closes at 5.30pm with last entry at 4pm, and [Osmans](/soft-play/aberdeen/osmans) closes at 6pm.",
      },
      {
        question: 'Is there soft play near Aberdeen city centre?',
        answer:
          "Yes. [Osmans](/soft-play/aberdeen/osmans) at 262 George Street (AB25 1HN) is in the city centre itself, by the Bon Accord centre, and is the closest soft play to Union Street. The beach venues — [Smuggler's Cove](/soft-play/aberdeen/smuggler-s-cove-aberdeen), [Innoflate Aberdeen](/soft-play/aberdeen/innoflate) and [Codona's](/soft-play/aberdeen/codona-s-aberdeen) — are a short drive east of the centre on Beach Boulevard and the Esplanade. [Fuzzy Ed's Funhouse Aberdeen](/soft-play/aberdeen/fuzzy-ed-s-funhouse) is west on North Anderson Drive, [The Den & The Glen](/soft-play/aberdeen/the-den-the-glen-aberdeen) is south-west at Maryculter, and [Wynford Farm Park](/soft-play/aberdeen/wynford-farm-park-aberdeen) is west at Kingswells.",
      },
    ],
  },
  cardiff: {
    // Cardiff verified guide, rewritten 8 December 2026. Prices verified from each venue's
    // own website on 8 December 2026 unless labelled third-party.
    // Cardiff proper is CF3-CF5, CF10-CF11, CF14-CF15, CF23-CF24: only 14 of the 57 rows in
    // venuesByTown.json are Cardiff-proper (13 true Cardiff venues plus Tenpin Nantgarw, which
    // is bowling in Nantgarw, not Cardiff). The other 43 rows are Newport (NP), Cwmbran (NP44),
    // Bridgend (CF31/CF35), Caerphilly (CF83), Barry (CF62), Penarth (CF64), Merthyr Tydfil
    // (CF48), Pontypridd (CF38), Rhondda (CF40/CF42), Cowbridge (CF71), Pontyclun (CF72),
    // Bargoed/Ystrad Mynach (CF82), Mountain Ash (CF45), Nelson (CF46) and Usk (NP15) — they
    // are named below in their real towns, never as Cardiff venues. The pollution comes from
    // the DATA_GUIDES rule allowing /^CF\d/ (plus NP rows); this written guide replaces it.
    // towns.json says 44 live venues but the export has 57 rows — see [VERIFY].
    // Fun HQ Cardiff is NOT presented as a going concern: its own site announces it closes
    // for the final time on Sunday 3 January 2027, with a new concept in a new location for
    // 2027. Its row should be retired after that date.
    // NOT named as live venues: Penylan Soft Play, Eastern Leisure Centre, Infinity Trampoline
    // Park, FunParx Cardiff and Cefn Mably Farm Park are all real, open Cardiff venues MISSING
    // from the data — they are described in the text (unlinked) and listed [VERIFY] for the
    // database job. Jazzy Jungle, Llandaff (Memorial Hall, High Street, CF5 2DZ) is NOT named:
    // its listings are stale, it has no working website, and its status could not be confirmed.
    // Splott Play Centre IS named: it is a council-run play scheme for ages 5 to 14 with
    // registration required, not a walk-in soft play. Tenpin Cardiff Nantgarw IS named once as
    // bowling in Nantgarw, not a Cardiff soft play.
    // Prices verified from own sites 8 December 2026: Mambo, Ants Inya Pants, Zone Play,
    // Parc Play, Tee-Rex, Tyfu, Pentwyn Toddlers' World, Penylan, Eastern Leisure Centre,
    // Infinity, Fun HQ parties, Funtastic (Caerphilly), Role Play Hood (Ystrad Mynach),
    // Role Up Play Village (Pontyclun), Little Kingdom (Newport), Penarth Leisure Centre.
    // Jump Cardiff publishes NO entry prices on its own site (booking only) — stated plainly
    // below; the £10.50 figure in third-party guides is NOT used as a published price.
    // Coffee Central publishes no entry price and has no own website (Facebook only) — stated
    // plainly; its summer 2026 half-price post (£1.25 under-1 / £2.50 over-1) expired 31 August
    // 2026 and is NOT used as a price. FunParx publishes no ticket prices on its own site.
    // Cefn Mably's own pricing page shows no ticket prices in its crawl and third-party figures
    // conflict (£8.91/£11 per person vs from £4.50) — no price is stated for it.
    // [VERIFY] Tyfu Play Cafe: its homepage shows weekday £6.45/£7.45/£9.45 and weekend
    // £7.45/£8.45/£10.45, but its /play page shows lower figures (£5.95/£6.95/£8.95 weekday).
    // Guide uses the homepage figures. [VERIFY] Little Kingdom (Newport): its prices page says
    // £7.45 adult & child weekday unlimited and £9.45 weekends, but its plan-your-visit page
    // shows £4.95 per child + £2.50 per adult per 2-hour session. Guide uses the prices page.
    // [VERIFY] Penarth Leisure Centre soft play session: English day-prices page says £2.70,
    // Welsh page says £2.20. Guide uses £2.70. [VERIFY] Mambo Sunday hours: own contact page
    // says 9.30am-6pm, third-party listings say 10am-6pm. Guide uses the own site.
    // [VERIFY] Tee-Rex Sunday close: main page says weekends close 3pm, its FAQ says 3.30pm.
    // Guide uses the main page. [VERIFY] Postcode conflicts: Penarth data CF64 1JG vs own site
    // CF64 2NS; Llanishen data CF14 5FN vs Better CF14 5EB; Western data CF5 5EX vs Better
    // CF5 5HJ; FunParx own site CF11 8EY vs CF11 8AQ elsewhere; Play Yard CF42 6DL vs CF42 6EP
    // on Valleys Kids; Role Up CF72 9FQ vs CF72 9DX in one listing.
    // Mambo is listed as SEN-friendly in our directory but its own site publishes no SEN
    // session times — the guide says to ask them directly. Data flags are unreliable here
    // (e.g. parties: false on venues that publish party prices; toddlerArea: false on Mambo,
    // which has locked toddler and baby areas), so the guide follows own-site evidence only.
    // Blog post 'best-soft-play-in-cardiff' EXISTS in lib/blogPosts.ts line 459 (published
    // 18 Feb 2026, updated 24 Oct 2026) — it should be REMOVED with a 301 to /soft-play/cardiff:
    // its top five venues are all outside Cardiff (Role Play Hood in Ystrad Mynach, Sama Play
    // Cafe in Newport, Little Dinos in Usk, The Role Up Play Village in Pontyclun, Egni in
    // Pengam/Blackwood), so its "best in Cardiff" ranking is built on the same wrong-town
    // filings. Precedent: Hull, Leeds, York, Hastings and Swansea blog posts were removed
    // with 301s when their verified guides landed.
    // nearbyHubs kept as Swansea and Bristol (both exist as hubs); DATA_GUIDES already lists
    // them for Cardiff.
    verifiedOn: '8 December 2026',
    contentUpdated: '2026-12-08',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [{ slug: 'swansea', label: 'Swansea' }, { slug: 'bristol', label: 'Bristol' }],
    sections: [
      { heading: 'Soft play in Cardiff: where it is', paragraphs: [
        "Cardiff has two big dedicated soft play centres and a string of smaller ones, spread from Llanishen in the north to Cardiff Bay in the south and St Mellons in the east. The biggest is [Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) on Ocean Way (CF24 5PG), rated 4.3 from 1,797 Google reviews, with a four-storey play frame, go-karts and an arcade, plus separate toddler and baby areas behind electronically locked gates. The other large centre is [Jump Cardiff](/soft-play/cardiff/jump-cardiff) at Parc Ty Glas, Llanishen (CF14 5DU), rated 4.0 from 867 reviews — at 27,000 sq ft it describes itself as the UK's largest dedicated indoor soft play centre, with a separate baby and toddler area, inflatables and an indoor football pitch. Jump runs bookable timed sessions only, so check its booking page before you travel.",
        "East of the centre, [Ants Inya Pants](/soft-play/cardiff/ants-inya-pants) on Rhymney River Bridge Road, off Newport Road (CF23 9AF), rated 4.2 from 263 reviews, is a smaller centre with no peak pricing and no charge for grown-ups. South of the centre, [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) at Unit 5, Stadium Close, off Penarth Road (CF11 8TS), rated 4.2 from 362 reviews, is a walk-in centre for babies, toddlers and children up to 11, with a dedicated baby area, free parking and a cafe. [Parc Play Ltd](/soft-play/cardiff/parc-play-ltd) at Curran Embankment, Grangetown (CF10 5DX), rated 4.3 from 494 reviews, is Cardiff's only all-weather adventure playground, with indoor and outdoor play for ages up to 12. [Coffee Central](/soft-play/cardiff/coffee-central) at Beignon Close, inside Splash Central (CF24 5HF), rated 3.7 from 29 reviews, is a cafe with a small soft play upstairs for under-4s.",
        "North Cardiff has the play cafes: [Tyfu Play Cafe](/soft-play/cardiff/tyfu-play-cafe) at 42a Merthyr Road, Whitchurch (CF14 1DJ), rated 4.8 from 28 reviews, is a two-floor role-play village and soft play with an adventure castle, running bookable sessions. In the east, [Tee-Rex Soft Play](/soft-play/cardiff/tee-rex-soft-play) at Began Road, Old St Mellons (CF3 6XJ), rated 3.6 from 34 reviews, is a dinosaur-themed soft play for ages 0 to 6 with role-play rooms, next to adventure golf. [Fun HQ Cardiff](/soft-play/cardiff/fun-hq-cardiff) at Olympian Drive, Cardiff Bay (CF11 0JS), rated 3.6 from 222 reviews, has a three-floor Active Play Zone for ages 11 and under plus a Clip 'n Climb arena — but it closes for the final time on Sunday 3 January 2027, so do not plan a visit after that date. The leisure centres offer sessions rather than full centres: [Pentwyn Leisure Centre](/soft-play/cardiff/pentwyn-leisure-centre) (CF23 7EZ) runs Toddlers' World on Fridays only, [Llanishen Leisure Centre](/soft-play/cardiff/llanishen-leisure-centre-cardiff) (CF14 5FN) has holiday-only softplay inflatables for under-5s, and [Western Leisure Centre](/soft-play/cardiff/western-leisure-centre-cardiff) (CF5 5EX) has inflatable obstacle courses for older children rather than soft play. [Splott Play centre](/soft-play/cardiff/splott-play-centre) on Muirton Road (CF24 2SJ) is a council-run play centre with registered play schemes for ages 5 to 14, not a walk-in soft play. Heading west? See [soft play in Swansea](/soft-play/swansea); heading east, [soft play in Bristol](/soft-play/bristol).",
        "Two Cardiff venues worth knowing about are not on this page yet. Penylan Soft Play at Penylan Library and Community Centre on Penylan Road (CF23 5HW) is Better's brand-new three-level soft play for ages 10 and under, with a dedicated under-2s area. Eastern Leisure Centre on Llanrumney Avenue (CF3 4DN) has a pirate-themed multi-level soft play with a dedicated under-2s area. Both publish prices — see below — and should appear here once they are added to the directory. The same applies to FunParx Cardiff on Hadfield Road (CF11 8EY), a large family entertainment park with a multi-storey soft play for under-9s and an under-3s area, and Cefn Mably Farm Park (CF3 6LP) in St Mellons, a farm park with a large indoor soft play in three zones for babies, toddlers and older children.",
      ] },
      { heading: 'Prices: what soft play costs in Cardiff', paragraphs: [
        "The cheapest soft play in Cardiff for a child aged 2 or over on a weekday is [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) at £5.50 (under-2s £3), rising to £8.50 at weekends (under-2s £4). [Ants Inya Pants](/soft-play/cardiff/ants-inya-pants) is the cheapest at weekends: a flat £6.95 for over-1s every day, with no peak pricing, under-1s free with a paying sibling and adults always free. [Parc Play Ltd](/soft-play/cardiff/parc-play-ltd) charges £6.50 for ages 1 to 3 and £8.50 for ages 4 to 12 on term-time weekdays (adults £2, under-1s £2.50, free with an older sibling), rising to £7.65 and £10 at weekends and in holidays (adults £2.35, under-1s £2.95), with a £2.50 booking fee on weekday bookings. Prices below are as published on each venue's own website on 8 December 2026; check before you travel.",
        "[Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) charges, in term time on weekdays, £3.99 for under-1s, £6.99 for 1 year olds and £7.99 for ages 2 to 12, with adults at £1.99 and under-6-month-olds free with a paying sibling. At weekends and in school holidays it is £4.99 for under-1s, £7.99 for 1 year olds and £12.99 for ages 2 to 12, with adults still £1.99. Its after-school meal deal — entry, a hot meal and a drink — is £9.99 in term time from 3pm. No booking is required, and a two-hour limit may apply when it is busy. [Tee-Rex Soft Play](/soft-play/cardiff/tee-rex-soft-play) charges £7.50 on weekdays and £8 at weekends, with under-1s at £3.50 and adults free. [Tyfu Play Cafe](/soft-play/cardiff/tyfu-play-cafe) charges, on weekdays, £6.45 for babies under 1, £7.45 for toddlers aged 1 to 2 and £9.45 for children aged 2 to 8, with additional adults at £3.50; at weekends it is £7.45, £8.45 and £10.45. Its own /play page shows lower figures, so confirm the price when you book — sessions are booked online in advance.",
        "[Jump Cardiff](/soft-play/cardiff/jump-cardiff) publishes no entry prices on its own website — sessions are sold through its booking page, so check there before you go. [Coffee Central](/soft-play/cardiff/coffee-central) also publishes no entry price and has no own website, so ask them directly. [Fun HQ Cardiff](/soft-play/cardiff/fun-hq-cardiff) does not publish a clear Active Play Zone price list on its own site (third-party guides quote £2 for toddlers and £5 for children aged 4 to 12), and it closes on 3 January 2027 in any case. The leisure-centre sessions are the cheapest options of all, but they are limited: [Pentwyn Leisure Centre](/soft-play/cardiff/pentwyn-leisure-centre) Toddlers' World is £4.10 per toddler and £3.10 per infant, with non-walking babies free, but it runs for one hour on Fridays only. The two Better venues not yet listed here are also cheap: Penylan Soft Play charges £3.50 for under-2s and £6.50 for ages 2 to 10, with one adult free per paying child and additional adults at £5; Eastern Leisure Centre charges £3.50 for under-2s and £7.50 for ages 2 to 10, with additional adults at £5. In Penarth, just outside Cardiff, Penarth Leisure Centre runs soft play sessions for ages 0 to 5 at £2.70.",
        "If you are willing to travel a little further, the wider area has cheaper options. In Caerphilly, [Funtastic](/soft-play/cardiff/funtastic) (CF83 1BQ), rated 4.3 from 752 reviews, charges just £2.50 for ages 1 to 11 on weekdays, with under-1s free (a food and play meal deal is £5); at weekends and in school holidays it is £2 for under-1s (free with a paying sibling), £5.40 for ages 1 to 4 and £6.40 for ages 5 to 11. In Ystrad Mynach, [Role Play Hood](/soft-play/cardiff/role-play-hood) (CF82 7EP), rated 5.0 from 26 reviews, charges £8.50 on weekdays and £9.50 at weekends for a child over 1 including one adult, £5.50 for under-1s, and £2 for an additional adult. In Pontyclun, [The Role Up Play Village](/soft-play/cardiff/the-role-up-play-village) (CF72 9FQ), rated 4.8 from 129 reviews, charges £11.95 on weekdays and £12.95 at weekends for ages 2 and over, and £9.95 and £10.95 for under-2s, with one adult included and additional adults at £2. In Newport, [Little Kingdom](/soft-play/cardiff/little-kingdom) (NP20 1EB), rated 4.5 from 75 reviews, charges £7.45 for an adult and child together on term-time weekdays with unlimited play, and £9.45 for a two-hour session at weekends and in school holidays.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) has the most complete setup for the youngest children: a dedicated baby area with an infinity mirror, shapes, puzzles, rockers and interactive panels, and a toddler area for up to age 4 with its own tables, chairs and microwave, both behind electronically locked gates. [Jump Cardiff](/soft-play/cardiff/jump-cardiff) has a separate secure baby and toddler area, and runs baby and toddler sessions on weekday mornings in term time from 10am to 2.30pm, with free daily activities such as singing and dancing groups. [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) has a dedicated baby area and charges just £3 on weekdays for under-2s.",
        "The play cafes are built around younger children. [Tyfu Play Cafe](/soft-play/cardiff/tyfu-play-cafe) has a role-play village downstairs best suited to ages 0 to 6 and an adventure castle upstairs recommended from age 3, with sessions at 9.15am, 11.30am and 1.30pm, plus a 3.30pm session on Thursdays to Saturdays. [Tee-Rex Soft Play](/soft-play/cardiff/tee-rex-soft-play) is entirely for ages 0 to 6, with role-play rooms including a shop, a cafe, a vets and a builders yard, and under-1s at £3.50. [Coffee Central](/soft-play/cardiff/coffee-central) is a cafe with soft play upstairs for under-4s only. [Pentwyn Leisure Centre](/soft-play/cardiff/pentwyn-leisure-centre) Toddlers' World is for ages 6 months to under 5, on Fridays from 10am to 11am at £4.10 per toddler and £3.10 per infant, with non-walking babies free.",
        "Outside Cardiff, the best toddler options are in Newport and Usk. [Sama Play Cafe](/soft-play/cardiff/sama-play-cafe) in Newport (NP19 4TD), rated 4.9 from 73 reviews, is an indoor play space for under-5s created by a health visitor — note it is running reduced sessions in November and December 2026 and its normal schedule returns on 1 January 2027. [Little Dinos](/soft-play/cardiff/little-dinos) in Usk (NP15 1BQ), rated 4.9 from 22 reviews, is a role-play centre for ages 0 to 6 with themed areas including a supermarket, vets, farmyard and construction site. [Little Kingdom](/soft-play/cardiff/little-kingdom) in Newport has a toddler zone and a sensory and baby play area, and [The Play Yard](/soft-play/cardiff/the-play-yard) in Treorchy (CF42 6DL), rated 4.5 from 267 reviews, has a dedicated toddler zone with role-playing and sensory activities.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) charges £15 per child on weekdays and £17 at weekends, with a minimum of 10 children, a £50 deposit, 90 minutes of play and 30 minutes of food, unlimited jugs of squash, and a free return pass for one child and two adults. [Ants Inya Pants](/soft-play/cardiff/ants-inya-pants) offers an all-inclusive package at £295 for up to 25 children, with exclusive hire of the centre, a two-hour slot, buffet food and unlimited squash; extra children are £9.50 each up to a maximum of 60. [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) charges £12.50 per child with a minimum of 10, including soft play access, a dedicated party room for two hours and hot or cold food, and you may bring your own food.",
        "[Parc Play Ltd](/soft-play/cardiff/parc-play-ltd) charges £11.95 per child for party cabin hire for up to 30 children (£9.95 for after-school parties), with a £50 deposit; exclusive hire for up to 50 children is priced by season. [Jump Cardiff](/soft-play/cardiff/jump-cardiff) runs activity parties from £12 per child, with the birthday child free, one hour of play and a reserved table in the cafe. [Tyfu Play Cafe](/soft-play/cardiff/tyfu-play-cafe) offers exclusive hire parties from £495 for up to 30 children, with two hours of full venue hire, free play and party food and drink; additional children are £16.45 each. [Tee-Rex Soft Play](/soft-play/cardiff/tee-rex-soft-play) charges £300 on weekdays and £375 at weekends for up to 30 children including food, with extra children at £11 and £13 respectively, in party slots from 3.30pm to 5.30pm on Wednesdays, Fridays, Saturdays and Sundays. [Fun HQ Cardiff](/soft-play/cardiff/fun-hq-cardiff) charges £14 per child on weekdays and £16 at weekends for its Play Zone parties, with a minimum of 10 and a maximum of 20 children and a £50 deposit — but it closes on 3 January 2027, so book only for dates before then. [Coffee Central](/soft-play/cardiff/coffee-central) and [Pentwyn Leisure Centre](/soft-play/cardiff/pentwyn-leisure-centre) publish no party prices, so ask them directly.",
        "Outside Cardiff, [The Role Up Play Village](/soft-play/cardiff/the-role-up-play-village) in Pontyclun runs exclusive parties for a minimum of 30 children at £14.95 per child excluding food or £16.95 including food, for two hours. [Little Kingdom](/soft-play/cardiff/little-kingdom) in Newport charges £160 for 1 to 10 children, £300 for 11 to 20 and £420 for 21 to 30, each for two hours. In Caerphilly, [Funtastic](/soft-play/cardiff/funtastic) runs weekday standard parties from £6 per child and laser parties from £12 per child. Cefn Mably Farm Park in St Mellons, not yet listed here, runs weekend parties at £17 per child for a two-hour slot with full access to the farm, for 10 to 30 children.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "The clearest SEN offer in Cardiff itself is at [Ants Inya Pants](/soft-play/cardiff/ants-inya-pants), which runs a dedicated soft play session every week for children with additional learning needs and their families, every Friday from 6pm to 7.30pm, at £10.50 each with no charge for adults. [Jump Cardiff](/soft-play/cardiff/jump-cardiff) runs Peaceful Play sessions and a Toddler Takeover, both one hour at a discounted rate, but it publishes no times or prices for them on its own website — check its booking page or call the centre. [Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) is listed as SEN-friendly in our directory, but its own website publishes no SEN session times, so ask them directly before travelling.",
        "Outside Cardiff, the SEN sessions are better documented. [Little Kingdom](/soft-play/cardiff/little-kingdom) in Newport runs a weekly SEN session every Wednesday from 4pm to 6pm, capped at 30 children, at £9.45 for an adult and child on its prices page. [The Play Yard](/soft-play/cardiff/the-play-yard) in Treorchy runs an exclusive SEN and ASD play session on the last Friday of the month from 3.30pm for two hours at £3.50 per child, with siblings welcome. FunParx Cardiff on Hadfield Road, not yet listed here, says it hosts SEN, school and group sessions on demand — email them for details. If your child needs a quieter visit, term-time weekday mornings are generally the calmest time at all of these venues.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Cardiff has no trampoline park listed on this page — and that is a gap in the directory rather than a gap in the city. Infinity Trampoline Park on Pengam Road (CF24 2RZ), rated 4.3 from 904 reviews, is Cardiff's original trampoline park, open since 2015: Open Jump is £10 off-peak and £12.50 at peak for ages 2 and over, Toddler Takeover for ages 1 to 5 is £5 per child plus £5 per adult, and its Inclusivity session runs every Tuesday from 5pm to 6pm at £8, with grip socks at £2.50. It is open Monday to Thursday from 3pm to 7pm, Friday 10am to 8pm, Saturday 9am to 8pm and Sunday 9am to 7pm, and runs parties from £14.99 per head. It is not yet in the directory, so it is not linked here.",
        "For older children, [Fun HQ Cardiff](/soft-play/cardiff/fun-hq-cardiff) has a Clip 'n Climb arena for ages 4 and over with 30 challenges, plus a Vertical Drop Slide and Leap of Faith, with climbing from £12.95 per person — but it closes on 3 January 2027. FunParx Cardiff on Hadfield Road, also not yet listed, has a Monster AirPark of inflatables, Slide City, ninja courses and an arcade alongside its soft play, with 60, 90 and 120-minute sessions and one ticket covering all activities. [Jump Cardiff](/soft-play/cardiff/jump-cardiff) tops out at age 12, [Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) at age 12, [Parc Play Ltd](/soft-play/cardiff/parc-play-ltd) at age 12 and [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) at age 11, so children over 12 are best served by the trampoline park and climbing. [Tenpin Cardiff Nantgarw](/soft-play/cardiff/tenpin-cardiff-nantgarw) (CF15 7QX), rated 4.1 from 1,406 reviews, is tenpin bowling at Nantgarw, outside Cardiff — an option for older children, but not a soft play centre.",
        "Outside Cardiff, the older-children options are in Newport and the Valleys. In Newport, Jump Adventure Trampoline Park (NP20 2NS), rated 4.3 from 738 reviews, and Innoflate Newport (NP19 4QR), rated 4.3 from 257 reviews, are trampoline parks, and [Egni Children's Activity Centre](/soft-play/cardiff/egni-childrens-activity-centre) in Pengam near Blackwood (NP12 3SL), rated 4.8 from 85 reviews, is an indoor ninja-style obstacle course for ages up to 10, open Friday evenings from 5pm to 7pm and Saturday and Sunday in two sessions, 11am to 1pm and 2pm to 4pm. [The Play Yard](/soft-play/cardiff/the-play-yard) in Treorchy has a Ninja Academy for ages 7 and over, with Ninja Academy parties at £12.50 per person. Heading west? See [soft play in Swansea](/soft-play/swansea); heading east, [soft play in Bristol](/soft-play/bristol).",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Cardiff?',
        answer:
          "The cheapest for a child aged 2 or over on a weekday is [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) at £5.50 (under-2s £3), rising to £8.50 at weekends. [Ants Inya Pants](/soft-play/cardiff/ants-inya-pants) is cheapest at weekends at a flat £6.95 with no peak pricing and adults free. [Parc Play Ltd](/soft-play/cardiff/parc-play-ltd) charges £6.50 for ages 1 to 3 and £8.50 for ages 4 to 12 on term-time weekdays. The cheapest session of all is [Pentwyn Leisure Centre](/soft-play/cardiff/pentwyn-leisure-centre) Toddlers' World at £4.10 per toddler, but it runs for one hour on Fridays only. In the wider area, [Funtastic](/soft-play/cardiff/funtastic) in Caerphilly charges £2.50 for ages 1 to 11 on weekdays.",
      },
      {
        question: 'Where is the best soft play for toddlers in Cardiff?',
        answer:
          "[Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) has a dedicated baby area and a locked toddler area for up to age 4. [Jump Cardiff](/soft-play/cardiff/jump-cardiff) has a separate secure baby and toddler area and runs baby and toddler sessions on weekday mornings in term time from 10am to 2.30pm. [Tee-Rex Soft Play](/soft-play/cardiff/tee-rex-soft-play) is built entirely for ages 0 to 6, and [Tyfu Play Cafe](/soft-play/cardiff/tyfu-play-cafe) has a role-play village for ages 0 to 6. [Coffee Central](/soft-play/cardiff/coffee-central) is a cafe with soft play upstairs for under-4s only, and [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) has a dedicated baby area with under-2s at £3 on weekdays.",
      },
      {
        question: 'Can I book a birthday party at soft play in Cardiff?',
        answer:
          "Yes. [Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) charges £15 per child on weekdays and £17 at weekends, with a minimum of 10 children and a £50 deposit. [Ants Inya Pants](/soft-play/cardiff/ants-inya-pants) offers an all-inclusive package at £295 for up to 25 children with exclusive hire. [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) charges £12.50 per child with a minimum of 10. [Parc Play Ltd](/soft-play/cardiff/parc-play-ltd) charges £11.95 per child (£9.95 after school), [Jump Cardiff](/soft-play/cardiff/jump-cardiff) runs parties from £12 per child with the birthday child free, and [Tyfu Play Cafe](/soft-play/cardiff/tyfu-play-cafe) offers exclusive hire from £495 for up to 30 children.",
      },
      {
        question: 'Is there SEN-friendly soft play in Cardiff?',
        answer:
          "[Ants Inya Pants](/soft-play/cardiff/ants-inya-pants) runs a dedicated session for children with additional learning needs every Friday from 6pm to 7.30pm at £10.50 each, with no charge for adults. [Jump Cardiff](/soft-play/cardiff/jump-cardiff) runs Peaceful Play sessions, but publishes no times or prices for them — check its booking page. [Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) is listed as SEN-friendly in our directory but publishes no SEN session times on its own website, so ask them directly. Outside Cardiff, [Little Kingdom](/soft-play/cardiff/little-kingdom) in Newport runs a weekly SEN session every Wednesday from 4pm to 6pm, and [The Play Yard](/soft-play/cardiff/the-play-yard) in Treorchy runs a monthly SEN and ASD session at £3.50 per child.",
      },
      {
        question: 'Is there a trampoline park in Cardiff?',
        answer:
          "Yes, but it is not on this page yet. Infinity Trampoline Park on Pengam Road (CF24 2RZ), rated 4.3 from 904 reviews, is Cardiff's original trampoline park: Open Jump is £10 off-peak and £12.50 at peak for ages 2 and over, Toddler Takeover for ages 1 to 5 is £5 per child plus £5 per adult, and its Inclusivity session runs every Tuesday from 5pm to 6pm at £8. It is open Monday to Thursday 3pm to 7pm, Friday 10am to 8pm, Saturday 9am to 8pm and Sunday 9am to 7pm. No trampoline park is currently listed among the Cardiff venues in the directory — the nearest listed ones are Jump Adventure and Innoflate in Newport.",
      },
      {
        question: 'What soft play in Cardiff is open latest?',
        answer:
          "[Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) stays open latest of the listed soft play centres, until 6.30pm Monday to Friday and 6pm on Saturdays and Sundays. [Ants Inya Pants](/soft-play/cardiff/ants-inya-pants) closes at 6pm on weekdays and 6.15pm on Saturdays. [Fun HQ Cardiff](/soft-play/cardiff/fun-hq-cardiff) is open until 7pm off-peak, but it closes for the final time on 3 January 2027. The venues not yet listed stay open later still: Infinity Trampoline Park is open until 8pm on Fridays and Saturdays, and FunParx Cardiff until 8pm Wednesday to Saturday.",
      },
      {
        question: 'Is there soft play near Cardiff city centre?',
        answer:
          "Yes. [Parc Play Ltd](/soft-play/cardiff/parc-play-ltd) at Curran Embankment, Grangetown (CF10 5DX), is about a 10-minute walk from the city centre and five minutes from the railway station, and is open Friday to Monday in term time from 10am to 5pm. [Zone Play Cardiff](/soft-play/cardiff/zone-play-cardiff) at Stadium Close, off Penarth Road (CF11 8TS), is just south of the centre with free parking outside. [Fun HQ Cardiff](/soft-play/cardiff/fun-hq-cardiff) is in Cardiff Bay, but it closes on 3 January 2027. [Mambo Play Centre Cardiff](/soft-play/cardiff/mambo-play-centre-cardiff) is further east on Ocean Way, with a large free car park.",
      },
    ],
  },
  ipswich: {
    // Ipswich verified guide, written 8 December 2026. Prices checked against each
    // venue's own website (or its own booking page where the main site publishes none).
    // towns.json says the live hub lists 13 venues (avg rating 4.4); venuesByTown.json
    // has 22 rows under Ipswich, of which only 11 are in Ipswich proper (IP1-IP5).
    // The other 11 rows are filed under Ipswich but belong elsewhere, and are named
    // in their real towns below, never as Ipswich venues: Felixstowe (Brackenbury
    // Sports Centre, Felixstowe Leisure Centre, Phoenix Leisure), Woodbridge
    // (Caterpillar Children's Centre), Wickham Market (Oliver Hayward Playbarn &
    // Cafe), Stowmarket (Mid-Suffolk Play World, Everyone Active at Mid-Suffolk
    // Leisure Centre), Diss (Jump Warehouse Diss), Thetford (Fun 2 Play), Ixworth
    // near Bury St Edmunds (World of Play), Bury St Edmunds (CurveMotion).
    // NOT named as soft play venues: Willows Family Hub (IP2 9UX) is a day care
    // centre, not a public soft play venue; Suffolk Soft Play (IP4 2NE, 5.0 from
    // 1 review) has no findable website or business under that name and looks like
    // a mobile hire service; Caterpillar Children's Centre is a children's centre /
    // playgroup, not a commercial soft play centre; Phoenix Leisure (IP11 2QN,
    // Felixstowe) has no rating and no website found. All four are [VERIFY] items.
    // Three genuine Ipswich venues are MISSING from the data and are named unlinked
    // below (no slugs exist yet): Superbowl UK Ipswich / Crazy Club (Buttermarket,
    // IP1 1DT), Inflata Nation Ipswich (Cardinal Park, IP1 1AX) and Cub Cafe
    // (11c St Peter's St, IP1 1XF). Craft Nurseries Play Barn is in Lawford,
    // Manningtree, Essex (CO11 2LS), not Ipswich, so it is not filed here.
    // Prices verified from own sites 8 December 2026: Partyman World of Play,
    // The Play Den, Jump In by AirHop, Clip 'n Climb, Cub Cafe. Play2Day publishes
    // NO entry prices on its main site (play2day.biz) — its prices below are from
    // its own booking page (juststeponline), labelled as such. Mini Monsters
    // publishes no entry price anywhere found, and its own site
    // (minimonstersipswich.co.uk) could not be fetched on 8 December 2026, so no
    // price is given for it. Superbowl Crazy Club publishes no prices on its own
    // soft-play page and Inflata Nation publishes none on its Ipswich page, so
    // their prices below are labelled third-party (kidify / minidaysout).
    // [VERIFY] Tenpin Ipswich: data postcode IP5 3RJ, Suffolk InfoLink says
    // IP5 2DU; and its own Ipswich page does not list a soft play area, so its
    // soft-play prices are NOT used below — Tenpin appears for bowling only.
    // [VERIFY] Price conflicts: Jump In Softplay 60 is "from £4.50" off-peak on
    // its homepage but "from £6.50" on its softplay page; Partyman SEN admission
    // is £5.25 off-peak / £6.50 peak on its admissions page but £6 / £7.50 on its
    // FAQ page; Cub Cafe's booking page says a flat £4.25 per child but its
    // lunchtime session page shows £3.50; GOALS Ipswich parties are from £18 per
    // child on the Ipswich page but from £12.80 on the generic GOALS page;
    // Play2Day's booking page says £18 per child for an Adventure Play Party
    // while kidify says £17. Guide uses the venue's own-page figure in each case.
    // The blog post 'best-soft-play-in-ipswich' exists (lib/blogPosts.ts line 606,
    // published 18 Feb 2026, updated 11 Nov 2026) — it should be REMOVED with a
    // 301 to /soft-play/ipswich: it claims 14 venues and names World of Play,
    // Mid-Suffolk Play World and Oliver Hayward as Ipswich venues. York, Hastings
    // and Bristol precedent applies.
    // No Lowestoft or Felixstowe hub exists in towns.json, so nearbyHubs is
    // Colchester, Norwich and Cambridge only; Felixstowe is named unlinked.
    verifiedOn: '8 December 2026',
    contentUpdated: '2026-12-08',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'colchester', label: 'Colchester' },
      { slug: 'norwich', label: 'Norwich' },
      { slug: 'cambridge', label: 'Cambridge' },
    ],
    sections: [
      { heading: 'Soft play in Ipswich: where it is', paragraphs: [
        "Ipswich has four dedicated soft play centres. The biggest is [Partyman World of Play](/soft-play/ipswich/partyman-world-of-play) at 9 Cavendish Street (IP3 8AX), rated 4.5 from 787 Google reviews, with a multi-level play frame, ball pit and air cannons for ages 6 months to 13 years. [Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich) is at 11A Gloster Road, Martlesham Heath (IP5 3RJ), on the eastern edge of Ipswich, rated 4.3 from 776 reviews — a three-level play frame plus a huge inflatable park and a laser-tag arena, for children up to 15. [Mini Monsters Ipswich](/soft-play/ipswich/mini-monsters-ipswich) is a small, family-run centre for ages 0 to 8 at Unit 5, The Sterling Complex, Farthing Road (IP1 5AP), rated 4.7 from 94 reviews. [The Play Den](/soft-play/ipswich/the-play-den) at 28 Silent Street (IP1 1TF), in the town centre, is the highest rated at 5.0 from 22 reviews — a calm, inclusive play space for ages 0 to 7 with role play, messy play, a sensory room and STEM activities.",
        "There is more soft play inside bigger attractions. [Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) at 16 Anglia Parkway South, Bury Road (IP1 5QP), rated 4.3 from 1,768 reviews, has a separate-ticket soft play with 18 slides for ages 6 and under alongside its trampoline park. [Clip 'n Climb Ipswich](/soft-play/ipswich/clip-n-climb-ipswich-indoor-rock-climbing-centre) at 2 Berwick Road, The Havens (IP3 9ST), rated 4.8 from 694 reviews, has a three-tier soft play in its diner for ages 7 and under. [Gainsborough Sports & Community Centre](/soft-play/ipswich/gainsborough-sports-community-centre-ipswich) at 5 Brazier's Wood Road (IP3 0SP), rated 4.4 from 348 reviews, is a leisure centre with a children's soft play area. Two town-centre venues are not yet listed in our directory: Crazy Club, the soft play and party centre at Superbowl UK in the Buttermarket Centre on St Stephens Lane (IP1 1DT), with a main frame for ages 4 to 12 and a dedicated toddler frame; and Inflata Nation at Cardinal Park (IP1 1AX), an inflatable theme park with 11-metre slides and an under-4s area. Cub Cafe at 11c St Peter's Street (IP1 1XF), a cafe-led play space for ages 0 to 4 rated 4.9 from 49 Google reviews, is also not yet listed.",
        "Several venues filed under Ipswich are really elsewhere, so do not travel to them expecting Ipswich: Brackenbury Sports Centre and Felixstowe Leisure Centre are in Felixstowe, Oliver Hayward Playbarn & Cafe is in Wickham Market, Mid-Suffolk Play World is in Stowmarket, Jump Warehouse Diss is in Diss, Fun 2 Play is in Thetford, World of Play is in Ixworth near Bury St Edmunds, and CurveMotion is in Bury St Edmunds. Craft Nurseries Play Barn is in Lawford, near Manningtree in Essex. Heading further afield? See [soft play in Colchester](/soft-play/colchester), [soft play in Norwich](/soft-play/norwich) or [soft play in Cambridge](/soft-play/cambridge).",
      ] },
      { heading: 'Prices: what soft play costs in Ipswich', paragraphs: [
        "The cheapest published child entry in Ipswich is at [Partyman World of Play](/soft-play/ipswich/partyman-world-of-play): £1.95 off-peak for children aged 6 months and over, rising to £2.85 at peak. Under-1s go free at [Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich), according to its booking page. Prices below are as published on each venue's own website on 8 December 2026, unless labelled otherwise; check before you travel.",
        "Partyman World of Play charges, off-peak (Monday to Friday in term time): 6 months and over £1.95, 1 to 3 years £5.15, 4 to 13 years £6.50, adults £2.45 and SEN £5.25. At peak (weekends, school holidays and bank holidays) it is £2.85, £6.95, £8.95, £3.95 and £6.50. There is no need to pre-book — just turn up — though entry may be limited to a 2-hour slot in busy school holidays. [Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) charges for its separate soft play ticket (ages 6 and under, adults free to supervise): 60 minutes from £4.50 off-peak and £9.00 at peak, 90 minutes from £7.45 and £10.95, and 120 minutes from £8.95 and £11.95. [Clip 'n Climb Ipswich](/soft-play/ipswich/clip-n-climb-ipswich-indoor-rock-climbing-centre) charges £5.99 per child for its soft play, with no time restriction and no need to pre-book, for ages 7 and under. [The Play Den](/soft-play/ipswich/the-play-den) runs bookable sessions: mornings (9.30am to 11.30am) cost £8.95 per child aged 6 months to 7 years and £7.95 for under-6-months, afternoons (1pm to 2.30pm) cost £7.50 and £6.50, and Saturday sessions (10am to 12pm) cost £8.95 and £7.95. Twins are £12.50 in the morning and £11 in the afternoon and on Saturdays, siblings under 6 months go free with a paying child, and up to two adults per booking go free.",
        "[Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich) publishes no entry prices on its main website, so ask them directly or use its booking page, which lists: on school days (Monday to Friday) children £6.50 including squash and biscuits and adults £6.50 including hot drinks; Wednesday to Friday children £14.00 including a hot meal and use of the inflatable park and adults £3.00; and on school holidays and weekends under-4s £11.00, 4 to 15 year olds £14.00 including the inflatable park, and adults £3.00, with under-1s free throughout. [Mini Monsters Ipswich](/soft-play/ipswich/mini-monsters-ipswich) also publishes no entry price, so ask them directly before travelling. Cub Cafe, not yet listed in our directory, charges a flat £4.25 per child per bookable stay-and-play session on its booking page, with adults free. Crazy Club at Superbowl UK publishes no prices on its own soft-play page; a third-party listing gives off-peak under-1s £2.00, ages 1 and over £6.00 and adults free, and peak under-1s £2.00, ages 1 and over £7.00 and adults £1.00. Inflata Nation publishes no prices on its Ipswich page; a third-party listing gives one-hour bounce sessions at under-4s £7.99 and ages 4 to 15 and adults £14.99, with an extra hour from £3.50 for under-4s and £7.00 for ages 4 and over, and spectators free.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[The Play Den](/soft-play/ipswich/the-play-den) is built entirely around the youngest children — ages 0 to 7, in a calm, low-stimulation space with role play, messy play, a sensory room and STEM activities, in bookable morning, afternoon and Saturday sessions. [Mini Monsters Ipswich](/soft-play/ipswich/mini-monsters-ipswich) is a small, friendly centre for ages 0 to 8, with general play on Wednesdays to Fridays from 10am to 2.30pm and exclusive private hire at weekends. Cub Cafe, not yet listed in our directory, is a cafe-led play space for ages 0 to 4 with a separate baby area for pre-walkers, in bookable stay-and-play sessions, and children aged 5 and over are not allowed in its main play area.",
        "[Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) has a dedicated soft play for ages 6 and under, with an under-6s space, and Toddler Takeover sessions for ages 1 to 6 — on Mondays and Fridays from 10am to 12pm and on Saturdays and Sundays from 9am to 10am — where little ones get the main arena and soft play to themselves. [Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich) has a Tiny Tots area strictly for ages 4 and under, plus a baby area, and its play frame is for children up to 11, with the inflatable park for ages 5 and over. Crazy Club at Superbowl UK has a dedicated toddler play frame separate from its main frame for ages 4 to 12, and runs Creative Tots Club toddler mornings on Mondays and Thursdays in term time from 9am to 11am. [Clip 'n Climb Ipswich](/soft-play/ipswich/clip-n-climb-ipswich-indoor-rock-climbing-centre) suits younger children too: its three-tier soft play is for ages 7 and under, open every day except Mondays in term time.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Partyman World of Play](/soft-play/ipswich/partyman-world-of-play) runs hosted parties for ages 1 to 13: Partyman Time costs £12.95 per child off-peak and £15.95 at peak, for a 2-hour party with a cold food buffet, unlimited squash, a party host, free adults, invitations and thank-you cards, a gift for the birthday child and party area hire, with a minimum of 12 children. Themed versions add an activity — Sand Art is £15.25 off-peak and £18.45 at peak — and private hire packages run from £285 (Bronze, exclusive venue hire) to £390 (Platinum, with host, pinata or mascot visit, balloon decoration and unlimited squash).",
        "[Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich) offers 11 party types, including Adventure Play, laser-tag, Nerf and TeddyTastic parties. Its booking page lists the Adventure Play Party at £18 per child, with unlimited play in the indoor centre and use of the inflatable park, a hot or cold meal, ice-cream dessert, squash, a party room, a host, party hats and party bags, for ages 11 and under with a minimum of 10 children; the TeddyTastic Picnic Party is £20 per child on its own website. A laser-tag party is listed at £21 per child by a third-party listing. [Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) runs a Soft Play Party at £12.00 per person and a Toddler Takeover party from £14.45 per person for ages 1 to 6, both with a minimum of 10 guests, plus Essential parties at £16.95, Classic at £17.95, Premium at £22.95 and Ultimate at £26.95 per person for ages 4 and over.",
        "[Goals Ipswich](/soft-play/ipswich/goals-ipswich) at Suffolk New College, College Drive off Grimwade Street (IP4 1LT), rated 4.4 from 636 reviews, runs football birthday parties for ages 5 to 15: two hours of five-a-side on floodlit pitches with a party host, food, drinks and a private party area, from £18 per child for 10 children. [Mini Monsters Ipswich](/soft-play/ipswich/mini-monsters-ipswich) offers exclusive private party hire at weekends and mini party packages on weekdays during opening hours, but publishes no party prices. Cub Cafe, not yet listed in our directory, offers party hire with a children's party meal add-on at £4.95 per child.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "[Partyman World of Play](/soft-play/ipswich/partyman-world-of-play) runs free SEND sessions where the whole venue is closed just for families with special needs: Sunday mornings from 9am to 10am, twice a month (6 and 20 December 2026 are the next dates), plus Thursday evenings during school holidays. Proof of diagnosis is required. Its SEN admission price during normal hours is £5.25 off-peak and £6.50 at peak for ages up to 13.",
        "[Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) runs SEN Sessions on Mondays from 6pm to 7pm, from £12.00: a quieter, capped session with no music and reduced lighting, designed for autism groups and families who want a calmer environment, with free companion tickets for carers with valid ID. Inflata Nation, not yet listed in our directory, runs Disability Friendly sessions and Inflata Tots classes — check its booking panel for times, as no prices are published. World of Play in Ixworth, near Bury St Edmunds, is listed as SEN-friendly in our data — call ahead to confirm current session times. If your child needs a quieter visit, term-time weekday mornings are generally the calmest time at all of these venues.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Ipswich has a full-size trampoline park. [Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) at Anglia Retail Park, Bury Road (IP1 5QP) is a 50,000 square foot park with wall-to-wall trampolines, a giant airbag, battle beam, Wipeout, tumble track, giant slides, inflatable obstacles and a ninja course. Open Jump is for ages 4 and over at £14.95 for 60 minutes, £18.95 for 90 minutes and £20.95 for 120 minutes — the soft play ticket is separate and does not include the trampolines. In term time it is open Monday 3.30pm to 7pm, Tuesday to Thursday 3.30pm to 6.30pm, Friday 10am to 8pm, Saturday 9am to 8pm and Sunday 9am to 5pm; in school holidays it opens at 9am Monday to Thursday.",
        "Inflata Nation at Cardinal Park (IP1 1AX), not yet listed in our directory, is the other big bounce option: an inflatable theme park with 11-metre slides, an Obstaball course and a ball pit lagoon, plus an under-4s area. Sessions are one hour and advance booking is recommended; its own site gives opening times only through its booking tool. [Tenpin Ipswich](/soft-play/ipswich/tenpin-ipswich) at Gloster Road, Martlesham Heath (IP5 3RJ), rated 4.1 from 813 reviews, is the late-night option for older children: 20 bowling lanes, open Monday to Thursday 10am to 11pm, Friday and Saturday 10am to midnight and Sunday 10am to 11pm. [Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich) suits older children too, with laser tag and an inflatable park for ages 4 to 15 — children aged 12 to 15 must be with siblings aged 11 or under, and the maximum age is 15. [Clip 'n Climb Ipswich](/soft-play/ipswich/clip-n-climb-ipswich-indoor-rock-climbing-centre) adds climbing walls alongside its soft play, and [Goals Ipswich](/soft-play/ipswich/goals-ipswich) offers five-a-side football for ages 5 to 15.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Ipswich?',
        answer:
          "The cheapest published child entry is at [Partyman World of Play](/soft-play/ipswich/partyman-world-of-play): £1.95 off-peak for children aged 6 months and over, rising to £2.85 at peak. For ages 1 to 3 it is £5.15 off-peak and £6.95 at peak, and for ages 4 to 13 it is £6.50 off-peak and £8.95 at peak, with adults £2.45 off-peak and £3.95 at peak. Under-1s go free at [Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich), according to its booking page. [Mini Monsters Ipswich](/soft-play/ipswich/mini-monsters-ipswich) publishes no entry price, so ask them directly before you go.",
      },
      {
        question: 'Where is the best soft play for toddlers in Ipswich?',
        answer:
          "[The Play Den](/soft-play/ipswich/the-play-den) is built entirely for ages 0 to 7, in a calm space with role play, messy play, a sensory room and STEM activities, in bookable sessions from £7.50 per child in the afternoon. [Mini Monsters Ipswich](/soft-play/ipswich/mini-monsters-ipswich) is a small, friendly centre for ages 0 to 8, open for general play Wednesdays to Fridays from 10am to 2.30pm. [Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) runs Toddler Takeover sessions for ages 1 to 6, and Cub Cafe, not yet listed in our directory, is a play space for ages 0 to 4 with a separate baby area for pre-walkers at £4.25 per child.",
      },
      {
        question: 'Can I book a birthday party at soft play in Ipswich?',
        answer:
          "Yes. [Partyman World of Play](/soft-play/ipswich/partyman-world-of-play) runs hosted parties for ages 1 to 13 from £12.95 per child off-peak (£15.95 at peak), with a minimum of 12 children, and private hire from £285. [Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich) lists its Adventure Play Party at £18 per child on its booking page and its TeddyTastic Picnic Party at £20 per child, with a minimum of 10 children. [Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) runs a Soft Play Party at £12.00 per person and a Toddler Takeover party from £14.45 per person. [Goals Ipswich](/soft-play/ipswich/goals-ipswich) runs football parties for ages 5 to 15 from £18 per child.",
      },
      {
        question: 'Is there SEN-friendly soft play in Ipswich?',
        answer:
          "Yes. [Partyman World of Play](/soft-play/ipswich/partyman-world-of-play) runs free SEND sessions with the whole venue closed to the public, on Sunday mornings from 9am to 10am twice a month, plus Thursday evenings in school holidays; proof of diagnosis is required, and its SEN admission price is £5.25 off-peak and £6.50 at peak. [Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) runs SEN Sessions on Mondays from 6pm to 7pm from £12.00, with no music, reduced lighting and free companion tickets for carers. Inflata Nation runs Disability Friendly sessions — check its booking panel for times.",
      },
      {
        question: 'Is there a trampoline park in Ipswich?',
        answer:
          "Yes. [Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) at Anglia Retail Park, Bury Road (IP1 5QP) is a 50,000 square foot park with wall-to-wall trampolines, a giant airbag, Wipeout, giant slides and a ninja course. Open Jump is for ages 4 and over at £14.95 for 60 minutes, £18.95 for 90 minutes and £20.95 for 120 minutes. Its soft play is a separate ticket for ages 6 and under. Inflata Nation at Cardinal Park is an inflatable theme park with 11-metre slides and an under-4s area, with one-hour sessions bookable in advance.",
      },
      {
        question: 'What soft play in Ipswich is open latest?',
        answer:
          "[Jump In by AirHop Adventure & Trampoline Park Ipswich](/soft-play/ipswich/jump-in-by-airhop-adventure-trampoline-park) is open latest for soft play and trampolining, until 8pm on Fridays and Saturdays (9am to 8pm), and until 7pm on Mondays in term time. [Partyman World of Play](/soft-play/ipswich/partyman-world-of-play) stays open until 6.30pm on Mondays, Thursdays and Fridays and until 6pm at weekends, and is closed on Tuesdays and Wednesdays. [Play2Day, Ipswich](/soft-play/ipswich/play2day-ipswich) closes at 6pm, and [Mini Monsters Ipswich](/soft-play/ipswich/mini-monsters-ipswich) closes at 2.30pm. For a late evening out, [Tenpin Ipswich](/soft-play/ipswich/tenpin-ipswich) bowling stays open until midnight on Fridays and Saturdays.",
      },
      {
        question: 'Is there soft play near Ipswich town centre?',
        answer:
          "Yes. [The Play Den](/soft-play/ipswich/the-play-den) at 28 Silent Street (IP1 1TF) is in the town centre, close to the bus station, and [Partyman World of Play](/soft-play/ipswich/partyman-world-of-play) at 9 Cavendish Street (IP3 8AX) is a short walk from the centre. Cub Cafe at 11c St Peter's Street (IP1 1XF) is also central, and Crazy Club at Superbowl UK is inside the Buttermarket Centre on St Stephens Lane (IP1 1DT), with Inflata Nation at Cardinal Park (IP1 1AX) just off the town centre. [Mini Monsters Ipswich](/soft-play/ipswich/mini-monsters-ipswich) is on Farthing Road (IP1 5AP), a short drive west of the centre. The Play Den has no parking on site — the nearest car parks are the Buttermarket, Rose Lane and Cromwell Square.",
      },
    ],
  },
  glasgow: {
    // Glasgow verified guide, rewritten 8 December 2026 from each venue's own website.
    // Prices verified from own sites 8 Dec 2026: WeePlay, Bubbles, Soft Play at Kelvin Hall,
    // Fun Street, City Kids, Sportykids, Play Town, Adventure Planet Paisley, i-Play Clydebank,
    // Pandamonium, Kiltoonies, Kids Complex, Thistles & Tykes (party price only).
    // Third-party transcriptions [VERIFY against own site]: Ruff and Tumble entry and party
    // prices (own site does not show prices in text); Wonder World Glasgow and East Kilbride
    // entry prices (own prices sit behind the Roller booking platform, and third-party
    // transcriptions conflict — dayoutwiththekids says off-peak 3-12 £8.50 / peak £11.95,
    // Kidify/kidsdayout say £14.95 flat); Inflata Nation Glasgow 1-hour prices (£8.99 under-4,
    // £12.99 4+ — matches its own parties page, but older listings still show £5.99/£9.99);
    // Thistles & Tykes standard ticket £8.50 incl. 2 adults (bonniedaysout, checked 29 Sep 2026);
    // i-Play ASN Night £10 play-only / £15 play & eat (Facebook post via glartent).
    // No current price published: The Wee Play Place (booking site only; a Feb 2025 review
    // reported under-3s £2.50, over-3s £9.00, adults £1.50); Jurassic Jungle party price;
    // i-Play party price; Kelvin Hall party price.
    // Wrong-town filings named in the guide: Adventure Planet is in Paisley (PA3);
    // Pandamonium is in Erskine (PA8); Thistles & Tykes is in Renfrew (PA4); Kids Complex
    // is in Cambuslang (G72); Kiltoonies is in Kilsyth (G65); The Wee Play Place is in
    // Alexandria (G83); i-Play is in Clydebank (G81); Wonder World East Kilbride is in
    // East Kilbride (G74); Play Town is in Bishopbriggs (G64); City Kids is in Stepps (G33).
    // Missing from the data [VERIFY] adds: Wild Adventure Soft Play Drumchapel (40 Dunkenny Rd,
    // 4.4 from 177 reviews), Playtopia Indoor Play Glasgow (59 James St, 4.1 from 44 — role
    // play Tiny Town plus soft play), Bouncy Bees (Suite 23, 60 Mollinsburn St, 4.9 from 55),
    // Fun World Glasgow (1273 Pollokshaws Rd, G41 3RR, babies to 10 years), Dumbreck Outdoor
    // Playbarn (82 Dumbreck Rd, ages 1-7, £10 per child + guardian, 2-hour sessions — an
    // outdoor/indoor playbarn, not a soft play frame). Nearby but not Glasgow: Wains World
    // (Coatbridge), Monkey Madness (Clydebank). Ryze Glasgow (120 Portman St) — Wikipedia says
    // it closed in September 2020, but Yelp and itison still list it [VERIFY open status].
    // Data [VERIFY]s: Kids Complex phone 0141 641 5673 vs own site 0141 378 6136; Thistles &
    // Tykes address repeats the postcode twice; Bubbles hours data 9:30am-6pm vs own site
    // footer 9:30am-7pm; Wonder World Glasgow hours data 10am-6pm vs own structured data
    // 9am-5pm vs dayoutwiththekids 9:30am-6:15pm; Inflata Nation data hours (Mon-Thu 1-5pm)
    // conflict with third-party opening hours (to 8pm/9pm); Adventure Planet data says Tue/Wed
    // closed but own site says open 7 days in school holidays; Pandamonium data Sunday
    // 9:30am-3:30pm vs own contact page 9:30am-5:30pm; Ruff and Tumble data Sat/Sun close
    // 3:30pm vs evepla 5pm and nappymap 4pm; Jurassic Jungle baby price own homepage £1 vs
    // own party PDF £2; City Kids own site now £7.95/£3 vs older listings £4.50/free; i-Play
    // Kidify shows older lower prices than the own site; Kids Complex Kidify shows older
    // £10.95/£12.95 vs own site £11.95/£13.95.
    // Blog post best-soft-play-in-glasgow removed; 301 added to /soft-play/glasgow.
    // No venue outside the 19-row list is linked.
    verifiedOn: '8 December 2026',
    contentUpdated: '2026-12-08',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'edinburgh', label: 'Edinburgh' },
      { slug: 'hamilton', label: 'Hamilton' },
    ],
    sections: [
      { heading: 'Soft play in Glasgow: where it is', paragraphs: [
        "Glasgow itself has nine soft play centres, and the rest of the venues filed under Glasgow are in the towns around it — Paisley, Erskine, Renfrew, Cambuslang, Kilsyth, Alexandria, Clydebank, East Kilbride, Bishopbriggs and Stepps. They are all listed below, but named in their real town so you know how far you are actually travelling. In the city, [Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) on Argyle Street in the West End is the closest to the centre, next to Kelvingrove Art Gallery and Museum, and [Bubbles Softplay Centre & Party Venue](/soft-play/glasgow/bubbles-softplay-centre-party-venue-glasgow) is in Partick, between Partick station and Kelvin Hall. [WeePlay](/soft-play/glasgow/weeplay-soft-play-party-venue-glasgow) is in Parkhead in the East End, on Duke Street, and [Jurassic Jungle](/soft-play/glasgow/jurassic-jungle-glasgow) is at The Point on Saracen Street in Possilpark, on the north side.",
        "In the south of the city are [Fun Street Soft Play Glasgow](/soft-play/glasgow/fun-street-soft-play) inside Silverburn Shopping Centre, [Ruff and Tumble Softplay](/soft-play/glasgow/ruff-and-tumble-softplay-new-and-improved-glasgow) on Shawbridge Street in Pollokshaws, [Sportykids Softplay](/soft-play/glasgow/sportykids-softplay-glasgow) on Spiersbridge Road in Thornliebank, and [Wonder World Soft Play Glasgow](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue) and [Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) almost next door to each other in Kinning Park, on Middlesex Street and Portman Street. Wonder World is the most-reviewed venue on the list, at 4.2 stars from 2,261 Google reviews.",
        "Around the city: [Adventure Planet Paisley](/soft-play/glasgow/adventure-planet-paisley-glasgow) is in Paisley (PA3), rated 4.9 from 1,721 reviews — the joint best-reviewed venue on the list. [Pandamonium Play Centre](/soft-play/glasgow/pandamonium-play-centre-glasgow) is in Erskine (PA8), [Thistles & Tykes](/soft-play/glasgow/thistles-and-tykes) is in Renfrew (PA4), [Kids Complex](/soft-play/glasgow/kids-complex-glasgow) is in Cambuslang (G72), [Kiltoonies](/soft-play/glasgow/kiltoonies-glasgow) is in Kilsyth (G65), [The Wee Play Place Soft Play and Cafe](/soft-play/glasgow/the-wee-play-place-soft-play-and-cafe-glasgow) is in Alexandria (G83), [i-Play Centres Ltd](/soft-play/glasgow/i-play-centres-ltd-glasgow) is in Clydebank (G81), [Wonder World Soft Play East Kilbride](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue-east-kilbride-glasgow) is in East Kilbride (G74), [Play Town Softplay](/soft-play/glasgow/play-town-softplay-glasgow) is in Bishopbriggs (G64) and [City Kids Adventure Play](/soft-play/glasgow/city-kids-adventure-play-glasgow) is in Stepps (G33), on the north-east fringe. There are also Glasgow venues not on this page yet: Wild Adventure Soft Play in Drumchapel, Playtopia on James Street, Bouncy Bees on Mollinsburn Street and Fun World on Pollokshaws Road — check them before you go, as they are not listed here yet.",
      ] },
      { heading: 'Prices: what soft play costs in Glasgow', paragraphs: [
        "The cheapest entry in Glasgow is [Ruff and Tumble Softplay](/soft-play/glasgow/ruff-and-tumble-softplay-new-and-improved-glasgow) on weekday mornings before 12pm: £2 for under-1s, £3.50 for 3s and under and £4.50 for ages 4 and over, with adults £1 — though those figures are a third-party transcription of its prices, as its own site does not show them in text, so check before you go. After 12pm on weekdays it is £3, £4.50 and £5, and at weekends £3, £5.50 and £6.50. The cheapest price published on a venue's own site is [Bubbles Softplay Centre & Party Venue](/soft-play/glasgow/bubbles-softplay-centre-party-venue-glasgow) in Partick: £5 for its Early Riser session, 9.30am to 11.30am Monday to Friday. Prices below are as published on each venue's own website on 8 December 2026, except where noted; check before you travel.",
        "[Bubbles Softplay Centre & Party Venue](/soft-play/glasgow/bubbles-softplay-centre-party-venue-glasgow) charges £1 for under-12-month-olds and £7 for ages 1 to 9, with all-day play Monday to Friday and 2-hour sessions at weekends and in holidays, and a Play & Eat deal at £10. Adults go free. [WeePlay](/soft-play/glasgow/weeplay-soft-play-party-venue-glasgow) in Parkhead charges £3 midweek or £4 at weekends and in holidays for 6 to 11 month olds, £8 or £8.50 for ages 1 to 2, and £9.50 or £10 for ages 3 and over, with babies under 6 months free and adults £1.50 every day; its Early Riser deal gives 20% off entry from 10am to 10.30am, Monday to Friday in term time. [Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) charges £1 for under-1s, £6 off-peak or £7 at peak for 1 to 2 year olds, and £7 or £8 for 3 to 12 year olds, with adults £1; sessions last 105 minutes and peak means weekends and school holidays. [Jurassic Jungle](/soft-play/glasgow/jurassic-jungle-glasgow) charges £1 for under-12-month-olds, £6.75 for under-3s and £8.50 for over-3s, with adults free and Play & Eat at £10.75 and £11.75 — though its own party PDF lists under-1s at £2, so check the baby price before travelling. Weekday play is all day, Monday to Friday excluding holidays and weekends, otherwise sessions are 2 hours.",
        "[Fun Street Soft Play Glasgow](/soft-play/glasgow/fun-street-soft-play) at Silverburn charges £10.99 on weekdays for a child aged 3 to 12, £9.99 for a toddler aged 13 to 35 months, £5.99 for an infant aged 6 to 12 months, £1.99 for a baby under 6 months and £1.99 per adult; at weekends those become £15.99, £14.99, £7.99, £2.99 and £2.99, for 90-minute sessions. [City Kids Adventure Play](/soft-play/glasgow/city-kids-adventure-play-glasgow) in Stepps charges £3 for babies under 11 months and £7.95 for the main frame, with adults free; older third-party listings still show £4.50, so the own-site figure is the current one. [Sportykids Softplay](/soft-play/glasgow/sportykids-softplay-glasgow) in Thornliebank charges £7.50 per child, with the first supervising adult free and extra adults £1; babies who are not yet walking go free with a full-paying child (£3 without one), and there is a term-time Monday to Thursday rate of £5 per child when booked online. Sessions last 1 hour 45 minutes and must be booked online. [Play Town Softplay](/soft-play/glasgow/play-town-softplay-glasgow) in Bishopbriggs charges off-peak £3 for under-18-month-olds, £7.95 for under-3s and £9.95 for ages 3 and over, with the first adult free, extra adults £2 and babies under 6 months free; at peak times those are £4, £8.95 and £10.95, and Play & Eat is £11.95 and £13.95 off-peak or £12.95 and £14.95 at peak.",
        "[Wonder World Soft Play Glasgow](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue) does not publish entry prices on its own site — they sit behind its booking platform. Third-party transcriptions conflict: one claimed-and-verified listing gives off-peak prices of free for 0 to 6 month olds, £2 for 6 to 12 month olds, £7.50 for 12 to 36 month olds and £8.50 for ages 3 to 12, rising to £10.95 and £11.95 at peak, with spectators free; other listings give a flat £14.95 for ages 3 and over. Check the booking page for the current price. The same applies at [Wonder World Soft Play East Kilbride](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue-east-kilbride-glasgow), which also runs online-only offers — at the time of writing, Play 2 for £20 for two children aged 3 to 12, and Play & Eat 2 for £25, on weekends. [Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) also prices through its booking widget: third-party transcriptions give £8.99 for under-4s and £12.99 for ages 4 to 15 and adults for 1 hour, with a second hour at £5.99 and £8 — its own parties page confirms bounce sessions at £12.99, but older listings still show £5.99 and £9.99, so confirm the current price when booking. Spectators are free.",
        "Outside Glasgow, [Adventure Planet Paisley](/soft-play/glasgow/adventure-planet-paisley-glasgow) charges off-peak £1.50 for adults, free for 0 to 5 month olds and £3.95 for 6 to 11 month olds; Early Birds from 10am to 10.30am are £6.95 for 1 hour or £8.95 for 2 hours, and after 10.30am under-3s are £8.95 for 1 hour or £10.95 for 2 hours and ages 3 and over £10.95 or £12.95. At peak times (weekends and school holidays) 6 to 11 month olds are £4.95, under-3s £12.50 or £14.50 and ages 3 and over £14.50 or £16.50. There is no booking system — entry is first come, first served. [i-Play Centres Ltd](/soft-play/glasgow/i-play-centres-ltd-glasgow) in Clydebank charges off-peak £1 for 6 to 11 month olds, £5.50 for ages 1 to 2, £7.50 for ages 3 to 4 and £9 for ages 5 to 12, with under-5-month-olds free and adults £1; at peak those are £1, £7.50, £9.50 and £11.50, and Play & Eat is £10, £12 and £13.50 off-peak or £11.50, £13.50 and £15.50 at peak. Sessions are 2-hour slots, pre-booked online. [Pandamonium Play Centre](/soft-play/glasgow/pandamonium-play-centre-glasgow) in Erskine charges £5 for ages 0 to 4 and £8 for ages 4 and over on weekdays (Wednesday to Friday), and £9 and £12 at weekends and in school holidays, with adults £1 and a child meal add-on of £3. [Kids Complex](/soft-play/glasgow/kids-complex-glasgow) in Cambuslang charges £11.95 for ages 3 and under and £13.95 for ages 4 and over, with two adults free per child and a play & eat upgrade for £3. [Kiltoonies](/soft-play/glasgow/kiltoonies-glasgow) in Kilsyth charges £9.50 for children aged 1 to 8 for a 60-minute session, £10.50 for 90 minutes and £12 for 120 minutes, with babies aged 6 to 12 months at £1.90, £2.90 and £3.40, and over-8s and adults at £1.60; there is also a £5 weekday afternoon special, Monday to Wednesday from 1pm. [Thistles & Tykes](/soft-play/glasgow/thistles-and-tykes) in Renfrew charges a standard ticket of £8.50 per child aged 12 months to 5 years, including two adults — that figure is from a third-party guide checked in September 2026, so confirm it on its booking page. [The Wee Play Place Soft Play and Cafe](/soft-play/glasgow/the-wee-play-place-soft-play-and-cafe-glasgow) in Alexandria publishes no entry price on its booking site; a February 2025 review reported under-3s at £2.50, over-3s at £9 and adults at £1.50, which is now stale — check before you go.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) has a separate area specifically for babies and younger children, plus a sensory area, and children from 0 to 12 can use the circus-themed frame. [WeePlay](/soft-play/glasgow/weeplay-soft-play-party-venue-glasgow) has a Wee Ones Zone for babies and toddlers, with soft play mats, mirrors and low-level play, and babies under 6 months always play free. [Fun Street Soft Play Glasgow](/soft-play/glasgow/fun-street-soft-play) has a padded toddler play zone for 0 to 3 year olds next to the café, with its own front door. [Jurassic Jungle](/soft-play/glasgow/jurassic-jungle-glasgow) has a baby play area and a separate toddler frame for under-3s. [City Kids Adventure Play](/soft-play/glasgow/city-kids-adventure-play-glasgow) has a baby and toddler area for children aged 4 and under, and runs Jo Jingles music, singing and movement classes for babies and children aged 3 months to 5 years on Tuesdays and Fridays at 10.30am.",
        "[Sportykids Softplay](/soft-play/glasgow/sportykids-softplay-glasgow) is a smaller, more intimate soft play designed for toddlers, preschoolers and children in their early primary years — it says children may start to outgrow it by around 8. [Play Town Softplay](/soft-play/glasgow/play-town-softplay-glasgow) has a full enclosed baby area and a toddler play frame alongside its main frame. [Ruff and Tumble Softplay](/soft-play/glasgow/ruff-and-tumble-softplay-new-and-improved-glasgow) has a toddler area for ages 0 to 4 with its own smaller frame and toddler-sized bouncy castle, and a main area for ages 4 to 12. [Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) has a Mini Arena for under-4s and runs Adventure Tots sessions at £8.99 per child, with one parent or carer free, where pre-schoolers get the whole bouncy arena to themselves. [Bubbles Softplay Centre & Party Venue](/soft-play/glasgow/bubbles-softplay-centre-party-venue-glasgow) is for ages 0 to 9, with playrooms divided by age. For the youngest children, the role-play cafés outside the city are the best fit: [Thistles & Tykes](/soft-play/glasgow/thistles-and-tykes) in Renfrew is for ages 12 months to 5 years only, and [Kiltoonies](/soft-play/glasgow/kiltoonies-glasgow) in Kilsyth is a role-play town for ages 1 to 8, with a fire station, supermarket, vet, police station, school and hair salon.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[WeePlay](/soft-play/glasgow/weeplay-soft-play-party-venue-glasgow) runs three packages: WeeTASTIC at £15.50 per child, WeeDELUXE at £17.50 per child, and VIP Private Hire from £495 for 20 children (Monday to Thursday £495, Friday to Sunday £550, with extra children at £15 each), all with a party host, a private party room and a hot meal for every child. [Fun Street Soft Play Glasgow](/soft-play/glasgow/fun-street-soft-play) runs Ruby at £19.50, Gold at £23.50, Diamond at £26.50 and Platinum at £29.50 per child, with bespoke parties from £21 — all including 90 minutes of play, 30 minutes in a private party room, a host, a hot and cold buffet, unlimited diluting juice, invitations and party bags. [Bubbles Softplay Centre & Party Venue](/soft-play/glasgow/bubbles-softplay-centre-party-venue-glasgow) runs a Scuba Party at £200 for 14 children, a SurfBoard party at £99 for 10 children (4pm to 5pm, Monday to Thursday) and a Submarine Exclusive at £350 Monday to Thursday or £399 Friday to Sunday for 20 children, with exclusive use of the centre from 5pm to 7pm. [City Kids Adventure Play](/soft-play/glasgow/city-kids-adventure-play-glasgow) runs a Classic party at £14.95 per person and a Deluxe party at £16.95, both for a minimum of 10 children, with 2 hours, a hot meal, ice cream and unlimited soft drinks.",
        "[Play Town Softplay](/soft-play/glasgow/play-town-softplay-glasgow) runs a Peak party at £275 for 15 children (£15 per additional child) and exclusive hire at £450 for up to 20 children (£17.50 per additional child), with a dedicated host, private party rooms and unlimited juice. [Sportykids Softplay](/soft-play/glasgow/sportykids-softplay-glasgow) runs daytime parties at £250 for a minimum of 15 children on Fridays to Sundays and in school holidays, or £175 Monday to Thursday in term time, with £8 per child after that; exclusive hire is £350 or £275 for a minimum of 20 children, from 6pm to 7.45pm. [Ruff and Tumble Softplay](/soft-play/glasgow/ruff-and-tumble-softplay-new-and-improved-glasgow) runs Bronze at £10.95, Silver at £12.45, Gold at £12.95 and Glow at £14.45 per child, with exclusive hire at £350 standard or £450 glow — those figures are third-party transcriptions, so confirm them with the venue. [Kids Complex](/soft-play/glasgow/kids-complex-glasgow) runs parties from £215.40, with Play & Eat, laser tag and Ultimate packages listed by third parties at £16.95, £18.95 and £19.95 per person — confirm the current packages with the venue. [Wonder World Soft Play Glasgow](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue) and [Wonder World Soft Play East Kilbride](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue-east-kilbride-glasgow) run Standard parties from £12.95 per child Monday to Thursday and Premium parties from £16.95, with 90 minutes of play, a private party room and a party greeter.",
        "Outside the city, [Adventure Planet Paisley](/soft-play/glasgow/adventure-planet-paisley-glasgow) charges £19.95 per person off-peak or £22.95 at peak for its parties. [Pandamonium Play Centre](/soft-play/glasgow/pandamonium-play-centre-glasgow) in Erskine charges £200 for Friday parties or Saturday and Sunday morning parties, and £250 for weekend parties, for up to 20 children, with extra children at £13.50 each and a free return pass for the birthday child. [Kiltoonies](/soft-play/glasgow/kiltoonies-glasgow) in Kilsyth charges £265 for a Standard party with 90 minutes of exclusive hire, or £365 for an Enhanced party with 120 minutes. [Thistles & Tykes](/soft-play/glasgow/thistles-and-tykes) in Renfrew offers one package from £340, with full private hire of the whole venue for 90 minutes for up to 20 little guests, with extra children at £10 each. [Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) offers a non-food party — party room hire with a host for £75 off-peak or £85 at peak, with bounce sessions at £12.99 — and party packages from around £15 to £17 per child, though the package figures are third-party, so check with the venue. [Jurassic Jungle](/soft-play/glasgow/jurassic-jungle-glasgow), [i-Play Centres Ltd](/soft-play/glasgow/i-play-centres-ltd-glasgow) and [Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) all run parties but do not publish a party price on their own sites — ask them directly for a quote.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "[Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) runs sessions for people with additional support needs on Wednesdays, with reduced capacity and sound levels and additional sensory toys available, and it also has a dedicated sensory room. [Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) runs Disability Friendly sessions, where the environment is quieter and calmer with the music turned down low — check its booking tool for current times. [Thistles & Tykes](/soft-play/glasgow/thistles-and-tykes) in Renfrew runs dedicated SEN sessions, providing a calm, welcoming space with softened lighting for its under-5s play area. [i-Play Centres Ltd](/soft-play/glasgow/i-play-centres-ltd-glasgow) in Clydebank runs ASN Nights, listed on its social pages at £10 per child for play only or £15 for play & eat, with one free adult per booking — confirm the next date with the venue, as the price is from a social post rather than its own site.",
        "None of the other dedicated soft play centres in Glasgow publishes a regular SEN session time. [Wonder World Soft Play Glasgow](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue) has a dedicated sensory room for children who need a calming break, and [Wonder World Soft Play East Kilbride](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue-east-kilbride-glasgow) has a Peppa Pig area for babies and toddlers. As everywhere, term-time weekday mornings are generally the quietest time to visit, and several venues run quieter provision without advertising it, so ask before you go.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "[Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) in Kinning Park is the only dedicated inflatable park in the list, with an 11-metre slide, a ball pit blaster, an obstacle course and a Mini Arena for under-4s. [Adventure Planet Paisley](/soft-play/glasgow/adventure-planet-paisley-glasgow) combines soft play with inflatables and a 20-foot drop slide, with a main play area for ages 3 to 16. [Kids Complex](/soft-play/glasgow/kids-complex-glasgow) in Cambuslang suits older children too, with laser tag, a football pitch, game machines, inflatables and a big tube slide alongside its play frame. [Wonder World Soft Play Glasgow](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue) has go-karts, a train, a Volcano slide, a ninja course and an inflatable, plus a sensory room and a bigger toddler area. [WeePlay](/soft-play/glasgow/weeplay-soft-play-party-venue-glasgow) has a Sports Arena with a five-a-side astroturf pitch, basketball hoops and inflatables for children with energy to burn. [i-Play Centres Ltd](/soft-play/glasgow/i-play-centres-ltd-glasgow) in Clydebank has an adventure frame for ages 5 to 12 alongside its toddler area for 0 to 4s.",
        "One name to be careful with: Ryze Glasgow, the trampoline park on Portman Street, is listed by Wikipedia as having closed in September 2020 after a dispute with its landlord, although some listings still show it as open — check before you travel, as it is not listed as a live venue here. For older children who have outgrown soft play frames, [Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) and [Adventure Planet Paisley](/soft-play/glasgow/adventure-planet-paisley-glasgow) are the best bets in and around the city, with [Kids Complex](/soft-play/glasgow/kids-complex-glasgow) in Cambuslang the pick for laser tag and football.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Glasgow?',
        answer:
          "The cheapest is [Ruff and Tumble Softplay](/soft-play/glasgow/ruff-and-tumble-softplay-new-and-improved-glasgow) in Pollokshaws on weekday mornings before 12pm: £3.50 for 3s and under and £4.50 for ages 4 and over, with under-1s at £2 and adults £1 — though those figures are a third-party transcription, so check with the venue. The cheapest price published on a venue's own site is [Bubbles Softplay Centre & Party Venue](/soft-play/glasgow/bubbles-softplay-centre-party-venue-glasgow) in Partick, at £5 for its Early Riser session, 9.30am to 11.30am Monday to Friday. [Kiltoonies](/soft-play/glasgow/kiltoonies-glasgow) in Kilsyth also runs a £5 weekday afternoon special, Monday to Wednesday from 1pm.",
      },
      {
        question: 'Where is the best soft play for toddlers in Glasgow?',
        answer:
          "[Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) has a separate area for babies and younger children plus a sensory area, and charges £6 off-peak for 1 to 2 year olds. [WeePlay](/soft-play/glasgow/weeplay-soft-play-party-venue-glasgow) has a Wee Ones Zone for babies and toddlers, and [Fun Street Soft Play Glasgow](/soft-play/glasgow/fun-street-soft-play) has a padded toddler zone for 0 to 3 year olds. [Sportykids Softplay](/soft-play/glasgow/sportykids-softplay-glasgow) is designed for toddlers and preschoolers, and [City Kids Adventure Play](/soft-play/glasgow/city-kids-adventure-play-glasgow) has a baby and toddler area for under-4s plus Jo Jingles classes. For under-5s only, [Thistles & Tykes](/soft-play/glasgow/thistles-and-tykes) in Renfrew is a role-play café for ages 12 months to 5 years.",
      },
      {
        question: 'Can I book a birthday party at soft play in Glasgow?',
        answer:
          "Yes. [WeePlay](/soft-play/glasgow/weeplay-soft-play-party-venue-glasgow) runs parties from £15.50 per child, [City Kids Adventure Play](/soft-play/glasgow/city-kids-adventure-play-glasgow) from £14.95 per person, [Fun Street Soft Play Glasgow](/soft-play/glasgow/fun-street-soft-play) from £19.50 per child, and [Bubbles Softplay Centre & Party Venue](/soft-play/glasgow/bubbles-softplay-centre-party-venue-glasgow) runs a Scuba Party at £200 for 14 children. [Wonder World Soft Play Glasgow](/soft-play/glasgow/wonder-world-soft-play-and-kids-group-party-venue) runs Standard parties from £12.95 per child Monday to Thursday. Outside the city, [Adventure Planet Paisley](/soft-play/glasgow/adventure-planet-paisley-glasgow) charges £19.95 off-peak per person, [Pandamonium Play Centre](/soft-play/glasgow/pandamonium-play-centre-glasgow) in Erskine charges £200 to £250 for up to 20 children, and [Thistles & Tykes](/soft-play/glasgow/thistles-and-tykes) in Renfrew offers private hire from £340.",
      },
      {
        question: 'Is there SEN-friendly soft play in Glasgow?',
        answer:
          "Yes. [Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) runs sessions for people with additional support needs on Wednesdays, with reduced capacity and sound levels and extra sensory toys, and it has a dedicated sensory room. [Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) runs Disability Friendly sessions with the music turned down low. [Thistles & Tykes](/soft-play/glasgow/thistles-and-tykes) in Renfrew runs dedicated SEN sessions with softened lighting, and [i-Play Centres Ltd](/soft-play/glasgow/i-play-centres-ltd-glasgow) in Clydebank runs ASN Nights — confirm the next date with the venue, as the price is from a social post.",
      },
      {
        question: 'Is there a trampoline park in Glasgow?',
        answer:
          "Yes. [Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) in Kinning Park is an inflatable park with an 11-metre slide, a ball pit blaster and an obstacle course, plus a Mini Arena for under-4s. [Adventure Planet Paisley](/soft-play/glasgow/adventure-planet-paisley-glasgow) in Paisley combines soft play with inflatables and a 20-foot drop slide. Note that Ryze Glasgow, the trampoline park on Portman Street, is listed as having closed in September 2020, although some listings still show it as open — check before you travel.",
      },
      {
        question: 'What soft play in Glasgow is open latest?',
        answer:
          "[Inflata Nation Soft Play Inflatable Park Glasgow](/soft-play/glasgow/inflata-nation-soft-play-inflatable-park) is listed by third parties as open until 9pm on Fridays and Saturdays, though its own site does not show opening hours in text, so confirm the time before you go. Among the dedicated soft play centres, [Jurassic Jungle](/soft-play/glasgow/jurassic-jungle-glasgow) is open until 7pm every day, and [Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) is open until 7pm on weekdays. [Adventure Planet Paisley](/soft-play/glasgow/adventure-planet-paisley-glasgow) is open until 7pm on Fridays and Saturdays. Most soft play centres close by 6pm.",
      },
      {
        question: 'Is there soft play near Glasgow city centre?',
        answer:
          "There is no soft play centre in the city centre itself. The closest is [Soft Play at Kelvin Hall](/soft-play/glasgow/softplay-at-kelvinhall-glasgow) on Argyle Street in the West End, next to Kelvingrove Art Gallery and Museum, open weekdays 9.30am to 7pm and weekends 9am to 5.30pm in 105-minute sessions. [Bubbles Softplay Centre & Party Venue](/soft-play/glasgow/bubbles-softplay-centre-party-venue-glasgow) in Partick is a short walk from Partick station, and [WeePlay](/soft-play/glasgow/weeplay-soft-play-party-venue-glasgow) is in Parkhead in the East End, open 10am to 6pm every day with no booking needed.",
      },
    ],
  },
  sheffield: {
    // Sheffield verified guide, written 8 December 2026 from each venue's own website.
    // Prices verified from own sites 8 Dec 2026: Monkey Bizness, Play Valley (booking
    // site), Medieval Mayhem, Fun House, Curious Kids Town (old pricing page),
    // Runaround (pricing page, crawled 5 Dec 2026), Playroom, PandyLand, Sam's Space,
    // Treasure Island, Ninja Warrior, Rock Up (soft play), Big Apple (Rotherham),
    // Gulliver's Valley (Rotherham), Tiny Town (tinytownuk.co.uk), Story Teller
    // Wacky Warehouse (Rotherham). Playmania, Playtimes Playtown, Trip 2 Town and
    // Rattle & Roll publish no entry price on their own sites — Playmania's own site
    // lists parties only (from £99 for up to 10 children); third-party prices for
    // Playmania conflict wildly (£5.95 / £7.45 / £8.95) [VERIFY]. Playtimes role play
    // sessions are £11.95 on Hoop (third-party) vs £8.95 in an old Mumbler listing
    // [VERIFY]. Trip 2 Town publishes no prices at all, including parties.
    // Playroom's own site conflicts with itself: one page gives weekend over-3s
    // £10.95 and infants £4.95, another gives weekend toddler over-1 £9.50 and
    // infants £4.50 [VERIFY]. Curious Kids Town additional-adult price is £3.75 on
    // its own old pricing page but £3.00/£3.50 on third-party listings [VERIFY].
    // Ninja Warrior's own pages disagree on hours (homepage 10am–6pm, Mon–Thu;
    // booking pages and third parties say 12–7.30pm Mon, closed Tue) [VERIFY].
    // Rock Up data hours say Tue/Thu closed, but its own site says Tue/Thu
    // 10.30am–5.30pm soft play only [VERIFY]. Playmania data hours (9.30am–3pm)
    // conflict with its own site (Mon–Fri 9.30am–2pm, weekends 9.30–2.30pm)
    // [VERIFY]. Sam's Space data Saturday hours (10.30am–5.30pm) are private hire
    // only, not general play [VERIFY]. Big Apple Sunday hours: own site 10am–6pm
    // vs data 10am–5pm [VERIFY]. Monkey Bizness data postcode S9 2DD vs own site
    // S9 2EP [VERIFY]. Play Valley Sheffield's own site says ages up to 10, not
    // 12 as in the data [VERIFY]. Curious Kids Town data session times differ from
    // its own site's current timetable [VERIFY]. PandyLand data Thursday hours
    // (9am–3.30pm) vs own site Mon–Fri 9.30am–5pm [VERIFY]. Trip 2 Town's own
    // pages disagree on whether the 4–5.30pm session runs Thursdays only or daily
    // [VERIFY]. Gulliver's Valley data hours (10am–2pm weekdays) are term-time
    // Gully Town Tots-only hours, not full-park hours [VERIFY].
    // Wrong-town filings named in their real towns: Rotherham — Big Apple Play City
    // (S60), Camelot Play Castle (S60), Story Teller Wacky Warehouse (S60),
    // Bright Stars Play Space (S62), Funny Farm (S62), Play-World Explorers (S62),
    // Jump Inc by AirHop Rotherham (S62), Gulliver's Valley (S26) and Vintage Tack
    // Room & Play Barn, Aston (S26); Chesterfield — Chester's Den (S41), Sugar Snap
    // Play (S41), The Jungle Playcentre (S41), Tiny Town Soft Play (S40), Go! Active
    // @ The Arc, Staveley (S43), Healthy Living Centre, Staveley (S43), Tiny Town
    // Barlborough (S43); Dinnington (S25) — Play Valley Dinnington, Tiny Town Ltd;
    // Worksop — The Canch (S80, a park, not soft play), Romans Rest Wacky Warehouse
    // (S81); Buxton (SK17) — Busy Little Monsters, Little Rascals, Pavilion Gardens
    // (a park, not soft play); Eckington/Killamarsh (S21) — Eckington Active,
    // Killamarsh Active (leisure centres); Dronfield (S18) — Chequers Wacky Warehouse.
    // Missing from the data: Jungle Monkeys (Deepcar, S36 2UZ — own site: 1–6 years
    // £5.95, under-1s £1.50, under-6-months free with a paying sibling, adults free,
    // 2-hour sessions, Mon–Fri 9.30am–2.30pm, weekends 9–11.30am; parties £150
    // standard / £199 themed for up to 15 children from a third-party listing
    // [VERIFY]); Bounce Sheffield (17 March Street, S9 5DQ — trampoline park, Open
    // Jump £8 for 1 hour, SEN sessions, toddler jump; price from third-party
    // listings [VERIFY against own site]); TopJump Inflatable Park (Little London
    // Road, S8 0UH — own site: Open Session £11 per person online, 1 hour, ages 2+,
    // TopTots sessions, SEN sessions on Sundays per the council directory);
    // AirHop Adventure & Trampoline Park Sheffield, Meadowhall (Vulcan Road,
    // S9 1EW — own site: Open Jump 60 from £15.95, Open Jump 90 from £20.95, ages
    // 4+, Toddler Takeover ages 1–6, SEN sessions); Tinker Tots (Fives Court,
    // Hillsborough Barracks, S6 2GZ — role-play café for ages 0–5, Mon–Sat
    // 9.30am–2pm, Sun closed; entry price behind its booking system [VERIFY]).
    // Air Haus (Vulcan Road, Meadowhall) is NOT listed as open: its own site says
    // "AIR HAUS IS CURRENTLY CLOSED" [VERIFY still closed]. Jungle Mania Play Centre
    // (Coleford Road, Darnall, S9 5NF) is the former occupant of Play Valley
    // Sheffield's unit and is shown as temporarily/recently closed [VERIFY] — do not
    // add it. Blog post best-soft-play-in-sheffield removed; 301 added to
    // /soft-play/sheffield. towns.json gives Sheffield 31 venues but the batch list
    // has 43 rows [VERIFY count].
    verifiedOn: '8 December 2026',
    contentUpdated: '2026-12-08',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'leeds', label: 'Leeds' },
      { slug: 'doncaster', label: 'Doncaster' },
      { slug: 'barnsley', label: 'Barnsley' },
    ],
    sections: [
      { heading: 'Soft play in Sheffield: where it is', paragraphs: [
        "Sheffield's biggest soft play centres cluster around Meadowhall and the east of the city. [Monkey Bizness Sheffield](/soft-play/sheffield/monkey-bizness) is at Valley Centertainment on Broughton Lane (S9), rated 4.2 from 1,143 Google reviews, and [Play Valley Sheffield](/soft-play/sheffield/play-valley-sheffield-soft-play-centre-kids-parties) is on Coleford Road in Darnall (S9), rated 4.7 from 721 reviews, with a three-storey junior frame, a gated toddler area, role play and a sensory space for children up to 10. Also in S9 are [Playtimes Playtown Sensory & Imaginary Role Play Centre](/soft-play/sheffield/playtimes-playtown-sensory-and-imaginary-role-play-centre) on Leigh Street, a role-play mini town with an under-the-sea sensory room for ages 0 to 6, and the adventure venues at Meadowhall — [Ninja Warrior UK Adventure (Sheffield)](/soft-play/sheffield/ninja-warrior-uk-adventure-sheffield) on the retail park and [Rock Up climbing centre Meadowhall](/soft-play/sheffield/rock-up-climbing-centre-meadowhall) in The Atrium, which has climbing walls plus soft play for ages 6 and under.",
        "Near the city centre are [Playroom Soft Play Centre Sheffield](/soft-play/sheffield/playroom-soft-play-centre) on St Mary's Gate (S2), with soft play, a Neon Floor and a climbing wall, [Medieval Mayhem](/soft-play/sheffield/medieval-mayhem) on Neepsend Lane (S3), a castle-themed centre with Sheffield's tallest frame and four slides, and [Curious Kids Town](/soft-play/sheffield/curious-kids-town) on Lumley Street (S4), a miniature role-play town about a twenty-minute walk from the station. In Hillsborough (S6) are [Fun House Play Centre](/soft-play/sheffield/fun-house-play-centre) on Middlewood Road and [Treasure Island Sheffield](/soft-play/sheffield/treasure-island-sheffield) on Baxter Road at Wadsley Bridge, a pirate-themed centre for children up to 10. [Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) is on Stubbin Lane in Firth Park (S5), a volunteer-run centre rated 5.0 from 35 reviews.",
        "In the south and east of the city are [Rattle & Roll Playspace](/soft-play/sheffield/rattle-and-roll-playspace) on Farrar Road in Nether Edge (S7), a play café and sensory room for ages 0 to 5, [Runaround Play Centre](/soft-play/sheffield/runaround-play-centre) at Halfway (S20), [PandyLand Children’s Role Play](/soft-play/sheffield/pandyland-childrens-role-play) on Richmond Park Road (S13), a role-play town for ages 0 to 6, [Playmania Sheffield](/soft-play/sheffield/playmania) on Orgreave Drive in Handsworth (S13), for ages 0 to 8, and [Trip 2 Town](/soft-play/sheffield/trip-2-town) on Halifax Road at Chapeltown (S35), a role-play town with soft play for ages 0 to 8. [Meadow Farm - Farmhouse Inns](/soft-play/sheffield/meadow-farm-farmhouse-inns) on Nether Lane (S35) is a pub with a play area, not a dedicated soft play centre.",
        "Most of the other venues filed under Sheffield are in nearby towns. In Rotherham are [Big Apple - Play City](/soft-play/sheffield/big-apple-play-city), [Camelot Play Castle](/soft-play/sheffield/camelot-play-castle) and [Story Teller Wacky Warehouse](/soft-play/sheffield/story-teller-wacky-warehouse) in the town centre, [Bright Stars Play Space](/soft-play/sheffield/bright-stars-play-space), [Funny Farm Softplay Ltd](/soft-play/sheffield/funny-farm-softplay-ltd), [Play - World Explorers](/soft-play/sheffield/play-world-explorers) and [Jump Inc by AirHop Adventure Park Rotherham](/soft-play/sheffield/jump-inc-by-airhop-adventure-park-rotherham) at Parkgate, and [Gulliver's Valley Theme Park](/soft-play/sheffield/gullivers-valley-theme-park) and [The Vintage Tack Room & Play Barn](/soft-play/sheffield/the-vintage-tack-room-and-play-barn) at Aston. In Chesterfield are [Chester's Den](/soft-play/sheffield/chesters-den), [Sugar Snap Play](/soft-play/sheffield/sugar-snap-play), [The Jungle Playcentre](/soft-play/sheffield/the-jungle-playcentre) and [Tiny Town Soft Play](/soft-play/sheffield/tiny-town-soft-play), with [Go! Active @ The Arc](/soft-play/sheffield/go-active-the-arc-leisure-centre), [Healthy Living Centre](/soft-play/sheffield/healthy-living-centre) and [Tiny Town Ltd Barlborough](/soft-play/sheffield/tiny-town-ltd-barlborough) at Staveley and Barlborough. [Play Valley Dinnington](/soft-play/sheffield/play-valley-dinnington-soft-play-centre-and-kids-parties) and [Tiny Town Ltd](/soft-play/sheffield/tiny-town-ltd) are in Dinnington, [Romans Rest- Wacky Warehouse ,Worksop](/soft-play/sheffield/romans-rest-wacky-warehouse-worksop) is in Worksop ([The Canch](/soft-play/sheffield/the-canch) there is a park, not soft play), [Busy Little Monsters](/soft-play/sheffield/busy-little-monsters), [Little Rascals](/soft-play/sheffield/little-rascals) and [Pavilion Gardens, Buxton](/soft-play/sheffield/pavilion-gardens-buxton) are in Buxton, [Eckington Active](/soft-play/sheffield/eckington-active) and [Killamarsh Active](/soft-play/sheffield/killamarsh-active) are leisure centres in Eckington and Killamarsh, and [Chequers Wacky Warehouse](/soft-play/sheffield/chequers-wacky-warehouse) is in Dronfield. For the wider choice see [soft play in Leeds](/soft-play/leeds), [soft play in Doncaster](/soft-play/doncaster) and [soft play in Barnsley](/soft-play/barnsley).",
        "Four Sheffield venues are not listed on this page yet. Jungle Monkeys is a play centre for ages 0 to 6 in Deepcar, with 2-hour sessions and adults free. Bounce Sheffield is a trampoline park on March Street with an Open Jump session and SEN sessions. TopJump is an inflatable park on Little London Road, and AirHop Adventure & Trampoline Park Sheffield is at Meadowhall on Vulcan Road. Air Haus, also on Vulcan Road at Meadowhall, is currently closed according to its own site, so check before you go. Tinker Tots is a role-play café for ages 0 to 5 at Hillsborough Barracks.",
      ] },
      { heading: 'Prices: what soft play costs in Sheffield', paragraphs: [
        "The cheapest soft play in Sheffield is [Treasure Island Sheffield](/soft-play/sheffield/treasure-island-sheffield) off-peak: £4.95 for ages 12 months to 12 years on term-time weekdays from 10am to 3pm, £6.95 at peak times, £1.25 for 6 to 12 month olds, free for under-6-month-olds and £1.50 per adult. [Fun House Play Centre](/soft-play/sheffield/fun-house-play-centre) is nearly as cheap on weekdays: under-5-month-olds free, under-2s £3.45, ages 2 and over £5.95 and ages 5 and over £6.45, with one adult free per paying child and extra adults £1; at weekends and in holidays it is £6.45 for under-5s and £6.95 for ages 5 and over. [Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) charges a flat £6.00 for children aged 12 months to 8 years for 2 hours (£4.00 for 1 hour), with under-12-month-olds free with a paying sibling, a parent-and-baby rate of £2.50, and two adults free per child (£1 for each extra adult). Prices below are as published on each venue's own website on 8 December 2026, except where noted; check before you travel.",
        "[Monkey Bizness Sheffield](/soft-play/sheffield/monkey-bizness) charges off-peak £7.95 for ages 4 and over, £6.95 for ages 1 to 3, £3.95 for 9 to 11 month olds, free for under-9-month-olds and £2.50 per adult; at peak times (weekends, school holidays, bank holidays and teacher training days) it is £10.95 for ages 4 and over, £9.95 for ages 1 to 3 and £4.95 for 9 to 11 month olds. It is walk-in only, open daily 9.30am to 6pm, with 2 hours of play. [Play Valley Sheffield](/soft-play/sheffield/play-valley-sheffield-soft-play-centre-kids-parties) charges from £8.00 for ages 4 to 12, from £7.00 for ages 1 to 3, £3.00 for 6 to 11 month olds, free for under-6-month-olds and £2.00 per adult, with a Play and Eat session at £9.00 on term-time weekdays; sessions are 2 hours at peak times and unlimited on quieter days. It is open Monday and Wednesday 9.30am to 2.30pm, closed on Tuesdays in term time, Thursday to Saturday 9.30am to 6pm and Sunday 9.30am to 4pm. [Medieval Mayhem](/soft-play/sheffield/medieval-mayhem) charges £9.95 for ages 4 and over, £7.45 for ages 1 to 3, free for under-1s and £2 for accompanying adults, in 2½-hour sessions; in term time it runs morning and afternoon sessions Monday, Tuesday, Thursday and Friday, is closed on Wednesdays, and runs three sessions a day at weekends.",
        "[Curious Kids Town](/soft-play/sheffield/curious-kids-town) charges £6.95 for children over 12 months, £4.95 for Little Explorers aged 6 to 12 months who are walking, and free for pre-walkers under 6 months with a paying sibling, with one free adult per booking and additional adults £3.75 on its own pricing page (third-party listings say £3.00 or £3.50, so check). Sessions are 90 minutes, pre-booking is strongly recommended, and it is open Monday to Friday 9.30am to 5pm and Saturday to Sunday 9am to 4.30pm in sessions. [PandyLand Children’s Role Play](/soft-play/sheffield/pandyland-childrens-role-play) charges £7.95 per child for a 70-minute session upstairs in the role-play town and soft play area, with one adult free and extra adults £3.50; babies and non-walkers are £3.50 (under-6-month-olds free with a paying sibling), and the downstairs baby and café area is £4.50 for ages 18 months and over with no timed session. It is open Monday to Friday 9.30am to 5pm and Saturday to Sunday 9am to 5pm. [Playroom Soft Play Centre Sheffield](/soft-play/sheffield/playroom-soft-play-centre) charges on weekdays £9.50 for children over 3, £7.50 for toddlers aged 1 to 3, £3.50 for infants aged 6 to 12 months and £2.50 per adult, and at weekends £10.95 for over-3s, £8.95 for toddlers and £4.95 for infants — though another page on its own site gives different weekend figures, so confirm when you book. Sessions are 90 minutes, and it is open Monday to Friday 10am to 7pm and Saturday and Sunday 9.30am to 8pm.",
        "[Runaround Play Centre](/soft-play/sheffield/runaround-play-centre) at Halfway charges £8.45 peak or £7.45 off-peak for ages 4 and over, £6.45 peak or £5.45 off-peak for toddlers aged 1 to 3, free for under-1s and £1.00 per adult; peak is all day Saturday and Sunday, weekdays after 3.30pm and school holidays. It also sells a Meal Deal at £10.99 (play entry plus a children's meal and a drink) and Bear and Play at £18.95, with a childminder rate of £3.00 on weekdays. It is open Monday to Friday 9.30am to 6pm and Saturday and Sunday 10am to 6pm. [Rock Up climbing centre Meadowhall](/soft-play/sheffield/rock-up-climbing-centre-meadowhall) charges £4.95 for soft play for ages 6 and under (0 to 11 months free, adults free, unlimited Monday to Friday), and £10.95 for Toddler Climb sessions for under-5s, which include climbing and soft play; climbing itself is from £10 on Wednesdays in term time, with a standard climb around £13.95 from third-party listings. Its term-time hours are Monday, Wednesday and Friday 10.30am to 6.30pm, Tuesday and Thursday 10.30am to 5.30pm (soft play only), Saturday 9.30am to 7.30pm and Sunday 9.30am to 6.30pm.",
        "[Playmania Sheffield](/soft-play/sheffield/playmania), [Playtimes Playtown Sensory & Imaginary Role Play Centre](/soft-play/sheffield/playtimes-playtown-sensory-and-imaginary-role-play-centre), [Trip 2 Town](/soft-play/sheffield/trip-2-town) and [Rattle & Roll Playspace](/soft-play/sheffield/rattle-and-roll-playspace) publish no entry price on their own sites, so ask them directly before travelling. Playmania is open Monday to Friday 9.30am to 2pm and weekends 9.30am to 2.30pm, except the first weekend of each month, which is private parties only. Playtimes runs 90-minute role-play sessions for ages 0 to 6, Monday to Saturday 9.30am to 3pm — third-party listings put a session at £11.95. Trip 2 Town runs 90-minute sessions Monday to Saturday (9.30–11am, 11.30am–1pm, 1.30–3pm, plus a 4–5.30pm session) and Sunday afternoons, and booking is recommended. Rattle & Roll runs music and sensory classes for ages 0 to 5 (single sessions around £11 from third-party listings) rather than general pay-and-play entry.",
        "Outside Sheffield itself, [Big Apple - Play City](/soft-play/sheffield/big-apple-play-city) in Rotherham charges £7.95 for ages 4 to 10, £6.95 for ages 1 to 3 and 11 to 14, and £2.95 for under-1s, with one adult free per paying child and extra adults £2; it is open Tuesday to Saturday 10am to 6pm and Sunday 10am to 6pm, closed on Mondays except in school holidays. [Story Teller Wacky Warehouse](/soft-play/sheffield/story-teller-wacky-warehouse), also in Rotherham, charges £6.00 per child with a Tots Club at £4.50, adults free and under-12-month-olds free. [Gulliver's Valley Theme Park](/soft-play/sheffield/gullivers-valley-theme-park) in Rotherham is a full theme park, not a soft play centre: day tickets are £26.00 booked online in advance or £29.00 on the day, with under-90cm children free, while its term-time Gully Town Tots indoor sessions for under-5s are £8 per child. [Tiny Town Ltd](/soft-play/sheffield/tiny-town-ltd) in Dinnington, [Tiny Town Ltd Barlborough](/soft-play/sheffield/tiny-town-ltd-barlborough) and [Tiny Town Soft Play](/soft-play/sheffield/tiny-town-soft-play) in Chesterfield are role-play centres — Tiny Town's own site charges £7.50 per child, one adult free, extra adults £2.50, non-walkers free with a paying child and a Parent & Baby rate of £4.95, and says plainly 'we are not soft play'.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) is one of the best value options for little ones: £6.00 for ages 12 months to 8 years, under-12-month-olds free with a paying sibling, and a Monday playgroup at £2.00 per child including craft, a snack and a hot drink for parents. [Treasure Island Sheffield](/soft-play/sheffield/treasure-island-sheffield) charges just £1.25 for 6 to 12 month olds and nothing for under-6-month-olds, and [Fun House Play Centre](/soft-play/sheffield/fun-house-play-centre) charges £3.45 for under-2s on weekdays, with under-5-month-olds free and a Krafty Tots morning on Tuesdays and Fridays. [Play Valley Sheffield](/soft-play/sheffield/play-valley-sheffield-soft-play-centre-kids-parties) has a gated toddler area, a sensory space and role play, and charges £3.00 for 6 to 11 month olds with under-6-month-olds free.",
        "The role-play venues are built around younger children. [Curious Kids Town](/soft-play/sheffield/curious-kids-town) is a miniature town for babies to around age 8, with a £4.95 Little Explorers rate for walking 6 to 12 month olds. [PandyLand Children’s Role Play](/soft-play/sheffield/pandyland-childrens-role-play) is aimed at ages 0 to 6, with a dedicated downstairs soft play area strictly for babies under 12 months and a Mum Club on Tuesdays and Thursdays, 10–11.30am, at £2.95. [Playtimes Playtown Sensory & Imaginary Role Play Centre](/soft-play/sheffield/playtimes-playtown-sensory-and-imaginary-role-play-centre) is for ages 0 to 6, with an under-the-sea sensory room and sensory classes for babies and preschoolers. [Playmania Sheffield](/soft-play/sheffield/playmania) is for ages 0 to 8, with a role-play garage and supermarket as well as two frames, and [Trip 2 Town](/soft-play/sheffield/trip-2-town) is a role-play town with soft play for ages 0 to 8. [Rattle & Roll Playspace](/soft-play/sheffield/rattle-and-roll-playspace) is for ages 0 to 5, with a sensory room with fibre-optic lights and a ball pool, music sessions and a garden area. [Rock Up climbing centre Meadowhall](/soft-play/sheffield/rock-up-climbing-centre-meadowhall) has soft play for ages 6 and under, free for 0 to 11 month olds, and Toddler Climb for under-5s. Jungle Monkeys in Deepcar, not yet listed on this page, is a play centre for ages 0 to 6 with a dedicated baby area, at £5.95 for ages 1 to 6 and £1.50 for under-1s, with adults free.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Fun House Play Centre](/soft-play/sheffield/fun-house-play-centre) runs a Toddler's Party at £11.00 per child on term-time weekdays and a Standard Party at £12.00 per child, both with a minimum of 10 children, 90 minutes of play and 30 minutes of eating, a party host and unlimited juice. [Treasure Island Sheffield](/soft-play/sheffield/treasure-island-sheffield) runs parties from £12.95 per child with a minimum of 10 children, in two themed party rooms seating up to 25, and private hire at £375 for evenings from 6–8pm for up to 20 children including hot food and unlimited juice. [Runaround Play Centre](/soft-play/sheffield/runaround-play-centre) runs a Classic party at £12.95 per child with a minimum of 10, for 2 hours with a hot and cold buffet, invitations and juice. [Medieval Mayhem](/soft-play/sheffield/medieval-mayhem) runs parties from £12.99 per child with a minimum of 10, at 10am, 1pm or 4pm, plus a term-time weekday pizza party for 10 children at £129.99.",
        "[Monkey Bizness Sheffield](/soft-play/sheffield/monkey-bizness) runs parties at £12.95 per child off-peak and £14.95 at peak, with a premium package at £14.95 off-peak and £18.95 at peak, all with a minimum of 12 children, and exclusive hire at £325 off-peak or £395 at peak. [Play Valley Sheffield](/soft-play/sheffield/play-valley-sheffield-soft-play-centre-kids-parties) runs a Super Play Party from £12.00 per person and a Glow Disco Party from £13.00 per person, with exclusive hire at £350 — both figures are from third-party listings of its booking site, so check with the venue. [Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) runs a Toddler Party at £12.50 per child for 90 minutes, a Breakfast Brunch Party at £15 per child, a Play Only Party at £185 for 15 children, a Play and Eat Party at £240 for 15 children and a Deluxe package at £270 for 15 children. [Playroom Soft Play Centre Sheffield](/soft-play/sheffield/playroom-soft-play-centre) runs parties at £199 for up to 12 children on weekdays and £299 at weekends, with extra children at £12 each, and private hire at £399 on weekdays or £499 at weekends.",
        "[PandyLand Children’s Role Play](/soft-play/sheffield/pandyland-childrens-role-play) runs a non-exclusive party at £14.95 per child for up to 10 children, and exclusive hire at £325 for up to 20 children for 2 hours including food and unlimited juice. [Playmania Sheffield](/soft-play/sheffield/playmania) runs party packages from £99 for up to 10 children, with a Play & Eat party at £12.95 per head from third-party listings. [Rock Up climbing centre Meadowhall](/soft-play/sheffield/rock-up-climbing-centre-meadowhall) runs climbing parties from £17.95 per person (Saver), £20.95 (Summit) and £26.95 (Ultimate), with weekday term-time rates £2 less per climber. [Big Apple - Play City](/soft-play/sheffield/big-apple-play-city) in Rotherham runs play parties from £13.95 per child. [Curious Kids Town](/soft-play/sheffield/curious-kids-town), [Playtimes Playtown Sensory & Imaginary Role Play Centre](/soft-play/sheffield/playtimes-playtown-sensory-and-imaginary-role-play-centre), [Trip 2 Town](/soft-play/sheffield/trip-2-town) and [Rattle & Roll Playspace](/soft-play/sheffield/rattle-and-roll-playspace) all run parties but do not publish a per-child price, so ask them for a quote.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "[Ninja Warrior UK Adventure (Sheffield)](/soft-play/sheffield/ninja-warrior-uk-adventure-sheffield) runs SEND sessions with Rotherham Parent Forum, according to its own offers page — ask the venue for the current times, as they are not listed there. [Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) runs occasional SEND sessions, announced on its Facebook page, according to its own site. [Rattle & Roll Playspace](/soft-play/sheffield/rattle-and-roll-playspace) runs a SEN playgroup on Thursday afternoons, 12.30–2pm, with a quieter music session, priced from £8 per child with a lower charge for siblings, according to the Sheffield council directory.",
        "Third-party listings mention SEN sessions at [Play Valley Sheffield](/soft-play/sheffield/play-valley-sheffield-soft-play-centre-kids-parties), so ask the venue — it is not on its own site. [Playroom Soft Play Centre Sheffield](/soft-play/sheffield/playroom-soft-play-centre) is listed by a third-party autism directory as running autism-friendly sessions, but again this is not on its own site, so check before you go. In the wider area, the trampoline parks run SEN provision: AirHop Adventure & Trampoline Park Sheffield at Meadowhall lists SEN activities on its own site, Bounce Sheffield and TopJump both run SEN sessions according to third-party listings, and [Jump Inc by AirHop Adventure Park Rotherham](/soft-play/sheffield/jump-inc-by-airhop-adventure-park-rotherham) is the same brand in Rotherham. [Sugar Snap Play](/soft-play/sheffield/sugar-snap-play) in Chesterfield is marked as SEN-friendly on this site. As everywhere, term-time weekday mornings are generally the quietest time to visit, and several venues run quieter provision without advertising it, so ask before you go.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Sheffield has plenty for older children, but check what each venue actually is before you go. [Ninja Warrior UK Adventure (Sheffield)](/soft-play/sheffield/ninja-warrior-uk-adventure-sheffield) at Meadowhall Retail Park is for ages 4 and over, with obstacle courses inspired by the TV show: a mid-week 1-hour entry is £10.00, a standard 1-hour entry £13.00, 90 minutes £16.00 and 2 hours £18.00, with a 1-hour family savings pass at £41.00. Under-12s must have an adult on site and under-6s must be accompanied by a paying adult on the course. Its own pages disagree on opening hours, so check before you travel. [Rock Up climbing centre Meadowhall](/soft-play/sheffield/rock-up-climbing-centre-meadowhall) has 17 climbing walls including the Stairway to Heaven, for ages 4 and over, plus soft play for ages 6 and under.",
        "Two trampoline and inflatable parks in Sheffield are not listed on this page yet. AirHop Adventure & Trampoline Park Sheffield at Meadowhall (Vulcan Road) charges from £15.95 per person for a 60-minute Open Jump and from £20.95 for 90 minutes, for ages 4 and over, with a Toddler Takeover for ages 1 to 6 and SEN sessions. TopJump on Little London Road charges £11 per person booked online for a 1-hour Open Session, for ages 2 and over, with TopTots sessions for younger children. Bounce Sheffield on March Street charges around £8 for a 1-hour Open Jump, with toddler jump sessions and SEN sessions — that figure is from third-party listings, so check with the venue. Air Haus on Vulcan Road at Meadowhall is currently closed according to its own site. [Jump Inc by AirHop Adventure Park Rotherham](/soft-play/sheffield/jump-inc-by-airhop-adventure-park-rotherham) is the same AirHop brand at Parkgate in Rotherham. [Gulliver's Valley Theme Park](/soft-play/sheffield/gullivers-valley-theme-park) in Rotherham is the big day out for ages 2 to 13, with rides, a zoo and indoor play, at £26.00 booked online in advance or £29.00 on the day.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Sheffield?',
        answer:
          "The cheapest is [Treasure Island Sheffield](/soft-play/sheffield/treasure-island-sheffield) off-peak, at £4.95 for ages 12 months to 12 years on term-time weekdays from 10am to 3pm, with 6 to 12 month olds at £1.25, under-6-month-olds free and adults £1.50. [Fun House Play Centre](/soft-play/sheffield/fun-house-play-centre) is £5.95 on weekdays for ages 2 and over (£3.45 for under-2s, under-5-month-olds free), and [Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) is a flat £6.00 for ages 12 months to 8 years for 2 hours, with under-12-month-olds free with a paying sibling.",
      },
      {
        question: 'Where is the best soft play for toddlers in Sheffield?',
        answer:
          "[Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) is built for little ones, for ages 12 months to 8 years at £6.00, with under-12-month-olds free with a paying sibling. [Play Valley Sheffield](/soft-play/sheffield/play-valley-sheffield-soft-play-centre-kids-parties) has a gated toddler area and a sensory space, [Curious Kids Town](/soft-play/sheffield/curious-kids-town) is a role-play town with a £4.95 rate for walking 6 to 12 month olds, and [PandyLand Children’s Role Play](/soft-play/sheffield/pandyland-childrens-role-play) has a downstairs soft play area strictly for babies under 12 months. [Rattle & Roll Playspace](/soft-play/sheffield/rattle-and-roll-playspace) is for ages 0 to 5 with a sensory room, and [Rock Up climbing centre Meadowhall](/soft-play/sheffield/rock-up-climbing-centre-meadowhall) has soft play for ages 6 and under, free for 0 to 11 month olds.",
      },
      {
        question: 'Can I book a birthday party at soft play in Sheffield?',
        answer:
          "Yes. [Fun House Play Centre](/soft-play/sheffield/fun-house-play-centre) runs parties from £11.00 per child for a toddler party and £12.00 for a standard party, [Treasure Island Sheffield](/soft-play/sheffield/treasure-island-sheffield) from £12.95 per child, [Runaround Play Centre](/soft-play/sheffield/runaround-play-centre) at £12.95 per child for a Classic party, and [Medieval Mayhem](/soft-play/sheffield/medieval-mayhem) from £12.99 per child. [Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) runs a Toddler Party at £12.50 per child and a Play Only Party at £185 for 15 children, [Playmania Sheffield](/soft-play/sheffield/playmania) runs packages from £99 for up to 10 children, and [PandyLand Children’s Role Play](/soft-play/sheffield/pandyland-childrens-role-play) runs a non-exclusive party at £14.95 per child.",
      },
      {
        question: 'Is there SEN-friendly soft play in Sheffield?',
        answer:
          "[Ninja Warrior UK Adventure (Sheffield)](/soft-play/sheffield/ninja-warrior-uk-adventure-sheffield) runs SEND sessions with Rotherham Parent Forum — ask the venue for current times. [Sam's Space Soft Play, Firth Park Methodist Church](/soft-play/sheffield/sams-space-soft-play-firth-park-methodist-church) runs occasional SEND sessions announced on its Facebook page, and [Rattle & Roll Playspace](/soft-play/sheffield/rattle-and-roll-playspace) runs a SEN playgroup on Thursday afternoons, 12.30–2pm, from £8 per child. Third-party listings mention SEN sessions at [Play Valley Sheffield](/soft-play/sheffield/play-valley-sheffield-soft-play-centre-kids-parties) and autism-friendly sessions at [Playroom Soft Play Centre Sheffield](/soft-play/sheffield/playroom-soft-play-centre), but neither is on the venue's own site, so check before you go. AirHop Sheffield at Meadowhall also lists SEN sessions.",
      },
      {
        question: 'Is there a trampoline park in Sheffield?',
        answer:
          "Yes. [Ninja Warrior UK Adventure (Sheffield)](/soft-play/sheffield/ninja-warrior-uk-adventure-sheffield) at Meadowhall Retail Park is for ages 4 and over, from £10.00 for a mid-week 1-hour entry or £13.00 standard. AirHop Adventure & Trampoline Park Sheffield at Meadowhall charges from £15.95 for a 60-minute Open Jump, TopJump on Little London Road charges £11 per person booked online for a 1-hour session, and Bounce Sheffield on March Street charges around £8 for a 1-hour Open Jump — that figure is from third-party listings. Air Haus at Meadowhall is currently closed according to its own site, and [Jump Inc by AirHop Adventure Park Rotherham](/soft-play/sheffield/jump-inc-by-airhop-adventure-park-rotherham) is the same brand in Rotherham.",
      },
      {
        question: 'What soft play in Sheffield is open latest?',
        answer:
          "[Playroom Soft Play Centre Sheffield](/soft-play/sheffield/playroom-soft-play-centre) is open latest, until 8pm on Fridays, Saturdays and Sundays (10am to 7pm Monday to Friday). [Monkey Bizness Sheffield](/soft-play/sheffield/monkey-bizness) is open daily 9.30am to 6pm, [Runaround Play Centre](/soft-play/sheffield/runaround-play-centre) is open until 6pm every day, and [Medieval Mayhem](/soft-play/sheffield/medieval-mayhem) is open until 6pm. [Ninja Warrior UK Adventure (Sheffield)](/soft-play/sheffield/ninja-warrior-uk-adventure-sheffield) lists closing at 8pm on some of its pages and 6pm or 7.30pm on others, so check before you travel. Most dedicated soft play centres close by 6pm or earlier.",
      },
      {
        question: 'Is there soft play near Sheffield city centre?',
        answer:
          "Yes. [Playroom Soft Play Centre Sheffield](/soft-play/sheffield/playroom-soft-play-centre) is on St Mary's Gate (S2), closest to the city centre, with soft play, a Neon Floor and a climbing wall, open until 8pm on Fridays, Saturdays and Sundays. [Medieval Mayhem](/soft-play/sheffield/medieval-mayhem) is on Neepsend Lane (S3), just north of the centre, and [Curious Kids Town](/soft-play/sheffield/curious-kids-town) on Lumley Street (S4) is about a twenty-minute walk from Sheffield station. [Monkey Bizness Sheffield](/soft-play/sheffield/monkey-bizness), [Play Valley Sheffield](/soft-play/sheffield/play-valley-sheffield-soft-play-centre-kids-parties) and the Meadowhall venues are a short drive or tram ride east of the centre.",
      },
    ],
  },
  edinburgh: {
    // Edinburgh verified guide, rewritten 8 December 2026 from each venue's own website.
    // Prices verified from own sites 8 Dec 2026: AirHop, Conifox, Fort Douglas,
    // Funparx (parties only — headline prices are third-party, see below), Gravity,
    // Little Farmers, Dobbies Little Seedlings, MakeBelieve, Ohana, Saltire,
    // Scrambles (hours + "from £1.50" only), The Steading, Timetwisters,
    // Tumbles (hours + "from £1.50" only), Clambers (hours + "from £1.50" only),
    // Wonder World (parties only — entry prices are third-party, see below).
    // House of Fun publishes NO child entry price (only: under-6-months free, 2 free
    // adults per child booking, extra adults £8) and no party price — both [VERIFY].
    // Funparx publishes no headline prices on its tickets page (booking widget only);
    // £11.99 (ages 5+) / £5.99 (ages 4 and under) / £2.99 spectator for 1 hour are
    // third-party figures [VERIFY against own site]. Wonder World entry prices are a
    // third-party transcription of its own booking pages (£1.45–£9.95 weekdays,
    // £2.50–£14.95 weekends) [VERIFY]. Ryze publishes no prices on its readable pages
    // (booking widget only); Open Jump from £14 and KidJump from £9 are third-party
    // figures [VERIFY against own site]. Edinburgh Leisure (Clambers, Scrambles,
    // Tumbles) publish only "from £1.50 PAYG" and link to a price-list PDF — per-age
    // session prices below are third-party transcriptions and conflict between sources
    // [VERIFY]. Timetwisters party price £16.50 is third-party [VERIFY]. Edinburgh
    // Leisure party price is "from £20.00 PAYG" on its own site; a third party gives
    // £18.99 [VERIFY]. The Steading Main Hall party price (£90, Saturdays) is
    // third-party [VERIFY]. Gravity standard party price not found on its own site
    // [VERIFY]. Conifox and Little Farmers publish no party prices [VERIFY].
    // Wrong-town filings named in their real towns: AirHop (Musselburgh, EH21 6SY),
    // Fort Douglas (Dalkeith Country Park, Dalkeith), House of Fun (Dalkeith,
    // EH22 1DU), Saltire (Mayfield/Newtongrange, near Dalkeith, EH22 4AD), Ryze
    // (Dalkeith, Mayfield Industrial Estate, EH22 4AD), Little Farmers (South
    // Queensferry, Craigies Farm, EH30 9AR), Little Seedlings at Dobbies (Lasswade,
    // EH18 1AZ), The Steading (Rosewell, EH24 9AA), Conifox (Kirkliston, EH29 9ER).
    // Scrambles is in Ratho (EH28 8AA), on the western edge of the city.
    // Missing from the data: Air Thrill Edinburgh (inflatable park, Westside Plaza,
    // Wester Hailes, EH14 2SW — Open Jump ages 5+, Mini Thrill Seekers under-5s, ASN
    // Peaceful Play; third-party prices £11.50–£14.50 for 1 hour [VERIFY]), Turtledove
    // Play Cafe (31 Corbiehill Road, Edinburgh — play cafe, rated 4.6 [VERIFY]),
    // Joy Tots (Leith play cafe, ages 0–1, plans to close March 2027 [VERIFY]),
    // Jungle Tumble (Musselburgh, ages 0–7 [VERIFY — belongs on the Musselburgh hub]).
    // Gymboree (3 Gorgie Park Road, EH14 1NL) is structured classes, not drop-in soft
    // play — probably out of scope [VERIFY]. Ocean Play Ltd appears on a third-party
    // Edinburgh directory — nature unclear [VERIFY].
    // [VERIFY] House of Fun open status — one third-party listing says "temporarily
    // closed". [VERIFY] Fort Douglas hours conflict on its own site: pricing page says
    // 10.00–15.30 (winter session) while its parents' guide and attractions page say
    // 10.00–17.00. [VERIFY] Gravity hours conflict: data says closed Monday, Tue–Fri
    // 10am–8pm, Sat 9am–8pm, Sun 9am–7pm; a third party says Mon–Fri 10am–9pm, Sat
    // 10am–10pm, Sun 9am–9pm; its own site shows no hours. [VERIFY] Wonder World
    // closing days: data says closed Wednesdays and Thursdays; a third party says open
    // daily. [VERIFY] Ohana hours conflict on its own site: stay-and-play page says
    // Mon–Fri 9.30am–3.30pm, homepage says 9am–3pm. [VERIFY] Little Farmers hours are
    // seasonal (November: Mon–Thu 9.30am–4pm with Tuesday closed, Fri 9.30am–5pm,
    // Sat–Sun 9am–5pm) vs its FAQ saying 9am–5pm daily. [VERIFY] The Steading building
    // hours conflict (one listing says Mon–Fri 9am–5pm, Sat 9am–3.30pm, Sun 9am–5pm;
    // another says Monday closed) and soft play session times are not published.
    // Data postcode/address [VERIFY]s: Funparx — data says 12 Seafield Place EH6 7LE,
    // own site says 1/126 Salamander Street EH6 7LA (a third party says EH6 7QP);
    // Ryze — data "EH224AD" (missing space), own site EH22 4AD; Saltire — data
    // "Mayfield Inustrial Estate" typo; Timetwisters — data phone 0131 308 2464 vs own
    // site 0131 639 0129, and "Catalyst Trade Park" vs own site "Catalyst Park";
    // Conifox — data address is just "Adventure Park, Conifox", own site is Foxhall,
    // Kirkliston EH29 9ER (a third party says EH29 9LA); Little Farmers — data
    // "Unnamed Road", own site is Craigies Farm, West Craigie Farm, South Queensferry;
    // Dobbies — data EH18 1AZ vs a third party's EH18 1AJ. AirHop's data pricing hint
    // (£14.45) is stale — own site now charges £15.45 for a 60-minute Open Jump.
    // Blog post best-soft-play-in-edinburgh removed; 301 added to /soft-play/edinburgh.
    verifiedOn: '8 December 2026',
    contentUpdated: '2026-12-08',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'glasgow', label: 'Glasgow' },
      { slug: 'musselburgh', label: 'Musselburgh' },
      { slug: 'falkirk', label: 'Falkirk' },
    ],
    sections: [
      { heading: 'Soft play in Edinburgh: where it is', paragraphs: [
        "Edinburgh itself has three council-run soft plays from Edinburgh Leisure, all for ages 0 to 10 with baby, toddler and junior zones and 60- or 90-minute sessions: [Clambers](/soft-play/edinburgh/clambers-edinburgh) at the Royal Commonwealth Pool on Dalkeith Road (EH16 5BB), rated 4.4 from 92 reviews, [Tumbles at Portobello Gymnastics and Softplay Centre](/soft-play/edinburgh/tumbles-at-portobello-gymnastics-and-softplay-centre-edinburgh) on Westbank Street in Portobello (EH15 1DR), rated 4.3 from 607 reviews, and [Scrambles Soft Play](/soft-play/edinburgh/scrambles-soft-play-edinburgh) at the Edinburgh International Climbing Arena in Ratho (EH28 8AA), rated 4.8 from 40 reviews, on the western edge of the city. Closest to the city centre is [MakeBelieve - The Baby Play Place](/soft-play/edinburgh/makebelieve-the-baby-play-place-edinburgh) on Drumsheugh Place in the West End (EH3 7PT), rated 4.9 from 42 reviews, a two-level play space for infants to age 12 with no time limit. In the west of the city are [Timetwisters Play Centre](/soft-play/edinburgh/timetwisters-play-centre-edinburgh) on Bankhead Drive (EH11 4EJ), rated 4.1 from 568 reviews, an Ancient Egypt-themed soft play with laser tag, and [Ohana - Children's Stay & Play](/soft-play/edinburgh/ohana-children-s-stay-play-edinburgh) in the Westside Shopping Centre in Wester Hailes (EH14 2SW), rated 5 from 5 reviews, a stay-and-play studio for ages 0 to 5.",
        "In Leith are [Wonder World Soft Play Edinburgh (Leith)](/soft-play/edinburgh/wonder-world-soft-play-and-kids-group-party-venue-edinburgh-leith-edinburgh) on Easter Road (EH6 8HU), rated 3.9 from 1,680 reviews, which calls itself Edinburgh's biggest soft play, with a free go-kart track, and [Funparx Edinburgh](/soft-play/edinburgh/funparx) on Salamander Street (EH6 7LA), rated 4.2 from 291 reviews, an indoor adventure park whose three-storey Critter Castle soft play is for ages 0 to 12 with a dedicated under-4s area. [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) at Fountain Park on Dundee Street (EH11 1AF), rated 4.3 from 630 reviews, is a trampoline park with climbing, parent-and-toddler sessions and SEN sessions rather than a soft play centre.",
        "Nine of the venues filed under Edinburgh are not in Edinburgh at all. In Musselburgh is [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) on Newhailes Road (EH21 6SY), rated 4.4 from 583 reviews. In Dalkeith are [Fort Douglas Adventure Park](/soft-play/edinburgh/fort-douglas-adventure-park-edinburgh) at Dalkeith Country Park (EH22 2NA), rated 4.6 from 1,320 reviews, an outdoor adventure playground, [House of Fun Soft Play](/soft-play/edinburgh/house-of-fun-soft-play-edinburgh) on Newmills Road (EH22 1DU), rated 4.6 from 50 reviews, and [Ryze Edinburgh](/soft-play/edinburgh/ryze) on Mayfield Industrial Estate (EH22 4AD), rated 4.4 from 1,152 reviews, a trampoline park now rebranded around its Ninja Kidz Action Park. Also near Dalkeith, in Mayfield/Newtongrange, is [Saltire Soft Play](/soft-play/edinburgh/saltire-soft-play-edinburgh) on Mayfield Industrial Estate (EH22 4AD), rated 4.4 from 358 reviews. Further out are [Conifox Adventure Park](/soft-play/edinburgh/conifox-adventure-park-edinburgh) in Kirkliston (EH29 9ER), rated 4.3 from 1,362 reviews, [Little Farmers](/soft-play/edinburgh/little-farmers-edinburgh) at Craigies Farm in South Queensferry (EH30 9AR), rated 4.5 from 135 reviews, a farm play barn, [Little Seedlings Soft Play at Dobbies Edinburgh](/soft-play/edinburgh/little-seedlings-soft-play-at-dobbies) at Melville Nurseries in Lasswade (EH18 1AZ), rated 2.7 from 7 reviews, and [The Steading](/soft-play/edinburgh/the-steading-edinburgh) on Carnethie Street in Rosewell (EH24 9AA), a small community soft play room for under-5s. For the wider choice see [soft play in Glasgow](/soft-play/glasgow), [soft play in Musselburgh](/soft-play/musselburgh) and [soft play in Falkirk](/soft-play/falkirk).",
        "There are also venues in Edinburgh that are not listed on this page yet. Air Thrill Edinburgh, an inflatable park in the same Westside Plaza centre as Ohana in Wester Hailes, has Open Jump sessions for ages 5 and over, Mini Thrill Seeker sessions for under-5s and ASN Peaceful Play sessions. Turtledove Play Cafe on Corbiehill Road and Joy Tots in Leith are small play cafes for babies and toddlers — Joy Tots plans to close in March 2027, so check before you go. Jungle Tumble in Musselburgh, for ages 0 to 7, is another missing venue. Check each with the venue before travelling, as prices have not been verified.",
      ] },
      { heading: 'Prices: what soft play costs in Edinburgh', paragraphs: [
        "The cheapest published entry price in Edinburgh itself is at [Ohana - Children's Stay & Play](/soft-play/edinburgh/ohana-children-s-stay-play-edinburgh) in Wester Hailes: £5 for a child under 12 months and £6 per child in a 1.5-hour session, or £10 for two siblings, with one accompanying adult included and extra adults £1. Edinburgh Leisure's three soft plays — [Clambers](/soft-play/edinburgh/clambers-edinburgh), [Tumbles at Portobello Gymnastics and Softplay Centre](/soft-play/edinburgh/tumbles-at-portobello-gymnastics-and-softplay-centre-edinburgh) and [Scrambles Soft Play](/soft-play/edinburgh/scrambles-soft-play-edinburgh) — start from £1.50 pay-as-you-go on their own site, for 60- or 90-minute sessions, with a monthly membership at £21 a month for unlimited access to all three; their per-age prices are not published on the venue pages, so check the price list before you go. Outside the city, [The Steading](/soft-play/edinburgh/the-steading-edinburgh) in Rosewell charges £4 per child for a shared one-hour session, and [Little Seedlings Soft Play at Dobbies Edinburgh](/soft-play/edinburgh/little-seedlings-soft-play-at-dobbies) in Lasswade charges £4.50 per child for a 60-minute session, with adults free and a 50p discount for Dobbies Club members. Prices below are as published on each venue's own website on 8 December 2026, except where noted; check before you travel.",
        "In the city centre, [MakeBelieve - The Baby Play Place](/soft-play/edinburgh/makebelieve-the-baby-play-place-edinburgh) charges £10.80 per child for drop-in play, for all children from infancy to age 12, with adults free and no time limit; two children are £19.20 and three are £27.60, and a monthly membership is £43.20. [Timetwisters Play Centre](/soft-play/edinburgh/timetwisters-play-centre-edinburgh) charges for a fixed 2-hour visit: babies under 12 months with one adult are £6.95, toddlers aged 12 to 35 months with one adult are £8.95 off-peak or £11.45 at weekends and in school holidays, and toddlers over 36 months with one adult are £11.95 off-peak or £13.95 at peak; additional adults are £1.95 off-peak or £2.95 at peak. Monday to Thursday (excluding school holidays) you pay once and stay until closing. Its term-time Toddler Time, Monday to Thursday 9.30am to 1pm for pre-schoolers aged 4 and under, is £4.95 for babies under 12 months with one adult and £6.95 for toddlers aged 12 to 35 months with one adult. It is open daily 9.30am to 5.30pm, closing at 5pm when it hosts a laser tag party.",
        "In Leith, [Wonder World Soft Play Edinburgh (Leith)](/soft-play/edinburgh/wonder-world-soft-play-and-kids-group-party-venue-edinburgh-leith-edinburgh) runs 2-hour sessions for ages 0 to 12, with peak prices at weekends and in school holidays and off-peak prices on term-time weekdays. Its own site does not show entry prices on its readable pages, so these figures are a third-party transcription of its booking pages: weekdays £1.45 for 0 to 6 months, £3.95 for 7 to 12 months, £8.95 for under-3s and £9.95 for ages 3 and over; weekends £2.50, £4.95, £13.95 and £14.95. It is closed on Wednesdays and Thursdays according to the site's own data, though another listing says it is open daily, so check before you go. [Funparx Edinburgh](/soft-play/edinburgh/funparx) also publishes no headline prices on its tickets page — third-party listings put a one-hour session at £11.99 for ages 5 and over and £5.99 for ages 4 and under, with a supporting adult or spectator ticket at £2.99. It is open Monday to Friday 10am to 8pm, Saturday 9am to 8pm and Sunday 9am to 7pm, with 60-, 90- and 120-minute sessions and a weekday Stay and Play deal of up to 3 hours.",
        "Outside the city, [Saltire Soft Play](/soft-play/edinburgh/saltire-soft-play-edinburgh) in Mayfield charges £2.50 for ages 7 months to 1 year, £6.50 off-peak or £8 at peak for ages 1 and 2, and £8 off-peak or £9.50 at peak for ages 3 and over, with under-7-month-olds and adults free and unlimited play (restricted to 90–120 minutes when very busy). It is open 7 days, 9am to 5.30pm. [Conifox Adventure Park](/soft-play/edinburgh/conifox-adventure-park-edinburgh) in Kirkliston charges separately for its indoor Activity Centre and its outdoor Adventure Park: indoor soft play is £10.95 off-peak or £15.95 at peak for children aged 2 to 12, £9.95 or £14.50 for toddlers aged 12 to 24 months, £2.95 or £3.45 per adult, and free for babies under 12 months, in 90-minute sessions at 9.30am, 11.30am, 1.30pm and 3.30pm; the outdoor park is £7.50 or £9.50 per child. It is open Wednesday to Sunday, 9.30am to 5pm, and closed Monday and Tuesday. [Little Farmers](/soft-play/edinburgh/little-farmers-edinburgh) in South Queensferry charges £7 per child off-peak or £9 at peak, £5 or £7 per adult, £20 or £28 for a family ticket, with under-1s free; a booking fee applies and pre-booking is required. Its hours vary by season, so check the month's opening times before you go. [Fort Douglas Adventure Park](/soft-play/edinburgh/fort-douglas-adventure-park-edinburgh) in Dalkeith charges £4 off-peak or £5 at peak for age 1, £7 or £9 for ages 2 to 4, £8.50 or £10.50 for ages 5 to 12, £4 or £5 per adult and £3 or £4 for seniors aged 60 and over, with under-1s free and £1 off per ticket when you book two days ahead; its own site gives conflicting hours, with the pricing page saying 10am to 3.30pm and its parents' guide saying 10am to 5pm. [House of Fun Soft Play](/soft-play/edinburgh/house-of-fun-soft-play-edinburgh) in Dalkeith publishes no child entry price — only that under-6-month-olds go free, each child booking includes two free adults, and extra adults are £8 on the door. One third-party listing says it is temporarily closed, so check before you travel.",
        "For the trampoline parks, [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) in Musselburgh charges £15.45 for a 60-minute Open Jump, £19.45 for 90 minutes and £21.45 for 120 minutes, for ages 4 and over, with a family pass for four at £54 for 60 minutes; its dedicated soft play for ages 6 and under starts at £6.50, and Toddler Takeover for ages 1 to 6 starts at £10.50. [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) charges £15 for a one-hour Open Jump, £5 for parent-and-toddler sessions, £8 for SEN sessions and £13.50 for its after-school deal, with a family pass at £41.95. [Ryze Edinburgh](/soft-play/edinburgh/ryze) in Dalkeith publishes no prices on its readable pages; third-party listings put Open Jump from £14 and KidJump for ages 2 to 6 from £9, with parties from £199.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[MakeBelieve - The Baby Play Place](/soft-play/edinburgh/makebelieve-the-baby-play-place-edinburgh) is the most baby-focused venue in the city centre: a two-level space for infants to age 12, with classes from ballet to messy play, open daily 9am to 4pm, and every child pays the same £10.80, including babies. [Ohana - Children's Stay & Play](/soft-play/edinburgh/ohana-children-s-stay-play-edinburgh) is built entirely for ages 0 to 5, in 1.5-hour sessions on weekdays only, with a sensory room and a ball pit with a double slide; weekends are private functions only. [The Steading](/soft-play/edinburgh/the-steading-edinburgh) in Rosewell is a small, calm soft play room for babies and under-5s only, with a maximum of six children per one-hour session, plus a sensory room at £5 per participant.",
        "Edinburgh Leisure's three soft plays all have separate baby areas: [Clambers](/soft-play/edinburgh/clambers-edinburgh) has a baby area for up to 18 months, [Scrambles Soft Play](/soft-play/edinburgh/scrambles-soft-play-edinburgh) has a large separate baby area with frames for toddlers aged 18 months to 3 years and juniors aged 4 to 10, and [Tumbles at Portobello Gymnastics and Softplay Centre](/soft-play/edinburgh/tumbles-at-portobello-gymnastics-and-softplay-centre-edinburgh) has distinct baby, toddler and junior zones. [Little Seedlings Soft Play at Dobbies Edinburgh](/soft-play/edinburgh/little-seedlings-soft-play-at-dobbies) has a baby area for ages 0 to 4 and a main area for ages 3 to 10. [Timetwisters Play Centre](/soft-play/edinburgh/timetwisters-play-centre-edinburgh) runs Toddler Time on term-time weekday mornings for pre-schoolers aged 4 and under. [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) runs Toddler Takeover for ages 1 to 6, [Ryze Edinburgh](/soft-play/edinburgh/ryze) runs KidJump for ages 2 to 6 with a daily 10–11am session for crawling babies to age 8, and [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) runs parent-and-toddler sessions at £5. [Conifox Adventure Park](/soft-play/edinburgh/conifox-adventure-park-edinburgh) has a small toddler area for ages 1 to 3 alongside its large frame for ages 4 to 12, and [House of Fun Soft Play](/soft-play/edinburgh/house-of-fun-soft-play-edinburgh) has a dedicated under-2s zone.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "In Leith, [Wonder World Soft Play Edinburgh (Leith)](/soft-play/edinburgh/wonder-world-soft-play-and-kids-group-party-venue-edinburgh-leith-edinburgh) runs Standard parties from £12.95 per child Monday to Thursday, Premium parties from £16.95 per child and Ultimate parties from £17.95 per child, each with 90 minutes of play and 30 minutes in a private party room with food, unlimited squash and water, and a party bag for every child on the Ultimate package. [Funparx Edinburgh](/soft-play/edinburgh/funparx) runs a Portal Party at £18 per guest — one hour in the full park, 45 minutes in a private party area, pizza, chips, crisps and grip socks — and a toddler party for ages 4 and under at £10 per guest. [MakeBelieve - The Baby Play Place](/soft-play/edinburgh/makebelieve-the-baby-play-place-edinburgh) runs private parties on Saturdays and Sundays, 10am to 12pm or 1pm to 3pm: £198 for up to 8 children or £299 for up to 12, with extra children at £10.80 each and no charge for grown-ups. [Ohana - Children's Stay & Play](/soft-play/edinburgh/ohana-children-s-stay-play-edinburgh) runs a Party Package at £295 for two hours of exclusive hire with a toddler bouncy castle, soft play, ball pit, sensory room and themed props, £395 with full venue hire, and a Gold Package at £550 including a bubble house.",
        "Edinburgh Leisure runs two-hour soft play parties at [Clambers](/soft-play/edinburgh/clambers-edinburgh), [Scrambles Soft Play](/soft-play/edinburgh/scrambles-soft-play-edinburgh) and [Tumbles at Portobello Gymnastics and Softplay Centre](/soft-play/edinburgh/tumbles-at-portobello-gymnastics-and-softplay-centre-edinburgh) — an hour of play followed by an hour in a dedicated party room with food and games, for ages 0 to 10, from £20 on its own site, though a third party gives £18.99, so confirm the price when you book. [Timetwisters Play Centre](/soft-play/edinburgh/timetwisters-play-centre-edinburgh) runs soft play parties of 1 hour 45 minutes with a party room, pizza and chips and an ice-cream dessert, for a minimum of 12 and a maximum of 30 children; a third party gives £16.50 per child, so confirm the price. It also runs laser tag parties for ages 6 and over on Thursdays and Fridays after closing. [Little Seedlings Soft Play at Dobbies Edinburgh](/soft-play/edinburgh/little-seedlings-soft-play-at-dobbies) runs Little Seedlings parties from £13 per child, with 90 minutes of soft play and food. [Saltire Soft Play](/soft-play/edinburgh/saltire-soft-play-edinburgh) in Mayfield runs a soft play party at £17 per child for a full two hours — 75 minutes of soft play and 45 minutes in an exclusive party room with a buffet and unlimited soft drinks — for a minimum of 10 and a maximum of 25 children. [Fort Douglas Adventure Park](/soft-play/edinburgh/fort-douglas-adventure-park-edinburgh) runs parties at £19 per child, with all-day access and exclusive use of the Birthday Bothy for a 3-hour slot. [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) runs toddler parties from £14.45 per person and standard parties from £16.95, with Premium and Ultimate packages up to £26.95. [House of Fun Soft Play](/soft-play/edinburgh/house-of-fun-soft-play-edinburgh) runs themed Jungle, Princess and Pirate parties with two hours of play and a kids' meal, for a minimum of 10 children, but publishes no price. [Conifox Adventure Park](/soft-play/edinburgh/conifox-adventure-park-edinburgh), [Little Farmers](/soft-play/edinburgh/little-farmers-edinburgh) and [Ryze Edinburgh](/soft-play/edinburgh/ryze) all run parties but do not publish prices on their own sites — a third party puts Ryze parties from £199.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "The clearest SEN provision is at [Clambers](/soft-play/edinburgh/clambers-edinburgh), where Edinburgh Leisure runs ASN soft play sessions on Tuesdays from 4pm to 5pm at the Royal Commonwealth Pool, open only to children with additional support needs — general access closes at 3.30pm on Tuesdays to set up. [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) runs dedicated SEN sessions at £8, with lower intensity, a slower pace and less noise. [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) runs SEN sessions for a calmer jump environment. [Ryze Edinburgh](/soft-play/edinburgh/ryze) runs ASCEND sessions, a dedicated session for guests with additional needs and their families, with the lights on, a low autism-friendly playlist and a sensory area to chill out in. [Funparx Edinburgh](/soft-play/edinburgh/funparx) runs ASN sessions with carers going free, and hosts SEN, school and group bookings on demand.",
        "For a quieter, smaller-scale visit, [The Steading](/soft-play/edinburgh/the-steading-edinburgh) in Rosewell has a sensory room at £5 per participant, with carers free, for up to six users aged 0 to 5 or four users if anyone is over 5, and its soft play room holds a maximum of six children. [Ohana - Children's Stay & Play](/soft-play/edinburgh/ohana-children-s-stay-play-edinburgh) has a sensory room as part of its stay-and-play studio and limits numbers in the room, though it publishes no dedicated SEN session. Air Thrill Edinburgh, not listed on this page yet, runs ASN Peaceful Play sessions with no music and reduced lighting, with carers free. None of the other dedicated soft play centres in Edinburgh publishes a regular SEN session, so as everywhere, term-time weekday mornings are generally the quietest time to visit — and it is worth asking a venue directly, as several run quieter provision without advertising it.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Edinburgh's trampoline parks are [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) at Fountain Park, with trampolines, climbing walls, a Climb & Jump combo and a family pass at £41.95, for ages 18 months and over; [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) in Musselburgh, with wall-to-wall trampolines, giant airbags, battle beams, Wipeout, tumble tracks and extreme slides, for ages 4 and over; and [Ryze Edinburgh](/soft-play/edinburgh/ryze) in Dalkeith, with trampolines, a foam pit, a stuntman airbag, a ninja obstacle course, trapeze and dodgeball, now rebranded around its Ninja Kidz Action Park. [Funparx Edinburgh](/soft-play/edinburgh/funparx) in Leith is not a trampoline park but suits older children, with a ninja obstacle course, an inflatable slide zone, a three-storey soft play and a retro arcade on one ticket.",
        "For older children who want soft play rather than trampolines, [Wonder World Soft Play Edinburgh (Leith)](/soft-play/edinburgh/wonder-world-soft-play-and-kids-group-party-venue-edinburgh-leith-edinburgh) takes children up to age 12, with a go-kart track and an interactive football pitch included in admission, and [Timetwisters Play Centre](/soft-play/edinburgh/timetwisters-play-centre-edinburgh) adds laser tag parties for ages 6 and over. [Conifox Adventure Park](/soft-play/edinburgh/conifox-adventure-park-edinburgh) in Kirkliston is the biggest day out of the lot, with an indoor soft play frame for ages 4 to 12 plus an outdoor adventure park for all ages, and [Fort Douglas Adventure Park](/soft-play/edinburgh/fort-douglas-adventure-park-edinburgh) in Dalkeith is an outdoor adventure playground for ages 1 to 12. [Little Farmers](/soft-play/edinburgh/little-farmers-edinburgh) in South Queensferry suits up to age 16, with indoor and outdoor play and animal shows. Air Thrill Edinburgh in Wester Hailes, not listed on this page yet, is an inflatable park for ages 5 and over with Wipeout and an interactive football pitch.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Edinburgh?',
        answer:
          "The cheapest published price in Edinburgh itself is [Ohana - Children's Stay & Play](/soft-play/edinburgh/ohana-children-s-stay-play-edinburgh) in Wester Hailes, at £5 for a child under 12 months and £6 per child for a 1.5-hour session, or £10 for two siblings. Edinburgh Leisure's [Clambers](/soft-play/edinburgh/clambers-edinburgh), [Tumbles at Portobello Gymnastics and Softplay Centre](/soft-play/edinburgh/tumbles-at-portobello-gymnastics-and-softplay-centre-edinburgh) and [Scrambles Soft Play](/soft-play/edinburgh/scrambles-soft-play-edinburgh) start from £1.50 pay-as-you-go, though their per-age prices are not published on the venue pages. Outside the city, [The Steading](/soft-play/edinburgh/the-steading-edinburgh) in Rosewell is £4 per child and [Little Seedlings Soft Play at Dobbies Edinburgh](/soft-play/edinburgh/little-seedlings-soft-play-at-dobbies) in Lasswade is £4.50 per child.",
      },
      {
        question: 'Where is the best soft play for toddlers in Edinburgh?',
        answer:
          "[Ohana - Children's Stay & Play](/soft-play/edinburgh/ohana-children-s-stay-play-edinburgh) in Wester Hailes is built entirely for ages 0 to 5, with a sensory room and a ball pit, at £6 per child. [MakeBelieve - The Baby Play Place](/soft-play/edinburgh/makebelieve-the-baby-play-place-edinburgh) in the West End suits infants to age 12, with no time limit, at £10.80 per child. [Clambers](/soft-play/edinburgh/clambers-edinburgh) has a baby area for up to 18 months, [Scrambles Soft Play](/soft-play/edinburgh/scrambles-soft-play-edinburgh) has a separate baby area and toddler frames, and [Timetwisters Play Centre](/soft-play/edinburgh/timetwisters-play-centre-edinburgh) runs Toddler Time on term-time weekday mornings for pre-schoolers aged 4 and under.",
      },
      {
        question: 'Can I book a birthday party at soft play in Edinburgh?',
        answer:
          "Yes. [Wonder World Soft Play Edinburgh (Leith)](/soft-play/edinburgh/wonder-world-soft-play-and-kids-group-party-venue-edinburgh-leith-edinburgh) runs parties from £12.95 per child, [Saltire Soft Play](/soft-play/edinburgh/saltire-soft-play-edinburgh) in Mayfield from £17 per child, [Funparx Edinburgh](/soft-play/edinburgh/funparx) from £18 per guest, and [MakeBelieve - The Baby Play Place](/soft-play/edinburgh/makebelieve-the-baby-play-place-edinburgh) from £198 for up to 8 children. Edinburgh Leisure runs two-hour parties at [Clambers](/soft-play/edinburgh/clambers-edinburgh), [Scrambles Soft Play](/soft-play/edinburgh/scrambles-soft-play-edinburgh) and [Tumbles at Portobello Gymnastics and Softplay Centre](/soft-play/edinburgh/tumbles-at-portobello-gymnastics-and-softplay-centre-edinburgh) from £20, and [Fort Douglas Adventure Park](/soft-play/edinburgh/fort-douglas-adventure-park-edinburgh) runs parties at £19 per child.",
      },
      {
        question: 'Is there SEN-friendly soft play in Edinburgh?',
        answer:
          "Yes. [Clambers](/soft-play/edinburgh/clambers-edinburgh) runs ASN soft play sessions on Tuesdays from 4pm to 5pm at the Royal Commonwealth Pool, for children with additional support needs only. [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) runs SEN sessions at £8, [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) runs SEN sessions, [Ryze Edinburgh](/soft-play/edinburgh/ryze) runs ASCEND sessions with the lights on and a low autism-friendly playlist, and [Funparx Edinburgh](/soft-play/edinburgh/funparx) runs ASN sessions with carers free. [The Steading](/soft-play/edinburgh/the-steading-edinburgh) in Rosewell has a sensory room at £5 per participant, with carers free.",
      },
      {
        question: 'Is there a trampoline park in Edinburgh?',
        answer:
          "Yes. [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) at Fountain Park charges £15 for a one-hour Open Jump, with climbing and a Climb & Jump combo. Just outside the city are [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) in Musselburgh, from £15.45 for 60 minutes, and [Ryze Edinburgh](/soft-play/edinburgh/ryze) in Dalkeith, with trampolines, a foam pit, a stuntman airbag and a ninja obstacle course. Air Thrill Edinburgh in Wester Hailes, not listed on this page yet, is an inflatable park for ages 5 and over.",
      },
      {
        question: 'What soft play in Edinburgh is open latest?',
        answer:
          "[Funparx Edinburgh](/soft-play/edinburgh/funparx) in Leith is open until 8pm Monday to Saturday and 7pm on Sundays, the latest closing time published on a venue's own site. [Ryze Edinburgh](/soft-play/edinburgh/ryze) in Dalkeith is open until 8pm Monday to Saturday and 6pm on Sundays, and [AirHop Adventure & Trampoline Park Edinburgh](/soft-play/edinburgh/airhop-adventure-trampoline-park) in Musselburgh is open until 8pm on Fridays and Saturdays. [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) lists closing at 8pm on its data, though a third party says 9pm or later, so check before you go. Most dedicated soft play centres close by 5pm or 5.30pm.",
      },
      {
        question: 'Is there soft play near Edinburgh city centre?',
        answer:
          "Yes. [MakeBelieve - The Baby Play Place](/soft-play/edinburgh/makebelieve-the-baby-play-place-edinburgh) is on Drumsheugh Place in the West End, open daily 9am to 4pm, at £10.80 per child with adults free and no time limit. [Clambers](/soft-play/edinburgh/clambers-edinburgh) is at the Royal Commonwealth Pool on Dalkeith Road, south of the centre, open daily 9am to 5pm (from 10am on Wednesdays). [Gravity Active Edinburgh](/soft-play/edinburgh/gravity-active) is at Fountain Park on Dundee Street, a short walk west of the centre. In Leith, [Wonder World Soft Play Edinburgh (Leith)](/soft-play/edinburgh/wonder-world-soft-play-and-kids-group-party-venue-edinburgh-leith-edinburgh) is on Easter Road, two minutes from the Foot of the Walk tram stop.",
      },
    ],
  },
  belfast: {
    // Belfast verified guide, rewritten 8 December 2026 from each venue's own website.
    // WARNING: the Belfast hub is very thin and none of the 3 listed venues is in
    // Belfast proper. Airtastic is in Newtownabbey (38 Mill Road, BT36 7BE), Happy
    // Littles is in Mallusk, Newtownabbey (BT36 4FS) and Roar and Explore Dairy Farm
    // is in Dunmurry (BT17 0AW). The guide says so plainly throughout — do not
    // present any of them as city-centre venues.
    // Prices verified from own sites 8 Dec 2026: Airtastic (air-tastic.com — soft play,
    // Inflata, parties), Happy Littles (happylittlesplay.com booking pages — 1hr and
    // 1.5hr sessions), Roar and Explore (roarandexplore.com homepage, crawled 4 Dec
    // 2026 — Dairy Farm and Kennedy Centre prices, parties, SEN Afternoons).
    // Happy Littles publishes no opening hours and no party price on its own site:
    // hours below (Mon–Fri 9:30am–4pm, Sat–Sun 9am–5pm) are Google/third-party
    // [VERIFY], and one listing says Tuesday closed [VERIFY]. A third-party listing
    // mentions a sensory room for children with additional needs [VERIFY — not on
    // its own site]. Data has no website for Happy Littles: happylittlesplay.com.
    // Roar data hours say Tuesday closed, but its own homepage (crawled 4 Dec 2026)
    // says open every day 9:30am–6pm while its own FAQs page says closed on term-time
    // Tuesdays [VERIFY]. Its toddler-morning end time also conflicts between own-site
    // pages: homepage says Mon–Fri 9:30am–12pm, What's On page says 9:30am–1pm
    // [VERIFY]. Kidify's £6.95 standard / £1.50 baby figures are stale — own site
    // is £7.95 / £2.00 and matches the data pricingHint. Roar's Kennedy Centre phone
    // (028 9061 2292) is the same number third-party listings give for Funky Monkeys
    // Kennedy Centre, which is no longer on Funky Monkeys' own centre locator
    // [VERIFY whether Funky Monkeys Kennedy rebranded as Roar & Explore Kennedy].
    // Missing from the data — genuine Belfast venues found in research [VERIFY adds]:
    // Funky Monkeys Cityside (Cityside Retail Park, 100–150 York St, BT1 1WA; own-site
    // prices under-4 £7.25/£8.75, over-4 £8.75/£9.50, under-1 £1.50, toddler mornings
    // £6.95, parties £13.95/£15.50pp, themed £15.95/£16.95pp, VIP £19.95pp, open
    // daily 9:30am–6pm); The Wee Playhouse (Unit 33 Argyle Business Centre, BT13 2AU,
    // up to 8yrs, separate baby area, no prices on own site; Google gives 39 N Howard
    // St BT13 2AP for the same business centre [VERIFY postcode]); Grove Wellbeing
    // Centre (120 York Rd, BT15 3HF; Better own site: soft play £3.95/child, junior
    // members free, preschool–10, parties £108.10 flat, soft play sessions listed
    // Mon–Thu 9am–8pm, Fri 9am–4pm & 6–8pm, Sat–Sun 10–11am); Roar and Explore
    // Kennedy Centre (568 Falls Rd, BT11 8TJ; £8.95/£6.50/£2.00, parties £13.95pp);
    // Park Centre Fun Zone (Park Centre, Donegall Rd, BT12 6HN — only 2 Google
    // reviews, no own site, phone is the shopping centre's; likely a small in-mall
    // play area, not a staffed soft play centre [VERIFY before adding]).
    // Nearby-town candidates [VERIFY adds, not Belfast proper]: Into the Woods Soft
    // Play Cafe, Carryduff (Unit 15 Carryduff Business Park, Comber Rd, BT8 8AN;
    // own-site prices soft play 4–10 £8.95, 2–3 £7.95, under-2 £5.50, role play £8.50,
    // combo £13.00, parties £21.50/£23.50pp); Playzone at Valley Leisure Centre,
    // Newtownabbey (40 Church Rd, BT36 7LJ; council site: ages 1–11, £5.43/session
    // 25 Jun–1 Sep 2026 reverting to £6.21 from 1 Sep [VERIFY current price], quiet
    // hour Wed & Thu 4–5pm); Little Play Studio, Glengormley (162B Antrim Rd,
    // BT36 7QZ; role-play centre, own-site peak £9.00 incl 1 adult, pre-walkers £5.00,
    // parties from £220 flat; own-site hours conflict — contact page says Mon–Sun
    // 9:30am–4pm, homepage lists Mon/Thu/Fri only [VERIFY]); Funworks, Glengormley
    // (3 Glenwell Rd, BT36 7RF — Kidify says permanently closed, other listings still
    // show it open [VERIFY open status before adding]).
    // Closed venues: We Are Vertigo Belfast (Titanic Quarter and Newtownbreda) closed
    // September 2025 — do not add. Altan Drive Playground & Soft Play Cafe (4 Altan
    // Dr, Dunmurry BT17 0UD) looks like a bad listing — Darlington phone number,
    // "open 24 hours", no reviews — do not add. Tír na nÓg Belfast (Unit 29 Work West
    // Enterprise, 301 Glen Rd, BT11 8BU) is described as "immersive play" with no clear
    // soft play offer [VERIFY before adding]. High Rise Lisburn (11A Altona Rd, Lisburn
    // BT27 5QB) has soft play for ages 3–8 and two sensory rooms — a Lisburn-hub
    // candidate, no prices captured [VERIFY].
    // No Belfast blog post was found in the repo, so none is linked.
    verifiedOn: '8 December 2026',
    contentUpdated: '2026-12-08',
    keepGeneratedTitle: true,
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'dundonald', label: 'Dundonald' },
      { slug: 'lisburn', label: 'Lisburn' },
    ],
    sections: [
      { heading: 'Soft play in Belfast: where it is', paragraphs: [
        "Be honest about the Belfast list before you plan a visit: none of the three venues listed on this page is actually in Belfast itself. [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) is at 38 Mill Road in Newtownabbey (BT36 7BE), about five miles north of the city centre, beside the Abbey Centre. [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) is further north still, at Unit 3, Building 10, Central Park, Mallusk, Newtownabbey (BT36 4FS). [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) is in Dunmurry, at the Dairy Farm Shopping Centre, 3 Stewartstown Road (BT17 0AW), south-west of the city. There is currently no dedicated soft play centre listed in the city centre itself — the closest city-centre option, Funky Monkeys Cityside at Cityside Retail Park on York Street (BT1 1WA), is not listed on this page yet, and neither is The Wee Playhouse off the Shankill Road (BT13) or the soft play at Grove Wellbeing Centre on York Road (BT15 3HF). Check those before you travel, as they are not on this page.",
        "Of the three listed venues, [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) is the biggest day out: ten-pin bowling, a large Inflata Park, laser tag, an arcade, the NY Kitchen diner and a soft play centre for children under 4ft 7in, all under one roof. [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) is a dedicated soft play centre with a jungle-themed frame, a toddler area and Roary's Café, and it has a second branch, Roar and Explore Kennedy Centre, inside the Kennedy Centre on the Falls Road (BT11 8TJ) — also not listed on this page yet. [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) is the smallest of the three: a play café for children aged 6 months to 6 years in Mallusk, with a table allocation system, so you book a session and get a table for your slot.",
        "One big Belfast name is gone: We Are Vertigo, which had a large inflatable park, adventure climbing and a soft play village at Newtownbreda and the Titanic Quarter, closed in September 2025, so do not travel to either site expecting it to be open. Just outside Belfast, the Dundonald hub has Funky Monkeys Dundonald at East Point Entertainment Village, and the Lisburn hub has Happy Days Lisburn on Moira Road — see [soft play in Dundonald](/soft-play/dundonald) and [soft play in Lisburn](/soft-play/lisburn). Also just outside the city is Into the Woods, a soft play and role-play café in Carryduff (BT8 8AN), and Playzone, the council-run space-themed soft play at Valley Leisure Centre in Newtownabbey — neither is listed on this page yet.",
      ] },
      { heading: 'Prices: what soft play costs in Belfast', paragraphs: [
        "Among the three listed venues, the cheapest standard entry for a young child is the toddler morning at [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast): £5.95 on weekday mornings in term time, against £7.95 standard entry, with babies and non-walkers at £2.00. [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) charges by session length rather than by peak times: a 1-hour session is £7.00 for ages 1 to 6 and £4.80 for ages 6 months to 1 year, each including one adult, with additional adults at £2.00; a 1.5-hour session is £8.90 and £5.90. Prices below are as published on each venue's own website on 8 December 2026; check before you travel.",
        "[Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) charges for 90-minute walk-in soft play sessions: under-1s £1.95, under-4s £8.25 off-peak or £8.75 at peak, and over-4s £8.75 off-peak or £9.50 at peak. Off-peak is Monday to Friday in school term time; peak is Saturdays, Sundays, school and bank holidays. Its toddler mornings, Monday to Friday 9:30–11:30am in term time with free biscuits and juice, are £6.95. Soft play is open Monday to Saturday 9:30am–6pm and Sundays 11am–6pm, after a quiet session from 9:30–11am. [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) runs 90-minute sessions, open daily 9:30am–6pm with last admission at 4:30pm — though its own FAQs page still says it is closed on term-time Tuesdays, so check the day before you go. Its Kennedy Centre branch on the Falls Road charges more: £8.95 standard, £6.50 for toddler mornings and £2.00 for babies and non-walkers.",
        "For context, the cheapest soft play actually in Belfast is not on this page yet: Grove Wellbeing Centre on York Road lists casual soft play at £3.95 per child, with junior members free, for preschoolers up to age 10. Funky Monkeys Cityside, also not yet listed, charges £7.25 off-peak or £8.75 at peak for under-4s and £8.75 or £9.50 for over-4s for 90 minutes, with under-1s at £1.50 (free with an older sibling) and toddler mornings at £6.95. In Carryduff, Into the Woods charges £8.95 for ages 4 to 10, £7.95 for ages 2 to 3 and £5.50 for under-2s for 90 minutes of soft play, with role play at £8.50 and a soft play and role play combo at £13.00 for under-7s. Playzone at Valley Leisure Centre in Newtownabbey lists £5.43 per session on the council site, though that figure was dated to summer 2026 with a rise to £6.21 from 1 September, so check the current price.",
      ] },
      { heading: 'Babies and toddlers', paragraphs: [
        "[Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) is built entirely around the youngest children: it takes ages 6 months to 6 years only, in 1-hour or 1.5-hour bookable sessions, with one adult included in each child's price. [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) has a dedicated toddler area for under-3s with a sensory ball pit, a safari hut and a toddler slide, separate from the junior frame for ages 3 to 10, and runs toddler mornings on weekday mornings in term time at £5.95, with free juice and toast for each child until 11:30am. Babies and non-walkers are £2.00.",
        "[Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) runs toddler mornings Monday to Friday, 9:30–11:30am in term time, at £6.95 with free biscuits and juice, and charges £1.95 for under-1s. Its soft play frame covers three levels with slides, crawl tubes, swings, obstacles, role-play zones and cosy coupe cars, for children under 4ft 7in. For babies in Belfast itself, The Wee Playhouse — not yet listed — has a separate soft play area for babies alongside its main frame for children up to 8, and Grove Wellbeing Centre's safari-themed soft play takes children from preschool age. Little Play Studio in Glengormley, also not yet listed, is a role-play centre for children from 6 months with eight role-play areas and a sensory area.",
      ] },
      { heading: 'Birthday parties', paragraphs: [
        "[Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) runs parties at £12.95 per child (£13.95 at its Kennedy Centre branch), for 1 hour 30 minutes of play and party time with a hot meal plus dessert, unlimited jugs of juice, a dedicated party host, printable invitations and a free return pass for the birthday child. It also has a private gaming party room, The Last Level, at Dairy Farm at £12.95 per child, or £17.95 after hours. [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) runs soft play parties at £13.95 per child off-peak or £15.50 at peak, with a minimum of 10 children, and private after-hours soft play parties at £19.95 per child with a minimum of 20 children. Its Inflata parties are £17.50 off-peak or £21.50 at peak per child, and private Inflata parties £26.95.",
        "[Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) publishes no party price on its own website, so ask the venue directly if you want a party there. Of the Belfast venues not yet listed, Funky Monkeys Cityside runs parties at £13.95 off-peak or £15.50 at peak per child, themed parties at £15.95 or £16.95, and private VIP parties at £19.95, all with a minimum of 10 children (20 for VIP) and a free return pass. Grove Wellbeing Centre lists a birthday party of one hour in the soft play plus one hour in the party room at £108.10 flat. Into the Woods in Carryduff charges £21.50 per child for a soft play party (90 minutes of play plus 30 minutes in the party room plus food, minimum 10 guests) and £23.50 for a combined soft play and role play party.",
      ] },
      { heading: 'SEN-friendly soft play', paragraphs: [
        "[Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) runs SEN Afternoons in term time, 2–6pm, listed on its own website as relaxed afternoon sessions at Dairy Farm — check the current days before you go, as no weekday is stated. Its play areas are wheelchair-friendly at the bottom levels of both the toddler and junior frames. [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) runs a Quiet Session on Sundays from 9:30–11am, described on its own site as autism-friendly: no music and no loud announcements, no strobe lights or flashing lights, minimum house lights, more space and reduced capacity. The same Sunday 10am quiet slot, Quiet Air, applies to its Inflata Park.",
        "[Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) is described in a third-party listing as having a sensory room designed for children with additional needs, but this is not on its own website, so check with the venue before relying on it — and no dedicated SEN session time was found for it. No SEN session was found on Funky Monkeys Cityside's own site either. Outside the listed venues, Playzone at Valley Leisure Centre in Newtownabbey runs a quiet hour on Wednesdays and Thursdays from 4–5pm, according to the council site, and the Valley Leisure Centre also has a sensory room. As everywhere, term-time weekday mornings are generally the quietest time to visit.",
      ] },
      { heading: 'Trampoline parks and older children', paragraphs: [
        "Belfast has no trampoline park on this page, and no trampoline park in the city at all since We Are Vertigo closed in September 2025 — its Titanic Quarter and Newtownbreda sites had the city's inflatable parks, ninja course and indoor skydiving. The nearest trampoline park is Airtastic Craigavon, which is not covered by a hub page on this site. What Belfast does have for older children is inflatables rather than trampolines: [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) has a large Inflata Park for ages 5 and over at £15.95 for an hour (£11.95 on Fabulous Fridays in term time), plus grip socks at £1.50, with a small Little Air toddler section for ages 1 to 4 at £4.50. It also has ten-pin bowling (adults £7.50 a game, under-16s £6.95) and laser tag (one game £8.95, or £6.95 on Fridays).",
        "For older children who have outgrown soft play, [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) only goes up to age 10, and [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) soft play is limited to children under 4ft 7in — but its bowling, laser tag, arcade and Inflata Park have no such ceiling. [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) is for ages 6 months to 6 years only, so it is not an option for older children at all. Grove Wellbeing Centre's soft play, not yet listed, also tops out at age 10.",
      ] },
    ],
    faqs: [
      {
        question: 'What is the cheapest soft play in Belfast?',
        answer:
          "Among the venues listed on this page, the cheapest is a toddler morning at [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) at £5.95 on term-time weekday mornings, or £4.80 for a 1-hour session for ages 6 months to 1 year at [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe). Standard entry is £7.95 at Roar and Explore Dairy Farm and £7.00 for a 1-hour session for ages 1 to 6 at Happy Littles. The cheapest soft play actually in Belfast is not listed yet: Grove Wellbeing Centre on York Road lists casual soft play at £3.95 per child, with junior members free.",
      },
      {
        question: 'Where is the best soft play for toddlers in Belfast?',
        answer:
          "[Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) is built for toddlers: ages 6 months to 6 years only, in 1-hour or 1.5-hour sessions with a table for your group. [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) has a dedicated toddler area for under-3s and weekday toddler mornings at £5.95 with free juice and toast until 11:30am. [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) runs toddler mornings Monday to Friday, 9:30–11:30am in term time, at £6.95 with free biscuits and juice. The Wee Playhouse off the Shankill Road, not yet listed, has a separate baby area for children up to 8.",
      },
      {
        question: 'Can I book a birthday party at soft play in Belfast?',
        answer:
          "Yes. [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) charges £12.95 per child for 90 minutes of play and party time with a hot meal, dessert, unlimited juice, a host and a free return pass for the birthday child. [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) charges £13.95 per child off-peak or £15.50 at peak for soft play parties, with a minimum of 10 children. [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) publishes no party price on its own website, so ask the venue directly.",
      },
      {
        question: 'Is there SEN-friendly soft play in Belfast?',
        answer:
          "Yes, at two of the listed venues. [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) runs SEN Afternoons in term time from 2–6pm, described on its own site as relaxed afternoon sessions, and its play areas are wheelchair-friendly at the bottom levels. [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) runs an autism-friendly Quiet Session on Sundays from 9:30–11am, with no music or announcements, no strobe lights, minimum house lights and reduced capacity. [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) is described in a third-party listing as having a sensory room, but this is not on its own website, so check with the venue.",
      },
      {
        question: 'Is there a trampoline park in Belfast?',
        answer:
          "No — Belfast currently has no trampoline park. We Are Vertigo, which had the city's inflatable parks and adventure climbing at Newtownbreda and the Titanic Quarter, closed in September 2025. The nearest trampoline park is Airtastic Craigavon. The closest thing in Belfast itself is the Inflata Park at [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) in Newtownabbey: an inflatable park, not trampolines, for ages 5 and over at £15.95 for an hour, or £11.95 on Fabulous Fridays in term time.",
      },
      {
        question: 'Which soft play in Belfast is open latest?',
        answer:
          "None of the listed soft play areas stays open late. [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) soft play and [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) both close at 6pm — Airtastic's wider centre stays open until 9:30pm on weekdays and 10:30pm on Fridays and Saturdays, but that is for bowling, laser tag and the arcade, not soft play. [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) closes around 4pm on weekdays and 5pm at weekends, according to third-party listings, as it publishes no hours on its own site. Grove Wellbeing Centre, not yet listed, lists soft play sessions until 8pm Monday to Thursday.",
      },
      {
        question: 'Is there soft play near Belfast city centre?',
        answer:
          "Not on this page. All three listed venues are outside the city centre: [Roar and Explore Dairy Farm](/soft-play/belfast/roar-and-explore-dairy-farm-belfast) in Dunmurry is the closest, south-west of the centre, while [Airtastic Entertainment Centre Belfast](/soft-play/belfast/airtastic-entertainment-centre) is about five miles north in Newtownabbey and [Happy Littles Play Cafe](/soft-play/belfast/happy-littles-play-cafe) is further north in Mallusk. The nearest soft play to the city centre is Funky Monkeys Cityside at Cityside Retail Park on York Street (BT1 1WA), followed by Grove Wellbeing Centre on York Road (BT15 3HF) and The Wee Playhouse off the Shankill Road (BT13) — none of the three is listed on this page yet.",
      },
    ],
  },

}


export function getHubGuide(citySlug: string): HubGuide | undefined {
  return GUIDES[citySlug]
}

/** `Soft Play in Brighton & Hove: 6 Indoor Play Centres (2026)` — N is the live main-list count. */
export function buildGuideTitle(name: string, total: number, year: number): string {
  if (total <= 0) return `Soft Play in ${name}`
  return `Soft Play in ${name}: ${total} Indoor Play ${total === 1 ? 'Centre' : 'Centres'} (${year})`
}

/**
 * A guide hub's FAQ: the generic data questions it keeps (keepGenericFaqs), then its own.
 * The guide's own questions always render in full; the kept generics fill whatever room
 * is left up to MAX_FAQS. Without keepGenericFaqs, the generic list fills the room the
 * guide's FAQs leave, as before. Previously the kept generics were not capped to the
 * room left, so with 2 generics + 7 own questions the last 2 own questions were cut
 * off by the final slice and never appeared on the page.
 */
export function composeGuideFaqs(guide: HubGuide, generic: Faq[]): Faq[] {
  const hasParty = guide.faqs.some((f) => /part(y|ies)/i.test(f.question))
  const room = Math.max(0, MAX_FAQS - guide.faqs.length)
  const kept = guide.keepGenericFaqs
    ? generic.filter((f) => guide.keepGenericFaqs!.some((re) => re.test(f.question))).slice(0, room)
    : generic.filter((f) => !(hasParty && /birthday party/i.test(f.question))).slice(0, room)
  return [...kept, ...guide.faqs].slice(0, MAX_FAQS)
}

function joinList(items: string[]): string {
  return items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

/**
 * Two sentences that answer "where is the best soft play in X?" from the hub's own data:
 * the highest-rated venues (20+ reviews) with their town, then the live counts. Null when
 * no venue has enough reviews to rank, so nothing is claimed.
 */
export function buildAnswerFirst(input: {
  name: string
  venues: (StatsVenue & { area: string | null })[]
  nearbyCount: number
  nearbyTowns: string[]
}): string | null {
  const { name, venues, nearbyCount, nearbyTowns } = input
  const top = rankTopRated(venues, 3)
  if (top.length === 0) return null
  // A venue's town is only worth naming when it differs from the hub ("Adventure Play Town in Hull" on the Hull page says nothing).
  const areaOf = (slug: string) => {
    const area = venues.find((v) => v.slug === slug)?.area
    return area && area.toLowerCase() !== name.toLowerCase() ? area : null
  }
  const first = top[0]
  const where = areaOf(first.slug)
  const rest = top.slice(1).map((t) => (areaOf(t.slug) ? `${t.name} (${areaOf(t.slug)})` : t.name))
  const nearby = nearbyCount > 0 ? ` and ${nearbyCount} more in nearby ${nearbyTowns.length ? `towns (${joinList(nearbyTowns)})` : 'towns'}` : ''
  return (
    `The highest-rated soft play in ${name} is ${first.name}${where ? ` in ${where}` : ''}, ` +
    `rated ${first.rating.toFixed(1)} from ${first.reviews.toLocaleString('en-GB')} reviews` +
    `${rest.length ? `, followed by ${joinList(rest)}` : ''}. ` +
    `We list ${venues.length} soft play ${venues.length === 1 ? 'centre' : 'centres'} in ${name}${nearby}.`
  )
}


// ── Data-driven guides ────────────────────────────────────────────────────────────────────
//
// For big hubs, a guide built entirely from the hub's own listing data at render time: counts,
// which venues list a toddler area / parties / SEN-friendliness, and the best-rated venues
// (20+ reviews). Nothing is written by hand about a venue, so nothing can be stale or invented;
// where the data has no answer the section is omitted. Names are only used when the listing's
// postcode sits in the hub's own area (`postcodeAreas`), so a venue wrongly filed under the hub
// (a Glasgow listing under Birmingham, say) is never presented as local.

export interface GuideVenue extends StatsVenue {
  postcode?: string | null
  area?: string | null
  baby_area?: boolean
}

interface DataGuideConfig {
  /** Outward postcodes (e.g. "LS14") whose venues may be named. Omit = no restriction. */
  allow?: RegExp
  nearbyHubs: { slug: string; label: string }[]
  londonAreas?: boolean
}

const DATA_GUIDES: Record<string, DataGuideConfig> = {
  london: { londonAreas: true, nearbyHubs: [{ slug: 'dartford', label: 'Dartford' }, { slug: 'southend', label: 'Southend-on-Sea' }] },
  birmingham: { allow: /^(B|CV|DY|WS|WV|TF|WR)\d/, nearbyHubs: [{ slug: 'stoke', label: 'Stoke-on-Trent' }] },
  manchester: { allow: /^(M|SK)\d/, nearbyHubs: [{ slug: 'bolton', label: 'Bolton' }, { slug: 'mossley', label: 'Mossley' }, { slug: 'liverpool', label: 'Liverpool' }] },
  edinburgh: { allow: /^EH\d/, nearbyHubs: [{ slug: 'glasgow', label: 'Glasgow' }] },
  liverpool: { allow: /^L\d/, nearbyHubs: [{ slug: 'manchester', label: 'Manchester' }] },
  bristol: { allow: /^BS\d/, nearbyHubs: [{ slug: 'cardiff', label: 'Cardiff' }] },
  leeds: { allow: /^LS\d/, nearbyHubs: [{ slug: 'bradford', label: 'Bradford' }, { slug: 'halifax', label: 'Halifax' }, { slug: 'huddersfield', label: 'Huddersfield' }, { slug: 'york', label: 'York' }] },
  swansea: { allow: /^SA([1-9]|1[0-3])$/, nearbyHubs: [{ slug: 'llanelli', label: 'Llanelli' }, { slug: 'cardiff', label: 'Cardiff' }] },
  glasgow: { allow: /^G\d/, nearbyHubs: [{ slug: 'edinburgh', label: 'Edinburgh' }] },
  sheffield: { allow: /^S([1-9]|1\d|2\d|3[0-6])$/, nearbyHubs: [{ slug: 'barnsley', label: 'Barnsley' }, { slug: 'doncaster', label: 'Doncaster' }] },
  // Phase 3 (25 Nov 2026): the hubs with the most Search Console impressions that had no guide.
  // `allow` is the hub's own postcode area(s): venues filed here from further away are counted but not named.
  stoke: { allow: /^ST\d/, nearbyHubs: [{ slug: 'crewe', label: 'Crewe' }, { slug: 'stafford', label: 'Stafford' }] },
  sunderland: { allow: /^(SR\d|NE3[5-8]|DH[45])$/, nearbyHubs: [{ slug: 'newcastle', label: 'Newcastle' }, { slug: 'durham', label: 'Durham' }] },
  southend: { allow: /^SS\d/, nearbyHubs: [{ slug: 'colchester', label: 'Colchester' }, { slug: 'dartford', label: 'Dartford' }] },
  barnsley: { allow: /^S7[0-5]$/, nearbyHubs: [{ slug: 'sheffield', label: 'Sheffield' }, { slug: 'doncaster', label: 'Doncaster' }, { slug: 'huddersfield', label: 'Huddersfield' }] },
  huddersfield: { allow: /^HD\d/, nearbyHubs: [{ slug: 'halifax', label: 'Halifax' }, { slug: 'barnsley', label: 'Barnsley' }, { slug: 'leeds', label: 'Leeds' }] },
  lincoln: { allow: /^LN\d/, nearbyHubs: [{ slug: 'scunthorpe', label: 'Scunthorpe' }, { slug: 'skegness', label: 'Skegness' }] },
  bradford: { allow: /^BD\d/, nearbyHubs: [{ slug: 'leeds', label: 'Leeds' }, { slug: 'halifax', label: 'Halifax' }] },
  halifax: { allow: /^HX\d/, nearbyHubs: [{ slug: 'huddersfield', label: 'Huddersfield' }, { slug: 'bradford', label: 'Bradford' }] },
  cardiff: { allow: /^CF\d/, nearbyHubs: [{ slug: 'swansea', label: 'Swansea' }, { slug: 'bristol', label: 'Bristol' }] },
  york: { allow: /^YO\d/, nearbyHubs: [{ slug: 'leeds', label: 'Leeds' }, { slug: 'beverley', label: 'Beverley' }] },
  bolton: { allow: /^BL\d/, nearbyHubs: [{ slug: 'manchester', label: 'Manchester' }] },
  doncaster: { allow: /^DN([1-9]|1[0-2])$/, nearbyHubs: [{ slug: 'barnsley', label: 'Barnsley' }, { slug: 'sheffield', label: 'Sheffield' }] },
}

export function hasDataGuide(citySlug: string): boolean {
  return citySlug in DATA_GUIDES
}

const outward = (pc: string | null | undefined) => pc?.trim().toUpperCase().match(/^([A-Z]{1,2}\d[A-Z\d]?)\s*\d[A-Z]{2}$/)?.[1] ?? null
const postcodeArea = (pc: string | null | undefined) => outward(pc)?.match(/^[A-Z]+/)?.[0] ?? null

function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`
}

function link(citySlug: string, v: GuideVenue): string {
  const label = v.name.replace(/[\[\]()]/g, '').trim()
  return `[${label}](/soft-play/${citySlug}/${v.slug})`
}

/** "[A](/…) (M14), [B](/…) (M20) and 3 more" — most-reviewed first, so the choice is data, not taste. */
function nameList(citySlug: string, venues: GuideVenue[], limit = 8): string {
  const sorted = [...venues].sort((a, b) => Number(b.review_count ?? 0) - Number(a.review_count ?? 0) || a.name.localeCompare(b.name))
  const shown = sorted.slice(0, limit).map((v) => {
    const d = outward(v.postcode)
    return `${link(citySlug, v)}${d ? ` (${d})` : ''}`
  })
  const more = sorted.length - shown.length
  const parts = more > 0 ? [...shown, `${more} more`] : shown
  return parts.length <= 1 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`
}

/**
 * The guide for a hub in DATA_GUIDES, from its main-list venues; undefined for any other hub or if
 * there are fewer than 4 venues. `blog` is the hub's own "best of" post, linked as editorial picks.
 */
export function buildDataGuide(
  citySlug: string,
  cityName: string,
  venues: GuideVenue[],
  blog?: { slug: string; title: string } | null
): HubGuide | undefined {
  const cfg = DATA_GUIDES[citySlug]
  if (!cfg || venues.length < 4) return undefined

  const n = venues.length
  const nameable = cfg.allow ? venues.filter((v) => cfg.allow!.test(outward(v.postcode) ?? '')) : venues
  const toddler = nameable.filter((v) => v.toddler_area)
  const baby = nameable.filter((v) => v.baby_area && !v.toddler_area)
  const parties = nameable.filter((v) => v.parties)
  const sen = nameable.filter((v) => v.sen_friendly)
  const top = rankTopRated(nameable, 5)
  const sections: GuideSection[] = []
  // When only some listings can be named (the rest have a postcode outside the hub's area), say so
  // rather than implying the named venues are all of them.
  const inCity = nameable.length < n ? `${cityName}'s own postcodes` : cityName

  // 1. overview
  const counts: string[] = []
  const nT = venues.filter((v) => v.toddler_area).length
  const nB = venues.filter((v) => v.baby_area).length
  const nP = venues.filter((v) => v.parties).length
  const nS = venues.filter((v) => v.sen_friendly).length
  if (nT) counts.push(`${nT} ${nT === 1 ? 'lists' : 'list'} a toddler area`)
  if (nB) counts.push(`${nB} ${nB === 1 ? 'lists' : 'list'} a baby area`)
  if (nP) counts.push(`${nP} ${nP === 1 ? 'offers' : 'offer'} birthday parties`)
  if (nS) counts.push(`${nS} ${nS === 1 ? 'is' : 'are'} marked SEN-friendly`)
  const countText = counts.length <= 1 ? counts.join('') : `${counts.slice(0, -1).join(', ')} and ${counts[counts.length - 1]}`
  const overview = [
    `We list ${plural(n, 'soft play centre')} in ${cityName}${counts.length ? `. Of those, ${countText}` : ''}.`,
  ]
  if (!cfg.londonAreas) {
    const byDistrict = new Map<string, number>()
    for (const v of venues) {
      const d = outward(v.postcode)
      if (d) byDistrict.set(d, (byDistrict.get(d) ?? 0) + 1)
    }
    const busiest = [...byDistrict.entries()].filter(([, k]) => k >= 2).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 4)
    if (busiest.length >= 2) overview.push(`The postcode districts with the most listings are ${busiest.map(([d, k]) => `${d} (${k})`).join(', ')}.`)
  }
  if (blog) overview.push(`For our editorial picks, read [${blog.title}](/blog/${blog.slug}); this page is the complete, current list.`)
  sections.push({ heading: `Soft play in ${cityName}: a local guide`, paragraphs: [overview.join(' ')] })

  // 2. London areas (postcode prefixes from lib/londonAreas.ts)
  if (cfg.londonAreas) {
    const lines: string[] = []
    for (const area of LONDON_AREAS) {
      const inArea = venues.filter((v) => getLondonAreaSlug(v.postcode) === area.slug)
      if (!inArea.length) continue
      const prefixes = [...new Set(inArea.map((v) => postcodeArea(v.postcode)).filter((x): x is string => !!x))].sort()
      lines.push(`${area.name} (${prefixes.join(', ')}): ${plural(inArea.length, 'centre')}, including ${nameList(citySlug, inArea, 3)}.`)
    }
    if (lines.length) sections.push({ heading: `Soft play in London by area`, paragraphs: lines })
  }

  // 3. toddlers and babies
  if (toddler.length || baby.length) {
    const p: string[] = []
    if (toddler.length) p.push(`${plural(toddler.length, 'venue')} in ${inCity} ${toddler.length === 1 ? 'lists' : 'list'} a toddler area: ${nameList(citySlug, toddler)}.`)
    if (baby.length) p.push(`${baby.length === 1 ? 'Another lists' : `${baby.length} more list`} a baby area: ${nameList(citySlug, baby)}.`)
    sections.push({ heading: 'Babies and toddlers', paragraphs: p })
  }

  // 4. parties
  if (parties.length) {
    sections.push({
      heading: 'Birthday parties',
      paragraphs: [`${plural(parties.length, 'venue')} in ${inCity} ${parties.length === 1 ? 'is' : 'are'} listed as offering birthday parties: ${nameList(citySlug, parties)}. Packages and prices are set by each venue, so ask them for a current quote.`],
    })
  }

  // 5. SEN
  if (sen.length) {
    sections.push({
      heading: 'SEN-friendly soft play',
      paragraphs: [`${plural(sen.length, 'venue')} in ${inCity} ${sen.length === 1 ? 'is' : 'are'} listed as SEN-friendly: ${nameList(citySlug, sen)}. What that means varies — quiet sessions, sensory rooms, smaller groups — so ask the venue what it offers and when.`],
    })
  }

  // 6. best rated
  if (top.length) {
    const bySlug = new Map(nameable.map((v) => [v.slug, v]))
    const items = top.map((t) => `${link(citySlug, bySlug.get(t.slug)!)} ${t.rating.toFixed(1)} from ${t.reviews.toLocaleString('en-GB')} reviews`)
    sections.push({
      heading: 'Highest rated',
      paragraphs: [`Venues with ${MIN_REVIEWS_FOR_TOP_RATED} or more reviews, best rated first: ${items.join('; ')}.`],
    })
  }

  return { kind: 'listings', sections, faqs: [], nearbyHubs: cfg.nearbyHubs }
}
