// Phase 12-01: add Geo-Play (Prestatyn, Denbighshire) under the Rhyl hub.
//
// Every value below is from the venue's own website (geo-play.co.uk: home, play, prices, parties, café, FAQ and
// contact pages), read on 2026-11-10. Coordinates are the postcodes.io centroid for LL19 7HT. Nothing the venue
// does not publish is stored: no height limit, Wi-Fi, outdoor area, Google rating or Quiet & Calm timetable.
// Opening hours are kept as text because the venue publishes four timed sessions a day, not open/close times.
//
//   node scripts/migrations/phase12-01-add-geo-play-prestatyn.mjs             # dry run
//   node scripts/migrations/phase12-01-add-geo-play-prestatyn.mjs --execute   # insert (writes an undo file)
//   node scripts/migrations/phase12-01-add-geo-play-prestatyn.mjs --rollback=<file> [--execute]
//
// Then: npm run data:rebuild
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPool, EXECUTE } from './_lib.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const rb = process.argv.find((a) => a.startsWith('--rollback='))?.slice(11)
const VERIFIED = '2026-11-10'
const CITY_SLUG = 'rhyl'

const V = {
  name: 'Geo-Play',
  slug: 'geo-play',
  city: 'Prestatyn', county: 'Denbighshire', region: 'Wales',
  address: 'Unit 21, Prestatyn Business Park, Warren Drive, Prestatyn', postcode: 'LL19 7HT',
  lat: 53.340692, lng: -3.394248,
  phone: '07337 400141', email: 'geoplayltdwales@gmail.com',
  website: 'https://www.geo-play.co.uk/', booking_url: 'https://www.geo-play.co.uk/booking',
  socials: { facebook: 'https://www.facebook.com/people/GeoplayLtd/61593118153787/', instagram: 'https://www.instagram.com/geoplayltd/', tiktok: '', youtube: '' },
  description:
    'Geo-Play is an indoor soft play centre at Prestatyn Business Park in Prestatyn, Denbighshire. It is set up for babies and children up to 8, with a main play frame for 4 to 8 year olds (slides, climbing frames, tunnels, a climbing wall, ball pit and trampolines), a castle area for 3 to 7 year olds, a separate area for under-2s, and a sensory cave.\n\nThere is an on-site café, free parking, baby changing, high chairs and wheelchair access. Play runs in daily timed sessions, walk-ins are welcome if there is space, and booking is recommended when it is busy. Birthday parties and private hire are available.',
  meta_description:
    'Geo-Play is an indoor soft play centre in Prestatyn for babies and children up to 8, with a sensory cave, under-2s area, café, free parking and parties.',
  what_to_expect:
    'Best for: babies, toddlers and children up to 8. The main frame is designed for 4 to 8 year olds, the castle area for 3 to 7 year olds, and under-2s have their own soft play area. The sensory cave is suitable for all ages.',
  tips_before_visiting:
    '1. Adults can go in the play areas to help their children, but must take shoes off and wear socks.\n2. Walk-ins are welcome, but the venue asks you to check availability on its booking page first and recommends booking online at weekends and in school holidays.\n3. All children must be accompanied by an adult; adults go free.\n4. The café kitchen closes at 4:30pm; takeaway boxes are offered after that.\n5. You can bring your own baby food. Space for prams and buggies is limited.\n6. Parking is free on site and card payments are accepted.',
  session_info:
    'Play runs in four timed sessions every day: 9:30am–11:00am, 11:30am–1:00pm, 1:30pm–3:00pm and 3:30pm–5:00pm.\n\nOff-peak (Monday to Friday in term time): 0–5 months free, 6–11 months £2.00, 1–3 years £5.00, 4–8 years £6.50, adults free.\n\nPeak (weekends, bank holidays and school holidays): 0–5 months free, 6–11 months £2.50, 1–3 years £5.50, 4–8 years £7.00, adults free.\n\nQuiet & Calm Play sessions are £10 per child (adults free); the venue does not publish a timetable for these, so ask before you go.\n\nPrices as listed on the venue website on 10 November 2026.',
  party_info:
    'Party room: £250 for 10 children, then £16 per extra child, up to 18 children. Private hire: £550 on weekdays or £650 at weekends, 3:30pm to 5:30pm, for up to 40 adults and 40 children. All parties include party bags and invitations, a drink and freshly prepared hot or cold food for each child, a dedicated party host, a certificate for the birthday child, a decorated party room and balloons. You can bring your own birthday cake. Food is one option for the whole party: cold picnic boxes (ham, cheese or jam sandwich, yoghurt, crisps and juice) or hot food (chicken chunks, hot dog or pizza, each with chips and a juice). Enquiries: geoplayparties@gmail.com. Prices as listed on the venue website on 10 November 2026.',
  hours_text: 'Daily sessions: 9:30am–11:00am; 11:30am–1:00pm; 1:30pm–3:00pm; 3:30pm–5:00pm',
  pricing_hint: 'Off-peak: 6–11 months £2, 1–3 years £5, 4–8 years £6.50. Peak: £2.50, £5.50, £7. Under 6 months and adults free.',
  price_from: 2.0, price_to: 7.0,
  session_pricing: [
    { type: 'Off-peak (Monday to Friday, term time)', price_from: 2, price_to: 6.5, description: '0–5 months free, 6–11 months £2.00, 1–3 years £5.00, 4–8 years £6.50. Adults free.' },
    { type: 'Peak (weekends, bank holidays, school holidays)', price_from: 2.5, price_to: 7, description: '0–5 months free, 6–11 months £2.50, 1–3 years £5.50, 4–8 years £7.00. Adults free.' },
    { type: 'Quiet & Calm Play', price_from: 10, price_to: null, description: '£10 per child, adults free. Session days and times are not published.' },
    { type: 'Party room', price_from: 250, price_to: null, description: '£250 for 10 children, £16 per extra child, maximum 18 children.' },
    { type: 'Private hire', price_from: 550, price_to: 650, description: '£550 weekdays, £650 weekends. 3:30pm to 5:30pm, up to 40 adults and 40 children.' },
  ],
  age_range_min: 0, age_range_max: 8,
  flags: { cafe: true, food_served: true, parties: true, party_rooms: true, toddler_area: true, baby_area: true, sensory_area: true, baby_change: true, parking: true, free_parking: true, wheelchair_access: true, disabled_access: true },
  sources: ['https://www.geo-play.co.uk/', 'https://www.geo-play.co.uk/play', 'https://www.geo-play.co.uk/prices', 'https://www.geo-play.co.uk/parties', 'https://www.geo-play.co.uk/cafe', 'https://www.geo-play.co.uk/faq', 'https://www.geo-play.co.uk/contact'],
}

