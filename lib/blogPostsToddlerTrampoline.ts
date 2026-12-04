/**
 * UK guide to toddler (under-5) trampoline sessions and SEN / quieter sessions at trampoline parks.
 * Hand-written; every session, price, age and rule was checked on the park's own website on 3 December 2026 (sources
 * listed in /workspace/softplay/blog/pending/toddler-trampoline-sessions-uk/sources.md). One park per UK nation/English
 * region where we list one, only venues already listed on the site whose postcode belongs to their hub. We list no
 * trampoline park in London or Northern Ireland yet, so those two are named as gaps rather than filled with a guess.
 */
import type { BlogPost } from './blogPosts'

const link = (href: string, label: string) => `<a href="${href}" class="text-purple-700 hover:underline">${label}</a>`
const v = (path: string, label: string) => link(`/soft-play/${path}`, label)
const ext = (href: string, label: string) =>
  `<a href="${href}" class="text-purple-700 hover:underline" target="_blank" rel="noopener nofollow">${label}</a>`

export const toddlerTrampolinePosts: BlogPost[] = [
  {
    slug: 'toddler-trampoline-sessions-uk',
    title: 'Toddler Trampoline Sessions UK (2026): Times, Prices and SEN',
    metaTitle: 'Toddler Trampoline Sessions UK (2026) | Soft Play Near Me',
    metaDescription:
      'Toddler trampoline sessions at 10 UK parks: under-5 ages, prices, times, whether parents jump, grip sock rules and quieter SEN sessions (Dec 2026).',
    city: 'UK',
    excerpt:
      'Main jump sessions at most of the trampoline parks we checked start at age 4 or 5, but many run toddler sessions for under-5s, and calmer SEN sessions too. We checked one park in each UK nation and English region where we list one, on 3 December 2026. Here are the ages, prices, times, sock rules and quieter sessions, in each park’s own words.',
    publishedAt: '2026-12-03T00:00:00.000Z',
    updatedAt: '2026-12-03T00:00:00.000Z',
    datePublished: '2026-12-03T00:00:00.000Z',
    dateModified: '2026-12-03T00:00:00.000Z',
    verifiedOn: '3 December 2026',
    contentHtml: `<h2>What age can toddlers go on trampolines at a trampoline park?</h2>
<p>Usually from walking age, in a toddler session. Main jump sessions at most of the parks we checked start at 4 or 5: Oxygen’s Open Play is for ages 4+, AirHop’s minimum jumping age is 4, Jump Xtreme allows no under-4s on its main sessions, and BUZZ’s main arena starts at 5 with a paying adult. Flip Out is the exception: “if you can walk, you can flip”, with an adult in the arena for under-5s.</p>
<p>Toddler sessions keep older children off the court and usually start from walking age or age 1. The upper limit varies: 4 at Super Tramp, 5 at Oxygen, High Altitude, Freedog and Jump Xtreme, and 6 at AirHop and BUZZ. Freedog also sets a height limit of 110cm.</p>

<h2>Toddler trampoline sessions near you: 10 examples</h2>
<p>One park per UK nation and English region, checked on each park’s own website on 3 December 2026 (regions in alphabetical order). We don’t list a trampoline park in London or Northern Ireland yet, so neither appears here.</p>
<ul>
  <li><strong>East Midlands:</strong> ${v('lincoln/jump-inc-by-airhop-adventure-trampoline-park', 'AirHop Lincoln')} (listed as Jump Inc by AirHop): Toddler Takeover is “a session specifically for ages 6 and under”, at £8.45, with sensory toys, ride-ons and bubble time. ${ext('https://jump-inc.uk/adventure-trampoline-park-lincoln/', 'Source')}</li>
  <li><strong>East of England:</strong> ${v('norwich/high-altitude-trampoline-park', 'High Altitude')}, Norwich: Parent and Toddler sessions for ages 1 to 5 cost £6.25 per child and £3.25 per adult. Jump n Lunch (£9.95 each) adds three hours of play and lunch on term-time Thursdays and Fridays. ${ext('https://highaltitudepk.co.uk/sessions/', 'Source')}</li>
  <li><strong>North East:</strong> ${v('sunderland/super-tramp-sunderland-trampoline-park-sunderland', 'Super Tramp')}, Sunderland: Tots Club is for walking age to 4. Off-peak, a two-hour morning session is £8.50 when booked in advance, and supervising adults go free. At peak times (holidays and weekends) the session is one hour. ${ext('https://www.supertrampparks.co.uk/totsclub', 'Source')}</li>
  <li><strong>North West:</strong> ${v('manchester/flip-out-manchester-trampoline-adventure-park-manchester', 'Flip Out Manchester')}: Toddler Time is for under-5s only, from £8 for one adult and one toddler, with unlimited bouncing from 12pm to 4pm on term-time Mondays, Tuesdays, Wednesdays and Fridays. ${ext('https://www.flipout.co.uk/locations/manchester', 'Source')}</li>
  <li><strong>Scotland:</strong> ${v('aberdeen/airhop-adventure-trampoline-park', 'AirHop Aberdeen')}: Toddler Takeover is for ages 1 to 6, from £10.95 (£11.45 at peak times). ${ext('https://www.airhop.co.uk/adventure-trampoline-park-aberdeen/', 'Source')}</li>
  <li><strong>South East:</strong> ${v('chichester/flip-out-chichester', 'Flip Out Chichester')}: there is no separate toddler session on its price list, but under-5s pay £9.50 for its 2.5-hour Daytime Bounce on term-time weekdays (10am or 12:30pm). ${ext('https://www.flipout.co.uk/locations/chichester/prices', 'Source')}</li>
  <li><strong>South West:</strong> ${v('bristol/freedog-bristol-soft-play-and-trampolines-bristol', 'Freedog Bristol')}: Toddler Bounce is £8.50 for children aged 5 and under and no taller than 110cm, at weekends from 10:15 to 11:30am, with extra sessions in the school holidays. ${ext('https://freedogbristol.com/session/toddler-bounce/', 'Source')}</li>
  <li><strong>Wales:</strong> ${v('swansea/buzz-trampoline-park-swansea', 'BUZZ')}, Swansea: Tots Takeover is £10, including an adult, for ages 6 and under, from 9am to 11am on term-time Saturdays and Monday to Saturday in half terms. ${ext('https://www.buzztrampolineparks.co.uk/swansea/tots-takeover-2/', 'Source')}</li>
  <li><strong>West Midlands:</strong> ${v('tamworth/jump-xtreme-trampoline-park-that-fun-place-tamworth', 'Jump Xtreme')}, Tamworth: Tots Sessions are for children who are walking well, up to age 5. Its FAQ lists them on Monday, Thursday and Friday mornings in term time, from 10am to 11am. A separate Tots page says they run every weekday in term time, but the same FAQ says the park is closed on Tuesdays and Wednesdays in term time, so check the booking page before you go. ${ext('https://www.jumpxtreme.com/faq-session-info', 'Source')}</li>
  <li><strong>Yorkshire and the Humber:</strong> ${v('york/oxygen', 'Oxygen York')}: Toddler Play is for ages 0 to 5, from 9:30am to 12:30pm on term-time weekdays, at £12.45 for a parent and toddler and £6.45 for each extra adult or toddler. At weekends and in the school holidays it runs from 9am to 10am at £12.95. ${ext('https://oxygenactiveplay.co.uk/activity-parks/york/', 'Source')}</li>
</ul>

<h2>How much is a toddler trampoline session?</h2>
<p>Most cost roughly £8 to £13. Examples include Flip Out Manchester, from £8 for one adult and one toddler, Super Tramp in Sunderland at £8.50 including a supervising adult, AirHop Lincoln at £8.45, High Altitude in Norwich at £6.25 per child plus £3.25 per adult, and Oxygen York at £12.45 to £12.95 for a parent and toddler. Oxygen, Super Tramp, Flip Out Manchester and BUZZ include an adult in the toddler price. Grip socks are often extra, and Oxygen adds a £1.50 booking fee, with slightly higher walk-in prices.</p>

<h2>Do parents have to go on with them?</h2>
<p>Assume you will be on or right beside the trampolines. Every park we checked expects an adult to supervise toddlers, and several limit numbers. Super Tramp asks for at least one adult taking part and supervising no more than two toddlers. Freedog allows one adult to up to two children, and Jump Xtreme asks for one adult for every three children jumping.</p>
<p>Whether you pay varies. Oxygen’s Toddler Play includes one grown-up per ticket, but at other times an under-4 needs a jumping grown-up with their own ticket. AirHop does not charge supervising adults who are not taking part. Flip Out says adults must be in the arena with under-5s but don’t have to bounce, and at High Altitude every accompanying adult needs a ticket.</p>

<h2>Do you need grip socks at a trampoline park?</h2>
<p>Yes, at every park we checked, and many only accept their own brand. Oxygen, AirHop, Flip Out and Freedog all require their own branded grip socks, and Freedog sells them for £3.50. Super Tramp’s cost £3 a pair, and High Altitude adds them to your first admission. BUZZ and Jump Xtreme accept other grip socks if the grips run the full length of the sock, and BUZZ sells them for £2.50. AirHop, Super Tramp, High Altitude and BUZZ say the socks are yours to keep, so take them next time. Ordinary socks are fine for most soft play, as our ${link('/blog/soft-play-socks-what-to-pack-uk', 'soft play socks guide')} explains.</p>

<h2>Are there SEN or quiet trampoline sessions?</h2>
<p>Yes, at most of the parks above:</p>
<ul>
  <li><strong>Oxygen York:</strong> SEN Peaceful Play for ages 4+ runs on Wednesdays and Sundays from 5pm to 7pm. Music and lights are turned down and there are fewer people. It costs £8.95, which includes entry for a carer aged over 18.</li>
  <li><strong>High Altitude, Norwich:</strong> calmer sessions with lower music, with no age limit, every Tuesday, Friday and Saturday. It costs £9.25 per person, and one carer goes free.</li>
  <li><strong>Super Tramp, Sunderland:</strong> SEND and Support sessions for all ages, with fewer jumpers and suitable sound and lighting. It costs £10.99 for an hour, including one supervising adult.</li>
  <li><strong>AirHop Aberdeen:</strong> SEN sessions with no music, less noise and fewer people, for £12.45. AirHop Lincoln’s are from £9.45.</li>
  <li><strong>Flip Out:</strong> Manchester’s ASD &amp; Disability Session is from £9 for an hour, with the music down and flashing lights off, and includes a free carer ticket. Chichester runs a similar SEND session on Sundays from 6pm to 7pm, for £9.50.</li>
  <li><strong>BUZZ, Swansea:</strong> Carer &amp; Client sessions cost £10 each for the client and carer, and are booked in advance by email.</li>
</ul>
<p>Freedog Bristol offers SEND participants 15% off Open Bounce or free carer entry. Jump Xtreme runs SEN sessions regularly and asks you to contact the park for dates. For soft play options, see our ${link('/blog/sen-friendly-soft-play-uk', 'SEN-friendly soft play guide')}.</p>

<h2>Tips before you book</h2>
<ul>
  <li><strong>Book online.</strong> Oxygen and Super Tramp both charge less online than at the door.</li>
  <li><strong>Arrive on time.</strong> Flip Out asks you to arrive 30 minutes early, while Freedog asks you not to arrive early or late, because check-in is part of the session.</li>
  <li><strong>Check with older siblings in mind.</strong> Oxygen does not let older siblings join Toddler Play, and BUZZ does not allow bouncers aged 7 to 17 during Tots Takeover.</li>
  <li><strong>Check holiday timetables.</strong> From mid-December, Christmas and school-holiday timetables can replace term-time sessions, so check your park’s booking page before you go.</li>
</ul>
<p>Prefer something gentler? See our ${link('/blog/baby-and-toddler-soft-play-uk', 'baby and toddler soft play guide')} and ${link('/blog/soft-play-age-limits-uk', 'soft play age limits')}.</p>

<h2>Find a trampoline park or soft play near you</h2>
<p>Browse the centres in ${v('lincoln', 'Lincoln')}, ${v('norwich', 'Norwich')}, ${v('sunderland', 'Sunderland')}, ${v('manchester', 'Manchester')}, ${v('aberdeen', 'Aberdeen')}, ${v('chichester', 'Chichester')}, ${v('bristol', 'Bristol')}, ${v('swansea', 'Swansea')}, ${v('tamworth', 'Tamworth')} and ${v('york', 'York')}, or open your ${link('/soft-play', 'town or city page')}. Toddler session times change often, so check your park’s booking page before you go.</p>`,
    faq: [
      {
        q: 'What age can toddlers go on trampolines at a trampoline park?',
        a: 'Usually from walking age, in a toddler session. Main jump sessions at most parks we checked start at 4 or 5, but toddler sessions start from walking age or age 1 and run up to 4, 5 or 6, depending on the park. Flip Out says anyone who can walk can jump, with an adult in the arena for under-5s.',
      },
      {
        q: 'How much is a toddler trampoline session?',
        a: 'Most were about £8 to £13 at the 10 UK parks we checked on 3 December 2026. Examples include £8.50 at Super Tramp in Sunderland and Freedog in Bristol, £10 including an adult at BUZZ in Swansea, and £12.45 for a parent and toddler at Oxygen York on term-time weekdays. Grip socks and booking fees can be extra.',
      },
      {
        q: 'Do parents have to go on the trampolines with toddlers?',
        a: 'Expect to supervise closely. Every park we checked expects an adult with toddlers, and some limit how many children each adult can look after: two at Super Tramp and Freedog, and three at Jump Xtreme. Flip Out says adults must be in the arena with under-5s but don’t have to bounce.',
      },
      {
        q: 'Do toddlers need grip socks at a trampoline park?',
        a: 'Yes. Every park we checked requires grip socks. Oxygen, AirHop, Flip Out and Freedog only accept their own branded socks, while BUZZ and Jump Xtreme accept other grip socks if the grips run the full length of the sock. Where parks publish a price, we found £2.50 at BUZZ to £3.50 at Freedog.',
      },
      {
        q: 'Do trampoline parks have SEN or quiet sessions?',
        a: 'Many do. Oxygen York runs SEN Peaceful Play for ages 4+ with music and lights turned down, High Altitude in Norwich runs calmer sessions with lower music and a free carer, and Flip Out Manchester’s ASD & Disability Session turns the music down and flashing lights off. Ask the park whether a carer goes free.',
      },
      {
        q: 'Can I jump with my toddler if I’m pregnant?',
        a: 'Not at the parks that say so. Oxygen and High Altitude both ask pregnant guests not to take part in jumping. Check whether another adult can supervise on the trampolines, or choose soft play instead.',
      },
    ],
  },
]
