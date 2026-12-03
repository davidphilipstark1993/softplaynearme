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

export const MAX_FAQS = 7

/** Prices quoted below were read from each venue's own website on this date. */
export const PRICES_ON = '27 October 2026'
/** Opening hours quoted in the FAQs below are as listed on the venue pages on this date. */
export const HOURS_ON = '16 November 2026'

const GUIDES: Record<string, HubGuide> = {
  worthing: {
    contentUpdated: '2026-11-16',
    keepGenericFaqs: [/^How many soft play/, /^How much does soft play cost/],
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
        question: 'Is any soft play near Worthing open late?',
        answer:
          `Out of Bounds in Angmering is the latest we list: until 8pm on Fridays and Saturdays (6pm other days, closed Mondays). Harbour Park in Littlehampton is open until 7pm on Mondays and 6pm the rest of the week. In Worthing and Lancing, Space Station closes at 5:15pm (3:15pm Monday to Wednesday), The Lighthouse at 5pm at the latest, and Hope Hive closes by 1:30pm. Hours as listed on ${HOURS_ON}; they change in school holidays, so check before you go.`,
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
    contentUpdated: '2026-11-16',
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
          `The community sessions are the cheapest: Hangleton Community Centre lists soft play from 9:30am to 2pm, Monday to Friday, at £2 per family; Old Boat Corner lists Tuesday and Wednesday mornings (9:30am–12pm) at £3.50; and King Alfred Leisure Centre lists Tuesday (9am–12:30pm) and Friday sessions from £5.25 for one child. Of the centres, Palace Play charges £6.50 under 0.9m and £9 over 0.9m for all day (nobody over 1.5m), and Funplex charges £7.45 in term time and £9.95 at peak times (weekends, inset days and school holidays), plus £2.25 per adult. Prices as published by each venue on ${PRICES_ON}; check before you travel.`,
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
          `The weekly community sessions: Hangleton Community Centre in Hove at £2 per family (Monday to Friday, 9:30am–2pm), Old Boat Corner in Hollingbury at £3.50 (Tuesday and Wednesday mornings) and King Alfred Leisure Centre from £5.25 for one child. Of the soft play centres, Palace Play starts at £6.50 for under-0.9m children and Funplex at £7.45 in term time. Prices as published on ${PRICES_ON}.`,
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
    // Prices and venue notes: the hand-checked Hull list (data/hullCuratedVenues.ts, approved
    // 14 September 2026, from each venue's own website). Areas: our listings' postcodes.
    verifiedOn: '14 September 2026',
    contentUpdated: '2026-11-17',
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
          "Prices published by the venues themselves: Adventure Play Town charges £6.50 per child and £2.50 per adult, with pre-walkers free, for a 90-minute session. Let's Play Hull charges £7 for children aged 1–7, £5 for babies under 12 months and £2 for adults, also for 90 minutes. Crazy Club at Superbowl is £6.50 for ages 1+ off-peak (adults free) and £7.50 at peak times (adults £1), with under-1s £2. Ping Pong Tots has published midweek soft play at £10, and our listing for Little Astronauts shows prices from £8.95. Just outside the city, Blue Kangaroo in Cottingham charges £6.95 for ages 1–8, and Kingstown Wacky Warehouse in Hedon around £5 for general play and £3.50 for tots. Little Monkeys at Active+ doesn't publish soft play prices clearly, so ask the venue.",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Let's Play Hull has a baby soft play area within its fantasy village, and babies under 12 months pay less than older children. Adventure Play Town lets pre-walkers in free. Ping Pong Tots combines soft play with role play. In Cottingham, [Blue Kangaroo](/soft-play/hull/blue-kangaroo-hull) is for children up to about 8, so younger ones aren't sharing the frame with much older children, and it lets babies up to 8 months in free. [Kingstown Wacky Warehouse](/soft-play/hull/kingstown-wacky-warehouse-hull) in Hedon has a separate tots price.",
        ],
      },
      {
        heading: 'SEN and sensory play',
        paragraphs: [
          "Let's Play Hull is listed with SEN sessions, and Simsory Sensory in Bransholme is a sensory play venue. Session times change through the year, so check with the venue before you go, and ask whether a quieter session is available.",
        ],
      },
      {
        heading: 'Older children',
        paragraphs: [
          "Once a frame stops being a challenge, Rock Up Hull adds climbing walls to its soft play, and [Inflata Nation](/soft-play/hull/inflata-nation-inflatable-theme-park) is an inflatable park; both price by booking, so book online for current prices. Gravity Active Hull is a trampoline park. [William's Den](/soft-play/hull/william-s-den-hull) near North Cave is an adventure play barn and says on its own site that it is not soft play.",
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
          "Most published prices in Hull are £6.50–£7 per child: Adventure Play Town £6.50 (adults £2.50, pre-walkers free), Let's Play Hull £7 for ages 1–7 (babies £5, adults £2) and Crazy Club at Superbowl £6.50 off-peak or £7.50 at peak times. Ping Pong Tots has published £10 midweek, and Little Astronauts is listed from £8.95. Prices as published by the venues; check before you go.",
      },
      {
        question: 'Which soft play in Hull is best for babies and toddlers?',
        answer:
          "Let's Play Hull has a baby soft play area and a lower price for under-12-months, Adventure Play Town lets pre-walkers in free, and Ping Pong Tots mixes soft play with role play. Just outside the city, Blue Kangaroo in Cottingham is for children up to about 8, with babies up to 8 months free.",
      },
      {
        question: 'Where is soft play in east and west Hull?',
        answer:
          "In east Hull (HU9): East Coast Crazy Kids, Let's Play Hull and the Freedom Centre on Preston Road. In west Hull (HU5): Big Fun and Adventure Play Town. North Hull and Bransholme have Ping Pong Tots, Little Monkeys at Active+ and Monkey Bizness, and the city centre has Little Astronauts, Rock Up and Crazy Club at Princes Quay.",
      },
      {
        question: 'Is there SEN-friendly or sensory soft play in Hull?',
        answer:
          "Let's Play Hull is listed with SEN sessions, and Simsory Sensory in Bransholme is a sensory play venue. Session times change, so ask the venue which sessions are quieter or SEN-only.",
      },
      {
        question: 'What is there for older children in Hull?',
        answer:
          "Rock Up Hull combines soft play with climbing walls, Inflata Nation is an inflatable park and Gravity Active Hull is a trampoline park; all three price by online booking. William's Den near North Cave is an adventure play barn rather than soft play.",
      },
    ],
  },

  nottingham: {
    // From our listings (Google Places addresses and types, checked 17 November 2026) — no
    // venue prices are held for Nottingham, so none are quoted.
    kind: 'listings',
    contentUpdated: '2026-11-17',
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
        heading: 'Role play, inflatables and play cafés',
        paragraphs: [
          "Not every Nottingham venue is a climbing frame. Tiny Town Adventures, Robyn's World and Little Foxes Play Town are built around role play, which suits imaginative younger children. Planet Bounce is an inflatable park and Pirates adds laser games to its soft play, which suit older children. The Square Play Cafe in Beeston and Devastation Station in the city centre are play cafés, smaller and calmer than the big frames.",
        ],
      },
      {
        heading: 'Trampoline parks near Nottingham',
        paragraphs: [
          "We don't list a trampoline park inside Nottingham. The nearest we list are [Freestyle Trampoline Park](/soft-play/nottingham/freestyle-trampoline-park-soft-play-and-inflatable-nottingham) in Kirkby-in-Ashfield, which also has soft play and inflatables, and [i FUN Trampoline & Soft Play](/soft-play/nottingham/i-fun-trampoline-soft-play-mansfield) in Mansfield Woodhouse.",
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
          "Not inside the city in our listings. The nearest we list are Freestyle Trampoline Park in Kirkby-in-Ashfield, which also has soft play and inflatables, and i FUN Trampoline & Soft Play in Mansfield Woodhouse. Planet Bounce in the city centre is an inflatable park.",
      },
      {
        question: 'Is there SEN-friendly soft play in Nottingham?',
        answer:
          "The Square Play Cafe in Beeston is listed with SEN-friendly sessions as well as toddler and baby areas. Smaller play cafés and role-play centres are often calmer than the big frames; ask any venue whether it runs a quieter session.",
      },
      {
        question: 'Where can I have a kids party in Nottingham?',
        answer:
          "Hocus Pocus in Beeston is a soft play and party venue, and Pirates Play, Party & Laser Centre adds laser games. Pop and Play by Holly in Keyworth and Playmania in Mansfield are also listed for parties. Packages and prices are set by each venue, so ask them directly.",
      },
    ],
  },

  birmingham: {
    // From our listings (Google Places addresses and types, checked 17 November 2026).
    kind: 'listings',
    contentUpdated: '2026-11-17',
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
        heading: 'Inflatable parks, trampolines and climbing',
        paragraphs: [
          "For older children, Inflata Nation in Stechford and Air Nation in Kings Heath are inflatable parks, and Rock Up adds climbing walls to its soft play. Birmingham's trampoline parks, [AirHop](/soft-play/birmingham/airhop-adventure-trampoline-park-birmingham-formerly-rush-birmingham) in Kings Norton and [Gravity Active](/soft-play/birmingham/gravity-active) at Star City, are listed under other family activities.",
        ],
      },
      {
        heading: 'Toddlers, SEN and play cafés',
        paragraphs: [
          "The Soft Play Café in Stirchley, Little latte Land in Quinton and The Little High Street in Harborne are smaller, café-style venues that suit toddlers. Fuzzy Ed's at St Bernards Grange is listed with a toddler area. Monster Mayhem and Rock Up are listed with SEN sessions; ask either venue for current times.",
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
          "Yes. AirHop in Kings Norton and Gravity Active at Star City are trampoline parks, and Inflata Nation in Stechford and Air Nation in Kings Heath are inflatable parks. Rock Up on Ladywood Middleway combines climbing walls with soft play.",
      },
      {
        question: 'Is there SEN-friendly soft play in Birmingham?',
        answer:
          "Monster Mayhem at Star City and Rock Up Birmingham are listed with SEN sessions. Session times change, so ask the venue which sessions are quieter or SEN-only.",
      },
      {
        question: 'Where can I have a kids party in Birmingham?',
        answer:
          "360 Play and Rock Up on Ladywood Middleway, Party and Play in Erdington, Little Tinkers in Weoley Castle and Grapevine in Great Barr are all listed for parties. Packages and prices are set by each venue, so ask them directly.",
      },
    ],
  },

  liverpool: {
    // From our listings (Google Places addresses, types and status, checked 17 November 2026).
    kind: 'listings',
    contentUpdated: '2026-11-17',
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'manchester', label: 'Manchester' },
      { slug: 'chester', label: 'Chester' },
    ],
    sections: [
      {
        heading: 'Soft play in Liverpool: where it is',
        paragraphs: [
          "In the city centre, [Slimeville](/soft-play/liverpool/slimeville-kids-playground-liverpool) is on Duke Street. North Liverpool has [Cirq d-Play](/soft-play/liverpool/cirq-d-play-kids-indoor-play-centre-liverpool) on Great Homer Street, [Sector 8](/soft-play/liverpool/sector-8-inflatable-theme-park), an inflatable park in Norris Green, and [Amaisleys](/soft-play/liverpool/amaisleys-liverpool) and [Happy Dayz](/soft-play/liverpool/happy-dayz-liverpool) in Clubmoor, with [Imagine That!](/soft-play/liverpool/imagine-that-liverpool) nearby on Faraday Road. Around Aintree and Bootle are [Crazy Town Aintree](/soft-play/liverpool/crazy-town-aintree-liverpool), [Play Away](/soft-play/liverpool/play-away-liverpool), [Time Out](/soft-play/liverpool/time-out-liverpool) and [Manu's Wonderland](/soft-play/liverpool/manu-s-wonderland-play-centre-liverpool), and [Speckled Frogs](/soft-play/liverpool/speckled-frogs-playcentre-liverpool) is in Crosby.",
          "South Liverpool has [Jungle Fun](/soft-play/liverpool/jungle-fun-children-s-activity-centre-liverpool) in Belle Vale, [Frankie + Lola's](/soft-play/liverpool/frankie-lola-s) in Hunts Cross, [Volair Adventure Cove](/soft-play/liverpool/volair-adventure-cove-soft-play-liverpool) in Halewood and Family Day Out at Otterspool. To the east are [Fun Time](/soft-play/liverpool/fun-time-soft-play-centre-liverpool) in Kirkby, [Kids Adventure Cabin](/soft-play/liverpool/kids-adventure-cabin-liverpool) in Huyton, and [Spaceworld](/soft-play/liverpool/spaceworld-soft-play-liverpool) and [Little Legend's Playhouse](/soft-play/liverpool/little-legend-s-playhouse-liverpool) in Prescot.",
        ],
      },
      {
        heading: 'Trampolines, inflatables and ninja courses',
        paragraphs: [
          "For older children, Liverpool has [Flip Out Liverpool](/soft-play/liverpool/flip-out) in the city centre and [Flip Out Aintree](/soft-play/liverpool/flip-out-aintree-liverpool), the [Ninja Warrior UK Adventure Park](/soft-play/liverpool/ninja-warrior-uk-adventure-park) at Speke, and Sector 8, an inflatable park in Norris Green; these are listed under other family activities. Jump Inc in Hunts Cross, Bounce House and Yellow Sub are shown by Google as permanently closed, so we no longer list them.",
        ],
      },
      {
        heading: 'The Wirral and nearby towns',
        paragraphs: [
          "Venues across the Mersey and in nearby towns are listed separately below the Liverpool list. On the Wirral: [Adventureland](/soft-play/liverpool/adventureland-liverpool) and [Bubbles' World of Play](/soft-play/liverpool/bubbles-world-of-play-liverpool) at New Brighton, [Monkey House](/soft-play/liverpool/monkey-house-liverpool) in Wallasey, [Little Edenville](/soft-play/liverpool/little-edenville-liverpool) and [Rascalz](/soft-play/liverpool/rascalz-play-centre-liverpool) in Birkenhead, [The Madhouse](/soft-play/liverpool/the-madhouse-liverpool) in Bebington and [Cub and Calf](/soft-play/liverpool/cub-and-calf-parent-hub-limited-liverpool) in West Kirby. North of the city: [The Fun Factor](/soft-play/liverpool/the-fun-factor-liverpool) and [KidzCove](/soft-play/liverpool/kidzcove-play-party-centre-liverpool) in Maghull, [Jungle Play](/soft-play/liverpool/jungle-play-formby-liverpool) in Formby, [JJ's Jungle](/soft-play/liverpool/jj-s-jungle-liverpool) in Ormskirk and [The Jungle](/soft-play/liverpool/the-jungle-skelmersdale-liverpool) in Skelmersdale. East: [Air Nation](/soft-play/liverpool/air-nation-liverpool) in St Helens and [Jellybeans](/soft-play/liverpool/jellybeans-play-centre-liverpool) and [The Hive](/soft-play/liverpool/the-hive-leisure-park-liverpool) in Widnes.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Where is soft play in north Liverpool?',
        answer:
          "Cirq d-Play on Great Homer Street, Sector 8 inflatable park in Norris Green, Amaisleys and Happy Dayz in Clubmoor and Imagine That! on Faraday Road. Around Aintree and Bootle are Crazy Town Aintree, Play Away, Time Out and Manu's Wonderland.",
      },
      {
        question: 'Where is soft play in south Liverpool?',
        answer:
          "Jungle Fun in Belle Vale, Frankie + Lola's in Hunts Cross, Volair Adventure Cove in Halewood and Family Day Out at Otterspool. The Ninja Warrior UK Adventure Park is at Speke.",
      },
      {
        question: 'Are there trampoline parks in Liverpool?',
        answer:
          "Yes: Flip Out Liverpool in the city centre and Flip Out Aintree. The Ninja Warrior UK Adventure Park at Speke and Sector 8 inflatable park in Norris Green also suit older children. Jump Inc in Hunts Cross is shown by Google as permanently closed.",
      },
      {
        question: 'Is there soft play on the Wirral?',
        answer:
          "Yes, listed under nearby towns on this page: Adventureland and Bubbles' World of Play at New Brighton, Monkey House in Wallasey, Little Edenville and Rascalz in Birkenhead, The Madhouse in Bebington and Cub and Calf in West Kirby.",
      },
      {
        question: 'Where can I have a kids party in Liverpool?',
        answer:
          "KidzCove Play & Party Centre in Maghull and Rascalz in Birkenhead are listed for parties, and most soft play centres take party bookings. Packages and prices are set by each venue, so ask them directly.",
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
    // From our listings (Google Places addresses, types and status, checked 17 November 2026).
    kind: 'listings',
    contentUpdated: '2026-11-17',
    keepGenericFaqs: [/^How many soft play/, /best rated/],
    nearbyHubs: [
      { slug: 'midsomer-norton', label: 'Midsomer Norton' },
      { slug: 'cardiff', label: 'Cardiff' },
    ],
    sections: [
      {
        heading: 'Soft play in Bristol: where it is',
        paragraphs: [
          "South Bristol has the most choice: [Noah's Ark](/soft-play/bristol/noah-s-ark-play-centre-bristol) and [Chaos Inflatable Park](/soft-play/bristol/chaos-inflatable-park-bristol) in Brislington, [Out There Indoors](/soft-play/bristol/out-there-indoors-bristol) at the Paintworks, [Pickle Street](/soft-play/bristol/pickle-street-bristol) on East Street in Bedminster, [Boing! Inns Court](/soft-play/bristol/boing-inns-court-bristol) in Knowle and [SPARC](/soft-play/bristol/sparc-st-peter-s-activity-resource-centre-bristol) in Bishopsworth. In the north are [Play Patch](/soft-play/bristol/play-patch-community-soft-play), a community soft play in Lockleaze, [Pop Up Play Village](/soft-play/bristol/pop-up-play-village-kid-s-role-play-in-north-of) in Stoke Gifford, [Boing! Lawrence Weston](/soft-play/bristol/boing-lawrence-weston-bristol), and, near Cribbs Causeway, [Wild Things](/soft-play/bristol/wild-things-play-project-bristol) at The Mall and [Jump Bristol](/soft-play/bristol/jump) in Patchway.",
          "East Bristol has [Wishing Well Wacky Warehouse](/soft-play/bristol/wishing-well-wacky-warehouse-bristol) at Aspects Leisure Park, [Tiny Town Play Cafe](/soft-play/bristol/tiny-town-play-cafe-bristol) in the Kings Chase centre in Kingswood, [Mill House Wacky Warehouse](/soft-play/bristol/mill-house-wacky-warehouse-bristol) at Emersons Green and [Be Weird Be Wild Be Wonderful](/soft-play/bristol/be-weird-be-wild-be-wonderful-play-hub-bristol) at Longwell Green.",
        ],
      },
      {
        heading: 'Role play, community sessions and trampolines',
        paragraphs: [
          "Pop Up Play Village and Pickle Street are role-play towns for younger children, and Tiny Town and Be Weird Be Wild Be Wonderful are play cafés. Play Patch in Lockleaze is a community soft play, listed with a toddler area and prices from £2.50. For older children, [Freedog](/soft-play/bristol/freedog-bristol-soft-play-and-trampolines-bristol) near Bedminster has trampolines as well as soft play, and Jump Bristol in Patchway and Chaos in Brislington are inflatable and bounce venues; Google shows Chaos as temporarily closed, so check before you go.",
        ],
      },
      {
        heading: 'Just outside Bristol',
        paragraphs: [
          "Venues further out are listed separately below the Bristol list: [The Play Shed](/soft-play/bristol/the-play-shed-soft-play-and-caf-bristol) in Yate and [Ocean Adventurers](/soft-play/bristol/ocean-adventurers-soft-play) in Cheddar, which is listed with a toddler area and parties. [Avon Valley Adventure Park](/soft-play/bristol/avon-valley-adventure-park-bristol) near Keynsham is an adventure park and farm, listed under other family activities.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Where is soft play in south Bristol?',
        answer:
          "Noah's Ark and Chaos Inflatable Park in Brislington, Out There Indoors at the Paintworks, Pickle Street in Bedminster, Boing! Inns Court in Knowle and SPARC in Bishopsworth. Freedog, with soft play and trampolines, is near Bedminster.",
      },
      {
        question: 'Where is soft play in north Bristol and Cribbs Causeway?',
        answer:
          "Wild Things at The Mall, Cribbs Causeway, and Jump Bristol in Patchway are the biggest. Play Patch in Lockleaze, Pop Up Play Village in Stoke Gifford and Boing! Lawrence Weston are smaller venues.",
      },
      {
        question: 'Is there cheap or community soft play in Bristol?',
        answer:
          "Play Patch in Lockleaze is a community soft play listed with prices from £2.50. Prices change, so check with the venue before you go.",
      },
      {
        question: 'Are there trampoline parks in Bristol?',
        answer:
          "Freedog near Bedminster has trampolines alongside soft play. Jump Bristol in Patchway and Chaos Inflatable Park in Brislington are inflatable and bounce venues; Google shows Chaos as temporarily closed.",
      },
      {
        question: 'Is there role-play soft play in Bristol?',
        answer:
          "Yes: Pop Up Play Village in Stoke Gifford and Pickle Street on East Street in Bedminster are role-play towns for younger children.",
      },
    ],
  },

  london: {
    // From our listings (Google Places addresses, types and status, checked 17 November 2026).
    // London is split into area pages (lib/londonAreaHubs.ts) where an area has 5+ venues.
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
          "London is too big to browse as one list, so the areas with enough venues have their own pages: [soft play in North London](/soft-play/london/area/north-london), [East London](/soft-play/london/area/east-london), [South East London](/soft-play/london/area/south-east-london), [South West London](/soft-play/london/area/south-west-london) and [North West London](/soft-play/london/area/north-west-london). West London venues ([Snakes & Ladders](/soft-play/london/snakes-ladders-london) in Brentford, [Two Plus Cafe](/soft-play/london/two-plus-cafe), [Bella Boos](/soft-play/london/bella-boos) in Hammersmith and [Sammy's Soft Play](/soft-play/london/sammy-s-soft-play)) are in the main list below.",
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
          "Clowntown in North Finchley, Ladybird and Ballooon in Barnet, Red Stairs in High Barnet, Funlord at Edmonton Green and Kids n'Joy in Crouch End are among the venues on our North London page, and Sobell Leisure Centre is in Islington. Topsy Turvy World in Hendon is on our North West London page.",
      },
      {
        question: 'Where is soft play in east London?',
        answer:
          "Kidspace in Romford, Owls Play Centre in Ilford, Kinder Island in Bow, Rainforest Soft Play in Hackney, Safari Soft Play in Chingford, Dreami Play Café in Bethnal Green and It Takes a Village in Walthamstow are among the venues on our East London page.",
      },
      {
        question: 'Where is soft play in south London?',
        answer:
          "South East London has Kubz Klub in Eltham, Globetrotters in Bexleyheath, Crazy Club in Sidcup, Macaroni Penguin in Kidbrooke, Littleville in Orpington and Discovery Planet in Surrey Quays. South West London has Bertie and Boo in Balham, Gambado Chelsea in Fulham, Millie & Maisie in Clapham and Kiddistop in Sutton.",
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
    // From our listings (Google Places names, types and postcodes; council areas and wards from
    // postcodes.io), checked 25 November 2026. No prices are held, so none are quoted.
    // Title kept: Leicester is a benchmark hub in the 12 Nov title comparison.
    kind: 'listings',
    contentUpdated: '2026-11-25',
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
          "In the city, [Rascal Ranch](/soft-play/leicester/rascal-ranch-leicester) on Trevanth Road and [Northfields Playbarn](/soft-play/leicester/northfields-playbarn-leicester) on Gipsy Lane are both in the north-east (Troon ward, LE4 and LE5), and [Fun Valley](/soft-play/leicester/fun-valley) is on Evington Valley Road (LE5). [Party House](/soft-play/leicester/party-house-leicester) (LE4) and [Soft Play Parties](/soft-play/leicester/soft-play-parties-leicester) (LE3) are party venues. In the city centre, [Boost Trampoline Park](/soft-play/leicester/boost-trampoline-park) is on St George Street and [Ninja Warrior UK Adventure](/soft-play/leicester/ninja-warrior-uk-adventure) is at St Georges Retail Park.",
          "Just outside the city boundary: Oadby has [Petite Street Play Village](/soft-play/leicester/petite-street-play-village-leicester) and [Parklands Play World](/soft-play/leicester/parklands-play-world-leicester), Wigston has [Two Steeples Wacky Warehouse](/soft-play/leicester/two-steeples-wacky-warehouse-leicester) and [Varney's Fun Factory](/soft-play/leicester/varney-s-fun-factory-kids-parties-leicestershire-leicester), and around Meridian (LE19) are [360 Play](/soft-play/leicester/360-play-leicester-family-entertainment-centre-and-party-venue-leicester) and [Bees Knees Wacky Warehouse](/soft-play/leicester/bees-knees-wacky-warehouse-leicester). [Enderby Leisure & Golf Centre](/soft-play/leicester/enderby-leisure-golf-centre-leicester) is in Enderby and [Tots Play](/soft-play/leicester/tots-play-baby-development-and-toddler-classes-blaby-whetstone-desford-leicester) in Whetstone.",
          "Further out in Leicestershire: [Mini Mischiefs](/soft-play/leicester/mini-mischiefs) in Market Harborough; [Smallville Roleplay](/soft-play/leicester/smallville-roleplay-leicester) and [Little Cobblers Play Barn](/soft-play/leicester/little-cobblers-play-barn-leicester) east of the city in the Billesdon and Tilton area (LE7); [The Hub](/soft-play/leicester/the-hub-cafe-soft-play-leicester) in Syston, [Beanies](/soft-play/leicester/beanies-soft-play-leicester) in Anstey and [Noah's Ark](/soft-play/leicester/noah-s-ark-soft-play-centre) in Shepshed; [Jungle Bugs](/soft-play/leicester/jungle-bugs-soft-play-leicester) in Melton Mowbray; and [Sunnyside Adventure](/soft-play/leicester/sunnyside-adventure-leicester) and [Little Dragon's Den](/soft-play/leicester/little-dragon-s-den-soft-play-parties-leicester) around Coalville (LE67). For Loughborough, see [soft play in Loughborough](/soft-play/loughborough).",
        ],
      },
      {
        heading: 'Babies and toddlers',
        paragraphs: [
          "Tots Play in Whetstone runs baby development and toddler classes and is listed with both a baby and a toddler area. Mini Mischiefs in Market Harborough is listed with a toddler area, a café and party bookings. Smallville Roleplay is a role-play centre, which suits younger children who prefer pretend play to a big frame. The Hub in Syston, Beanies in Anstey, Noah's Ark in Shepshed and Sunnyside Adventure are all listed with a café.",
        ],
      },
      {
        heading: 'Birthday parties',
        paragraphs: [
          "Venues listed for party bookings are Mini Mischiefs, 360 Play at Meridian Leisure Park, Varney's Fun Factory in Wigston, Little Dragon's Den near Coalville, and the party venues Party House and Soft Play Parties in the city. Packages and prices are set by each venue, so ask them for a current quote.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there soft play in Leicester city centre?',
        answer:
          "The city centre has Boost Trampoline Park on St George Street and Ninja Warrior UK Adventure at St Georges Retail Park. The nearest soft play frames are Rascal Ranch and Northfields Playbarn to the north-east and Fun Valley on Evington Valley Road.",
      },
      {
        question: 'Is there soft play in Oadby and Wigston?',
        answer:
          "Yes. Oadby has Petite Street Play Village and Parklands Play World, and Wigston has Two Steeples Wacky Warehouse and Varney's Fun Factory, which is listed for parties.",
      },
      {
        question: 'Where can I take a baby or toddler to soft play near Leicester?',
        answer:
          "Tots Play in Whetstone runs baby and toddler classes and is listed with baby and toddler areas, and Mini Mischiefs in Market Harborough is listed with a toddler area. Smallville Roleplay, a role-play centre, suits younger children too.",
      },
      {
        question: 'Where can I have a soft play party in Leicester?',
        answer:
          "Mini Mischiefs, 360 Play at Meridian Leisure Park, Varney's Fun Factory in Wigston and Little Dragon's Den near Coalville are listed for parties, as are the city party venues Party House and Soft Play Parties. Ask each venue for current packages and prices.",
      },
      {
        question: 'Is there soft play in Leicestershire outside the city?',
        answer:
          "Yes: Mini Mischiefs in Market Harborough, Jungle Bugs in Melton Mowbray, Noah's Ark in Shepshed, The Hub in Syston, Beanies in Anstey, Smallville Roleplay and Little Cobblers Play Barn east of the city, and Sunnyside Adventure and Little Dragon's Den around Coalville. Loughborough has its own page.",
      },
    ],
  },
  norwich: {
    // From our listings (Google Places names, types and postcodes; council areas and wards from
    // postcodes.io), checked 25 November 2026. No prices are held, so none are quoted.
    // Title kept: Norwich has a "near me" override from the 12 Nov title comparison.
    kind: 'listings',
    contentUpdated: '2026-11-25',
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
          "In Norwich itself, [Explorers Soft Play](/soft-play/norwich/explorers-soft-play) is at the YMCA on Aylsham Road (NR3) and [Ragged Rascals](/soft-play/norwich/ragged-rascals) at Harford Community Centre (NR4). [Gravity Active](/soft-play/norwich/gravity-active-norwich) is at Riverside (NR1) and [High Altitude Trampoline Park](/soft-play/norwich/high-altitude-trampoline-park) is on Whiffler Road (NR3). Just outside the city are [Hyper Centre Soft Play](/soft-play/norwich/hyper-centre-soft-play) at Horsford (NR10), [The Playbarn](/soft-play/norwich/the-playbarn) near Poringland (NR14), [Tots Town](/soft-play/norwich/tots-town-childrens-roleplay-centre), a role-play centre in Hethersett (NR9), and [Jump For Joy](/soft-play/norwich/jump-for-joy-norwich) to the north-east (NR13).",
          "This page also covers the rest of Norfolk and the Suffolk border. Wymondham has [Jolly Junction](/soft-play/norwich/jolly-junction-soft-play-centre) and [Little Stars Norfolk](/soft-play/norwich/little-stars-norfolk), Dereham has [Planet Zoom](/soft-play/norwich/planet-zoom), North Walsham has [Stompers](/soft-play/norwich/stompers), and near Fakenham, [Hootz House](/soft-play/norwich/hootz-house) is at [Pensthorpe](/soft-play/norwich/pensthorpe). On the coast, [Neon Adventure Park](/soft-play/norwich/neon-adventure-park-softplay) and [Jump Warehouse](/soft-play/norwich/jump-warehouse-great-yamouth-norwich) are in Great Yarmouth. Over the border in Suffolk, Lowestoft has [Dinky Town](/soft-play/norwich/dinky-town) at Oulton Broad and [Adventure Island Play Park](/soft-play/norwich/adventure-island-play-park) at Carlton Colville, and Bungay has [Bugs Play Cafe](/soft-play/norwich/bugs-play-cafe).",
        ],
      },
      {
        heading: 'Toddlers and role play',
        paragraphs: [
          "Tots Town in Hethersett is a children's role-play centre and is listed with a toddler area, which suits younger children who prefer pretend play to a big frame. Gravity Active at Riverside is also listed with a toddler area. Bugs Play Cafe in Bungay is a play café.",
        ],
      },
      {
        heading: 'Trampolines and older children',
        paragraphs: [
          "High Altitude Trampoline Park on Whiffler Road is listed for parties, and Gravity Active at Riverside is an activity centre. On the coast, Jump Warehouse is in Great Yarmouth. For a full day out, [Pettitts Animal Adventure Park](/soft-play/norwich/pettitts-animal-adventure-park-norwich) is east of the city (NR13) and [Namco Funscape](/soft-play/norwich/namco-funscape-norwich) is in Bowthorpe (NR5).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there soft play in Norwich city?',
        answer:
          "Yes. Explorers Soft Play is at the YMCA on Aylsham Road and Ragged Rascals at Harford Community Centre. Gravity Active at Riverside and High Altitude Trampoline Park on Whiffler Road are activity and trampoline venues in the city.",
      },
      {
        question: 'Is there soft play just outside Norwich?',
        answer:
          "Hyper Centre Soft Play is at Horsford, The Playbarn near Poringland, Tots Town in Hethersett and Jump For Joy north-east of the city. Wymondham has Jolly Junction and Little Stars Norfolk.",
      },
      {
        question: 'Is there role-play soft play near Norwich?',
        answer:
          "Tots Town in Hethersett is a children's role-play centre and is listed with a toddler area. It suits younger children who prefer pretend play to a big climbing frame.",
      },
      {
        question: 'Where is soft play near Great Yarmouth and Lowestoft?',
        answer:
          "Great Yarmouth has Neon Adventure Park and Jump Warehouse. In Lowestoft, Dinky Town is at Oulton Broad and Adventure Island Play Park at Carlton Colville. Bugs Play Cafe is in Bungay.",
      },
      {
        question: 'Where are the trampoline parks near Norwich?',
        answer:
          "High Altitude Trampoline Park is on Whiffler Road in Norwich and is listed for parties. On the coast, Jump Warehouse is in Great Yarmouth.",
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
 * Without keepGenericFaqs, the generic list fills the room the guide's FAQs leave. Capped at MAX_FAQS.
 */
export function composeGuideFaqs(guide: HubGuide, generic: Faq[]): Faq[] {
  const hasParty = guide.faqs.some((f) => /part(y|ies)/i.test(f.question))
  const kept = guide.keepGenericFaqs
    ? generic.filter((f) => guide.keepGenericFaqs!.some((re) => re.test(f.question)))
    : generic.filter((f) => !(hasParty && /birthday party/i.test(f.question))).slice(0, Math.max(0, MAX_FAQS - guide.faqs.length))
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