const pool = await getPool()
try {
  if (rb) {
    const ids = JSON.parse(fs.readFileSync(path.resolve(ROOT, rb), 'utf8')).insertedIds
    console.log(`${EXECUTE ? 'ROLLBACK' : 'DRY RUN rollback'}: delete venue id(s) ${ids.join(', ')}`)
    if (EXECUTE) await pool.query('DELETE FROM venues WHERE id = ANY($1::int[]) AND city_slug=$2 AND slug=$3', [ids, CITY_SLUG, V.slug])
    process.exit(0)
  }
  const dupe = await pool.query(
    `SELECT id, name, city_slug, slug FROM venues
      WHERE (city_slug=$1 AND slug=$2) OR replace(upper(postcode),' ','')=$3 OR lower(email)=$4 OR lower(contact_email)=$4 OR website ILIKE '%geo-play.co.uk%'`,
    [CITY_SLUG, V.slug, V.postcode.replace(' ', ''), V.email]
  )
  if (dupe.rows.length) { console.log('SKIP: already present', JSON.stringify(dupe.rows)); process.exit(0) }

  const f = V.flags
  console.log(`${EXECUTE ? 'insert' : 'would insert'} /soft-play/${CITY_SLUG}/${V.slug}  "${V.name}"  [${V.address}, ${V.postcode}]`)
  if (!EXECUTE) { console.log('DRY RUN: nothing written. Re-run with --execute.'); process.exit(0) }

  const { rows } = await pool.query(
    `INSERT INTO venues (
       name, slug, city_slug, city, county, region, country, address, postcode, lat, lng,
       phone, email, contact_email, website, booking_url, socials,
       description, meta_description, what_to_expect, tips_before_visiting, session_info, party_info,
       opening_hours_text, pricing_hint, price_from, price_to, session_pricing,
       category, venue_type, indoor_or_outdoor, age_range_min, age_range_max, accepts_walk_ins, prebooking_required,
       cafe, food_served, parties, party_rooms, has_party_rooms, toddler_area, baby_area, has_under_1s, under_1s, sensory_area,
       baby_change, changing_facilities, parking, free_parking, wheelchair_access, disabled_access,
       facilities, tags, source_urls, dedupe_key, completeness_score, last_verified_at,
       needs_review, is_active, plan, plan_status, enrichment_notes, updated_by)
     VALUES ($1,$2,$3,$4,$5,$6,'United Kingdom',$7,$8,$9,$10,
             $11,$12,$12,$13,$14,$15::jsonb,
             $16,$17,$18,$19,$20,$21,
             $22,$23,$24,$25,$26::jsonb,
             'Indoor Soft Play','indoor','indoor',$27,$28,true,false,
             $29,$30,$31,$32,$32,$33,$34,$34,$34,$35,
             $36,$36,$37,$38,$39,$40,
             $41::jsonb,$42::text[],$43::jsonb,$44,$45,$46,
             false,true,'free','inactive',$47,'phase12-01')
     RETURNING id`,
    [
      V.name, V.slug, CITY_SLUG, V.city, V.county, V.region, V.address, V.postcode, V.lat, V.lng,
      V.phone, V.email, V.website, V.booking_url, JSON.stringify(V.socials),
      V.description, V.meta_description, V.what_to_expect, V.tips_before_visiting, V.session_info, V.party_info,
      V.hours_text, V.pricing_hint, V.price_from, V.price_to, JSON.stringify(V.session_pricing),
      V.age_range_min, V.age_range_max,
      f.cafe, f.food_served, f.parties, f.party_rooms, f.toddler_area, f.baby_area, f.sensory_area,
      f.baby_change, f.parking, f.free_parking, f.wheelchair_access, f.disabled_access,
      JSON.stringify(f), ['soft-play', 'indoor-play', 'kids-activities', 'rhyl', 'prestatyn'], JSON.stringify(V.sources),
      `${V.name}|${V.address}|${V.city}`.toLowerCase(), 90, VERIFIED,
      `Added ${VERIFIED} from the venue's own website; see source_urls. No Google place id, rating or photos yet.`,
    ]
  )
  const file = path.join(ROOT, `scripts/output/backups/phase12-01-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify({ insertedIds: [rows[0].id] }, null, 1))
  console.log(`APPLIED: inserted id=${rows[0].id}. Undo: --rollback=${path.relative(ROOT, file)} --execute`)
} finally { await pool.end() }
