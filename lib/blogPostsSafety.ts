/**
 * UK guide: is soft play safe? Hygiene and cleaning, supervision, age and height limits, and what to check
 * before you go. Hand-written; every venue fact was checked on the centre's own website (sources below).
 * Cleaning and supervision facts reuse our 28–29 November 2026 checks in blogPostsAgeLimits.ts and
 * blogPostsSocks.ts. Bubbles World of Play's cleaning, supervision and sock rules were checked on its FAQ
 * page on 5 December 2026. Infection-control guidance is from the Hertfordshire Local Enterprise
 * Partnership's published guide; the 90-second arrival check is from Soft Play Glasgow's hygiene guide.
 * The standards are BS EN 1176-10 (fully-enclosed play equipment) and BS 5852 "Crib 5" (foam fire test),
 * as stated in two agreeing secondary sources (Kids Play Magazine's sourced checklist and Livingstone
 * Insurance's compliance guide) — not taken from rospa.com directly.
 */
import type { BlogPost } from './blogPosts'

const link = (href: string, label: string) => `<a href="${href}" class="text-purple-700 hover:underline">${label}</a>`
const v = (path: string, label: string) => link(`/soft-play/${path}`, label)
const ext = (href: string, label: string) =>
  `<a href="${href}" class="text-purple-700 hover:underline" target="_blank" rel="noopener nofollow">${label}</a>`

