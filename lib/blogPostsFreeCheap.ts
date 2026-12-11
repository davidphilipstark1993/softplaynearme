/**
 * UK guide to free and cheap soft play: low-cost sessions, free baby entry, council- and community-run centres,
 * and free Holiday Activities and Food (HAF) club places in England this Christmas. Hand-written; every price,
 * rule and date was checked on the centre's, council's or GOV.UK's own page on 11 December 2026 (sources listed in
 * /workspace/softplay/blog/pending/free-and-cheap-soft-play-uk/sources.md). One centre per UK nation/English region,
 * only venues already listed on the site.
 */
import type { BlogPost } from './blogPosts'

const link = (href: string, label: string) => `<a href="${href}" class="text-purple-700 hover:underline">${label}</a>`
const v = (path: string, label: string) => link(`/soft-play/${path}`, label)
const ext = (href: string, label: string) =>
  `<a href="${href}" class="text-purple-700 hover:underline" target="_blank" rel="noopener nofollow">${label}</a>`

export const freeCheapPosts: BlogPost[] = [
  {
    slug: 'free-and-cheap-soft-play-uk',
    title: 'Free and Cheap Soft Play in the UK (Winter 2026)',
    metaTitle: 'Free and Cheap Soft Play UK | Soft Play Near Me',
    metaDescription:
      'Where to find cheap soft play, which centres let babies in free, and free Christmas holiday clubs (HAF) in England. 12 UK centres checked December 2026.',
    city: 'UK',
    excerpt:
      'The cheapest soft play is usually on term-time weekday mornings, at council or community-run centres, and for babies, who are often free or a pound or two. In England, children on benefits-related free school meals may also get free holiday club places with a meal this Christmas, though these clubs are not usually soft play. We checked one low-cost centre in each UK nation and English region on 11 December 2026.',
    publishedAt: '2026-12-11T00:00:00.000Z',
    updatedAt: '2026-12-11T00:00:00.000Z',
    datePublished: '2026-12-11T00:00:00.000Z',
    dateModified: '2026-12-11T00:00:00.000Z',
    verifiedOn: '11 December 2026',
    contentHtml: `<h2>Where can I find cheap soft play near me?</h2>
<p>Start with three places: council leisure centres, community-run soft play (often in a church or community centre), and term-time weekday sessions at ordinary centres. Weekday offers are often much cheaper than weekends, but many don’t apply in school holidays, so check before you go over Christmas.</p>
<p>Our ${link('/soft-play-prices', 'soft play prices page')} lists every centre whose prices we have checked on its own website, cheapest first. On 11 December 2026 it covered 114 centres: the highest child price each one publishes ranged from £2.40 to £17.95, with a middle value of £8.00, and 92 of the 114 never charge more than £10 for a child. Our ${link('/tools/soft-play-cost-calculator', 'family cost calculator')} adds up a visit for your whole family.</p>

<h2>Cheap soft play across the UK: 12 centres checked</h2>
<p>One centre per UK nation and English region, with prices taken from each centre’s or council’s own website on 11 December 2026 (regions in alphabetical order). Prices can change, so check before you set off.</p>
<ul>
  <li><strong>East Midlands:</strong> ${v('nottingham/devastation-station-play-cafe', 'Devastation Station Play Cafe')}, Nottingham: open Thursdays, Fridays and Saturdays, 10am to 4pm. Play is £7 for 12 months and over, £4 for 6 to 12 months and free for 0 to 6 months, but if you buy lunch there, play is free (it says this means food, not just coffee and cake). It is in a community venue that is sometimes booked, so check first. ${ext('https://www.fishergatepoint.com/devastation-station', 'Source')}</li>
  <li><strong>East of England:</strong> ${v('colchester/play-den-clip-n-climb-colchester', 'Play Den at Clip ’n Climb')}, Colchester: under 6 months free, under 18 months £2.50, 10 and under £8.50. You can stay as long as you like, though at busy times sessions may be limited to two and a half hours. ${ext('https://colchester.clipnclimb.co.uk/play-den/', 'Source')}</li>
  <li><strong>London:</strong> ${v('london/cookie-s-island-beckton', 'Cookie’s Island')}, Beckton: non-peak (Monday to Friday, term time only), under 6 months free, 6 months to 2 years £6.50, 3 to 11 years £8.95, for a 90-minute session. Walk-ins pay £1 more per person than online. ${ext('https://cookiesisland.com/beckton/booking/soft-play/', 'Source')}</li>
  <li><strong>North East:</strong> ${v('stockton-on-tees/fun-shack-stockton', 'Fun Shack Stockton')}, Stockton-on-Tees: babies under 12 months are free with an older sibling (£4 without). Toddler Time for children aged 1 to 4 is £7.50 on term-time weekdays. ${ext('https://www.funshack.co.uk/prices/', 'Source')}</li>
  <li><strong>North West:</strong> ${v('barrow-in-furness/little-subs', 'Little Subs')}, Barrow-in-Furness: a 2-hour play session on weekdays costs £3 for under 2s and £5 for over 2s before 3pm (£4 and £6 after 3pm). ${ext('https://littlesubs.co.uk/events/play-only/', 'Source')}</li>
  <li><strong>Northern Ireland:</strong> ${v('dundonald/funky-monkeys', 'Funky Monkeys Dundonald')}, East Point Entertainment Village, Belfast: under 1s are £1.50, or free with an older sibling. Toddler Mornings for under 4s are £6.95 (Monday to Friday, 9.30am to 11.30am, term time). ${ext('https://funkymonkeys.co/centre-locator/dundonald/', 'Source')}</li>
  <li><strong>Scotland:</strong> ${v('dumfries/ryans-den-soft-play-stranraer', 'Ryan’s Den')}, Ryan Centre, Stranraer: Dumfries and Galloway Council’s soft play for children aged 7 and under, at £2.40 for an hour. ${ext('https://www.dumfriesandgalloway.gov.uk/leisure-centres-sports-facilities/leisure-centres-sports-facilities-directory/ryan-centre', 'Source')}</li>
  <li><strong>South East:</strong> ${v('hastings/clambers-playcentre', 'Clambers')}, Hastings: children up to 6 months free, up to 17 months £5.50, and 18 months to 12 years £8.50 (members pay less). It is closed on Christmas Day, Boxing Day and New Year’s Day. ${ext('https://www.clambers.co.uk/admission.asp', 'Source')}</li>
  <li><strong>South West:</strong> ${v('bristol/play-patch-community-soft-play', 'Play Patch Community Soft Play')}, Lockleaze, Bristol: a community soft play for under-5s. Weekday café sessions cost £4 for ages 1 to 5, £2 for 6 to 12 months, free for 0 to 5 months and £3 for adults, plus a 50p booking fee. ${ext('https://www.lockleazent.co.uk/project/play-patch/', 'Source')}</li>
  <li><strong>Wales:</strong> ${v('swansea/dragons-den-soft-play', 'Dragons Den Soft Play')}, Aberdare: its weekday offer is £2.50 for ages 1 to 11, with under 1s free (not at weekends or in school holidays). At weekends and in school holidays it is £5.40 for 1 to 4 years and £6.40 for 5 to 11. ${ext('https://www.dragonsdensoftplay.com/times_prices.html', 'Source')}</li>
  <li><strong>West Midlands:</strong> ${v('cannock/kidz-2-play', 'Kidz2Play')}, Cannock: a 2-hour session is 50p from birth to 4 months, £3.50 from 5 months to 1 year and £6.90 for 1 and over, with adults £1.50. No booking is needed. ${ext('https://www.kidz2play.co.uk/', 'Source')}</li>
  <li><strong>Yorkshire:</strong> ${v('sheffield/sams-space-soft-play-firth-park-methodist-church', 'Sam’s Space')}, Firth Park Methodist Church, Sheffield: £6 for 12 months to 8 years, under 12 months free with a paying sibling, and £2.50 for a parent with a baby under 12 months. Two adults per child go free. It relies on volunteers to keep prices low. ${ext('https://www.sams-space.co.uk/', 'Source')}</li>
</ul>

<h2>Is any soft play free?</h2>
<p>Rarely for older children, but babies often are. Most of the centres above let young babies in free: some up to 5 or 6 months, some up to 12 months when they come with a paying older brother or sister. Devastation Station in Nottingham makes play free if you have lunch there. For more baby-friendly places, see our ${link('/baby-soft-play', 'baby soft play pages')}.</p>

<h2>Are there free holiday activities for kids this Christmas?</h2>
<p>In England, yes, for eligible children. The government’s Holiday Activities and Food (HAF) programme pays for free holiday club places, and Christmas is one of its main holidays. Clubs must give at least one meal a day that meets the school food standards, and the government expects an average of at least 60 minutes a day of moderate-to-vigorous physical activity. Activities depend on your council and are often sport, dance or arts. HAF clubs are holiday clubs, not soft play. ${ext('https://www.gov.uk/government/publications/holiday-activities-and-food-programme/holiday-activities-and-food-programme-2026-to-2027', 'GOV.UK HAF guidance')}</p>
<p>You book through your council, and dates and closing dates vary. Three examples:</p>
<ul>
  <li><strong>Buckinghamshire:</strong> places were still available at activities across the county, and the closing date for bookings is Friday 18 December 2026. ${ext('https://familyinfo.buckinghamshire.gov.uk/news/holiday-activities-and-food-haf-christmas-activities-with-places-available/', 'Source')}</li>
  <li><strong>Cambridgeshire:</strong> runs from 21 to 31 December 2026, and each eligible child can book up to 16 hours, with a healthy meal and snacks. ${ext('https://www.cambridgeshire.gov.uk/council/communities/support-with-the-cost-of-living/holiday-activities-and-food-programme', 'Source')}</li>
  <li><strong>Herefordshire:</strong> up to four fully funded activities on 21, 22, 30 and 31 December, including a Halo membership pass and panto tickets at the Courtyard. ${ext('https://www.herefordshire.gov.uk/news/2026/december/fun-activities-for-eligible-children-this-christmas/', 'Source')}</li>
</ul>

<h2>Who can get free HAF places?</h2>
<p>From the October 2026 half-term, GOV.UK says HAF eligibility is targeted free school meals: pupils in households on Universal Credit with annual household earnings of £7,400 or less. Councils can also use some funding (the government expects up to 15%) for other children they think could benefit. Some clubs also sell paid places alongside HAF places, so it is worth asking the provider. Your council can confirm whether your child is eligible.</p>

<h2>What about Scotland, Wales and Northern Ireland?</h2>
<p>HAF applies to England only, so check your council’s website for holiday schemes near you. In Edinburgh, the council’s family holiday activities page lists Edinburgh Leisure’s three soft play venues (Clambers, Tumbles and Scrambles) for ages 0 to 11, with sessions from £3.95 per child. ${ext('https://www.edinburgh.gov.uk/family-activities/whats-families-holidays', 'Source')} In Northern Ireland, Libraries NI is running free festive events in libraries, including Christmas Storytimes, crafts and treasure hunts; these aren’t soft play, but they are free. ${ext('https://www.librariesni.org.uk/news/libraries-ni-invites-communities-to-celebrate-the-joy-of-christmas/', 'Source')} In Wales, check your council’s website.</p>

<h2>How else can I pay less for soft play?</h2>
<ul>
  <li><strong>Go on term-time weekdays.</strong> See our guide to ${link('/blog/soft-play-off-peak-quiet-times-uk', 'off-peak soft play times')}.</li>
  <li><strong>Book online if it is cheaper.</strong> Cookie’s Island charges walk-ins £1 more per person.</li>
  <li><strong>Look for toddler sessions.</strong> Toddler mornings are often cheaper than standard entry, as at Funky Monkeys and Fun Shack.</li>
  <li><strong>Check sibling and adult prices.</strong> Babies with a paying sibling are often free, and some centres charge adults, so add everyone up.</li>
  <li><strong>Consider a membership if you go often.</strong> Clambers members pay less for entry.</li>
</ul>
<p>Planning a visit over the holidays? Check our ${link('/blog/soft-play-christmas-opening-times-uk', 'Christmas opening times guide')}. If your child has additional needs, see our ${link('/sen-soft-play', 'SEN soft play pages')}, or find centres on your ${link('/soft-play', 'town or city page')}.</p>`,
    faq: [
      {
        q: 'Is there free soft play near me?',
        a: 'Free entry is mostly for babies. Many centres let young babies in free, for example under 6 months at Clambers in Hastings and Play Den in Colchester, or under 1s with an older sibling at Funky Monkeys Dundonald. Devastation Station in Nottingham makes play free if you buy lunch. Check each centre’s own price list.',
      },
      {
        q: 'What is the cheapest soft play?',
        a: 'Look at council and community-run centres and term-time weekday sessions. Of the centres we checked on 11 December 2026, Ryan’s Den in Stranraer (council-run) charges £2.40 for an hour for under-8s, and Dragons Den in Aberdare charges £2.50 for ages 1 to 11 on weekdays outside school holidays.',
      },
      {
        q: 'Are babies free at soft play?',
        a: 'Often, up to a certain age. At the centres we checked, Kidz2Play in Cannock charges 50p up to 4 months, Play Patch in Bristol is free up to 5 months, and Fun Shack Stockton and Sam’s Space in Sheffield let under-12-month-olds in free with an older or paying sibling.',
      },
      {
        q: 'Who can get free holiday activities this Christmas?',
        a: 'In England, children on targeted free school meals (households on Universal Credit with annual household earnings of £7,400 or less, from the October 2026 half-term) can get free Holiday Activities and Food (HAF) club places with a meal, booked through their council. Councils can offer some places to other children. HAF applies to England only, and HAF clubs are holiday clubs rather than soft play.',
      },
    ],
  },
]