export const safetyPosts: BlogPost[] = [
  {
    slug: 'is-soft-play-safe-uk',
    title: 'Is Soft Play Safe? Hygiene, Cleaning and What to Check (2026)',
    metaTitle: 'Is Soft Play Safe? Hygiene, Cleaning & Checks (2026) | Soft Play Near Me',
    metaDescription:
      'Is soft play safe? How centres clean, the sock rule, supervision, age and height limits, and a 90-second check to do when you arrive.',
    city: 'UK',
    excerpt:
      'Soft play is safe when the centre is run properly — and most of what makes it safe is visible if you know where to look. There is no single national rulebook for soft play in the UK: operators must assess the risks themselves, and the equipment should be installed, maintained and inspected in line with the manufacturer’s instructions and the relevant British Standard. Here is how centres clean, who supervises, what the limits are, and a 90-second check to do when you walk in.',
    publishedAt: '2026-12-05T00:00:00.000Z',
    updatedAt: '2026-12-05T00:00:00.000Z',
    datePublished: '2026-12-05T00:00:00.000Z',
    dateModified: '2026-12-05T00:00:00.000Z',
    verifiedOn: '5 December 2026',
    contentHtml: `<h2>The short answer</h2>
<p>Yes, for most children, most of the time — but safety is not automatic, and it is not the same at every centre. The things that matter are hygiene, supervision, age and height limits, and the condition of the equipment. None of those is hard to check: this guide shows you how, and what to do if something looks wrong.</p>

<h2>What the standards say</h2>
<p>There is no single UK law that says how a soft play centre must be run. Instead, the Health and Safety at Work etc. Act places general duties on employers and people who control premises, and the Management of Health and Safety at Work Regulations require them to assess risks and make arrangements to control them. For the equipment itself, the British Standard that covers fully-enclosed play equipment — the category most indoor soft play falls into — is BS EN 1176-10. RoSPA identifies PVC-covered foam tested to BS 5852 (known in the trade as “Crib 5”) as the relevant fire test for soft play equipment. ${ext('https://www.kidsplaymagazine.com/soft-play-safety-standards-checklist', 'Kids Play Magazine: soft play safety standards checklist')} · ${ext('https://www.livingstonesinsurance.co.uk/blog/soft-play-insurance-uk-the-compliance-paper-trail-that-decides-your-claims/', 'Livingstone Insurance: soft play compliance')}</p>
<p>You do not need to interpret these documents yourself. The useful question to ask a centre is whether the structure is installed, maintained and inspected in line with the manufacturer's instructions and the applicable standard — and whether there is a daily safety check before opening, carried out by a named member of staff, plus an annual independent inspection.</p>

<h2>Hygiene: how do centres clean soft play?</h2>
<p>Centres clean in different ways, and the honest ones will tell you how. Bubbles World of Play in New Brighton, Wirral, says on its FAQ page that its play areas are cleaned and sanitised daily by a commercial contract cleaning company, and its own team does evening deep cleans on top of that. It uses cleaning and sanitising products that are used by NHS trusts to clean hospitals, and says its products are safe to use in a child-focused environment. It has also achieved a 5* Food Hygiene Award. ${ext('https://www.bubblesworldofplay.co.uk/faqs', 'Source')}</p>
<p>There is no single legal figure for how often equipment must be cleaned, so what you are listening for is whether there is a defined schedule at all. A centre that can say how often it deep cleans its ball pool — weekly, fortnightly, or more often in the holidays — is running a schedule. One that can only say it is cleaned regularly is telling you something too.</p>
<p>The infection risk is real but manageable. The Hertfordshire Local Enterprise Partnership's infection-control guidance for play venues notes that surfaces touched by lots of children can become contaminated with bacteria and viruses, and that norovirus — sometimes called “winter vomiting disease” — is highly infective, can survive on surfaces for many days, and is not killed by hand sanitisers. Its advice is to wash hands with warm water and liquid soap, and for venues to keep a documented cleaning schedule, with high-contact surfaces cleaned most often. ${ext('https://www.hertfordshirelep.com/media/wcsifpjs/soft-play-infection-control-v3-23june2022.pdf', 'Hertfordshire LEP: infection control in soft play venues')}</p>

<h2>The 90-second check when you arrive</h2>
<p>Most parents form a view of a play centre within a minute of walking in, and that instinct is usually right. Soft Play Glasgow's hygiene guide suggests deliberately looking at five things:</p>
<ul>
  <li><strong>The floor under and around the frame.</strong> Crumbs, wrappers and dried spills at eleven in the morning tell you the previous day was not fully cleaned down.</li>
  <li><strong>The ball pool surface.</strong> Balls should look uniformly coloured. Sticky, dulled or visibly marked balls mean the deep clean interval is too long.</li>
  <li><strong>The toilets and the nappy change area.</strong> Stocked, dry and with a working bin is the standard.</li>
  <li><strong>The food area.</strong> Tables cleared and wiped between groups, and physically separated from the frame rather than tucked under it.</li>
  <li><strong>Hand washing.</strong> Sinks children can reach, soap present, and ideally a sanitiser point at the frame exit.</li>
</ul>
<p>Ball pools are the hardest thing in a play centre to keep clean: individual balls need to be removed, washed and dried, and the pit floor and walls cleaned separately. Ask how often the ball pool is deep cleaned, and whether it is done in-house or by a contractor. ${ext('https://www.softplayglasgow.co.uk/guides/soft-play-hygiene-what-to-look-for', 'Soft Play Glasgow: soft play hygiene — what to look for')}</p>

<h2>Why do you have to wear socks?</h2>
<p>For hygiene and safety, in the centres' own words. Every one of the 12 centres we checked on 29 November 2026 asks children to wear socks on the play equipment, and most say the same for adults who go in with them. Bubbles World of Play requires socks for children and adults who enter its soft play areas, for health and safety as well as hygiene reasons, and sells a pair at reception for £1. The hygiene reason is simple: bare feet move verrucae and fungal infections quickly across a shared surface, and a soft play frame is close to ideal conditions for both. A venue that enforces socks on every adult entering the frame, not only on the children, is the one to trust on the rest of its hygiene schedule. See our ${link('/blog/soft-play-socks-what-to-pack-uk', 'soft play socks guide')}.</p>

<h2>Who supervises the children?</h2>
<p>You do. Every centre we checked that publishes supervision rules says a parent or guardian must supervise their children at all times, and staff do not take that responsibility over: ${v('omagh/duff-land-ni-ltd', 'Duff Land')}, near Omagh, says its staff do not provide supervision. Bubbles World of Play says parents or guardians over 18 must supervise their children at all times, that one adult over 18 must be present at all times, and that an older sibling cannot supervise a younger child — its insurer requires an adult. ${v('london/clowntown', 'Clowntown')}, London, also requires one adult aged 18 or over to stay in the centre throughout the visit. ${v('chester/zippys-playworld-chester', 'Zippy’s Playworld')}, Chester, recommends one adult for every four children.</p>
<p>That matters because the frame is not staffed like a crèche. Staff run the desk, the café and the party rooms; they are not watching your child. Sit where you can see the area your child is playing in — several centres, including Bubbles, have CCTV monitors in the seating area so parents can watch — and stay in the building.</p>

<h2>Age and height limits</h2>
<p>Limits exist to keep bigger children away from smaller ones, and they are the simplest safety check of all. Examples from the centres we checked on 28 November 2026: Clowntown and Zippy's Playworld both have a 4ft 9in height limit on the main frame, and ${v('southend/kids-kingdom-southend', 'Kids Kingdom')}, Southend, allows children under 5ft 2in. Bubbles World of Play limits its baby and toddler area to under-3s, its role play area to ages 1 to 5, and its main frame to children 11 and under with adult supervision — children and teens aged 12 to 17 are not allowed on the equipment. If your child is tall for their age, check the height limit before you go, not just the age range. See our ${link('/blog/soft-play-age-limits-uk', 'soft play age limits guide')}.</p>

<h2>When to skip a visit</h2>
<ul>
  <li><strong>If your child is ill.</strong> Norovirus spreads easily in soft play and survives on surfaces for days. Keep an ill child at home, and wait until they have been clear of vomiting and diarrhoea for at least 48 hours before going back.</li>
  <li><strong>Open cuts and wounds.</strong> Keep open cuts covered, do not let a child put their face in the balls, and skip the ball pool entirely if your child has a healing wound or a recent eye or ear infection.</li>
  <li><strong>Wash hands before eating, not just after leaving.</strong> Hands pick up germs from the equipment, so wash them with soap and water before food — hand sanitiser does not kill norovirus.</li>
  <li><strong>If the centre looks uncared for.</strong> Torn netting, loose padding, damaged fixings or a frame that looks uncleaned are reasons to leave and tell a member of staff. If a centre cannot explain who checks the equipment or what happens when a fault is found, that is an answer in itself.</li>
</ul>

<h2>Find a centre near you — and check it first</h2>
<p>Open your ${link('/soft-play', 'town or city page')} to find soft play centres near you, then check the centre's own rules on age, height, socks and supervision before you set off. Our guides to ${link('/blog/soft-play-age-limits-uk', 'soft play age limits')}, ${link('/blog/soft-play-socks-what-to-pack-uk', 'what to pack')} and ${link('/blog/sen-friendly-soft-play-uk', 'SEN-friendly soft play')} will help you choose the right kind of venue.</p>`,
    faq: [
      {
        q: 'Is soft play safe for babies and toddlers?',
        a: 'Yes, when they play in the area designed for their age. A dedicated baby or toddler zone keeps them away from the main frame and from bigger children — for example, Bubbles World of Play limits its baby and toddler area to under-3s. Stay close, keep to the zone for their age, and follow the venue’s supervision and age rules.',
      },
      {
        q: 'How often is soft play equipment cleaned?',
        a: 'It varies, and there is no single legal figure. Bubbles World of Play in New Brighton says its play areas are cleaned and sanitised daily by a contract cleaning company, with evening deep cleans by its own team. Ask a centre how often it deep cleans its ball pool: a centre that can give an interval is running a schedule.',
      },
      {
        q: 'Are ball pits safe?',
        a: 'Ball pools are the hardest thing in a play centre to keep clean, because individual balls need to be removed, washed and dried. Check the balls look uniformly coloured rather than sticky or dulled, keep open cuts covered, do not let a child put their face in the balls, and skip the ball pool if your child has a healing wound or a recent eye or ear infection.',
      },
      {
        q: 'Do I have to supervise my child at soft play?',
        a: 'Yes. Every centre we checked that publishes supervision rules says a parent or guardian must supervise their children at all times, and staff do not take that responsibility over. Bubbles World of Play requires one adult over 18 to be present at all times, and says an older sibling cannot supervise a younger child.',
      },
      {
        q: 'Why do soft play centres make you wear socks?',
        a: 'For hygiene and safety. Every one of the 12 centres we checked asks children to wear socks on the equipment, and most say the same for adults. Bare feet move verrucae and fungal infections quickly across a shared surface, and socks also help prevent friction burns on slides and mats.',
      },
      {
        q: 'Are there safety standards for soft play equipment?',
        a: 'The British Standard that covers fully-enclosed play equipment is BS EN 1176-10, and RoSPA identifies foam tested to BS 5852 (known as “Crib 5”) as the relevant fire test. There is no single UK law prescribing how a centre must be run — operators must assess risks themselves under the Health and Safety at Work etc. Act. Ask whether the structure is maintained and inspected in line with the manufacturer’s instructions and the applicable standard.',
      },
    ],
  },
]
