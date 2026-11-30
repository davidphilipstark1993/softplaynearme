/**
 * UK guide to soft play sock rules: children, adults, grip socks, buying socks on site and what to pack.
 * Hand-written; every centre rule was checked on the centre's own website on 29 November 2026 (sources listed in
 * /workspace/softplay/blog/pending/soft-play-socks-what-to-pack-uk/sources.md). One centre per UK nation/English
 * region, only venues already listed on the site whose postcode belongs to their hub, and none of the towns used in
 * blogPostsPrices.ts or blogPostsAgeLimits.ts. Oxygen Derby appears only as a trampoline-park contrast.
 */
import type { BlogPost } from './blogPosts'

const link = (href: string, label: string) => `<a href="${href}" class="text-purple-700 hover:underline">${label}</a>`
const v = (path: string, label: string) => link(`/soft-play/${path}`, label)
const ext = (href: string, label: string) =>
  `<a href="${href}" class="text-purple-700 hover:underline" target="_blank" rel="noopener nofollow">${label}</a>`

export const socksPosts: BlogPost[] = [
  {
    slug: 'soft-play-socks-what-to-pack-uk',
    title: 'Do You Need Socks for Soft Play? UK Sock Rules (2026)',
    metaTitle: 'Socks for Soft Play: UK Rules (2026) | Soft Play Near Me',
    metaDescription:
      'Do you need socks for soft play? Sock rules for children and adults, grip socks, buying socks on site and what to pack, from 12 UK centres (Nov 2026).',
    city: 'UK',
    excerpt:
      'Yes: every one of the 12 soft play centres we checked asks children to wear socks on the equipment, and most say the same for adults who go in with them. We read the rules of one centre in each UK nation and English region on 29 November 2026. Here is who needs socks, whether you need grip socks, where you can buy a pair if you forget, and what else to pack.',
    publishedAt: '2026-11-29T00:00:00.000Z',
    updatedAt: '2026-11-29T00:00:00.000Z',
    datePublished: '2026-11-29T00:00:00.000Z',
    dateModified: '2026-11-29T00:00:00.000Z',
    verifiedOn: '29 November 2026',
    contentHtml: `<h2>Do children need socks for soft play?</h2>
<p>Yes. Every one of the 12 centres we checked asks children to wear socks on the play equipment, and most also say shoes must come off first. Here is what each centre says on its own website, checked on 29 November 2026 (regions in alphabetical order):</p>
<ul>
  <li><strong>East Midlands:</strong> ${v('leicester/rascal-ranch-leicester', 'Rascal Ranch')}, Leicester: children and adults must wear socks at all times. ${ext('https://rascalranchgroup.com/', 'Source')}</li>
  <li><strong>East of England:</strong> ${v('st-neots/mega-kids-world-soft-play-centre-st-neots', 'Mega Kids World')}, St Neots: socks for children and adults at all times in the play area, and socks are sold at reception. ${ext('https://megakidsworld.com/faqs', 'Source')}</li>
  <li><strong>London:</strong> ${v('london/cookie-s-island-beckton', 'Cookie’s Island')}, Beckton: socks at all times for children and adults on the soft play, with socks sold at reception. ${ext('https://cookiesisland.com/beckton/faq/', 'Source')}</li>
  <li><strong>North East:</strong> ${v('stocksfield/brocksbushes-play-barn', 'Brocksbushes Play Barn')}, Stocksfield: children and adults must wear socks on the frame, and a disposable pair costs £1.75 at the counter. ${ext('https://www.brocksbushes.co.uk/pages/play-barn', 'Source')}</li>
  <li><strong>North West:</strong> ${v('oldham/baby-bears-play-cafe', 'Baby Bear’s Play Cafe')}, Oldham: socks for all children and adults, with exceptions only for medical reasons (tell the cafe before you visit). ${ext('https://www.babybearsplaycafe.com/terms-and-conditions', 'Source')}</li>
  <li><strong>Northern Ireland:</strong> ${v('lurgan/treehouse-soft-play-centre', 'Treehouse Soft Play Centre')}, Lurgan: socks for both children and adults in the play areas. ${ext('https://treehousesoftplay.co.uk/rules-of-play-safety/', 'Source')}</li>
  <li><strong>Scotland:</strong> ${v('perth/wonderworld', 'WonderWorld')}, Perth: socks at all times and no bare feet, but special gripper socks are not required. ${ext('https://www.wonderworldsoftplay.co.uk/perth/frequently-asked-questions/', 'Source')}</li>
  <li><strong>South East:</strong> ${v('worthing/the-lighthouse-soft-play-and-cafe', 'The Lighthouse')}, Worthing: shoes off before the play area, adults entering the structure included, and socks at all times. ${ext('https://lighthousesoftplay.com/terms-and-conditions/', 'Source')}</li>
  <li><strong>South West:</strong> ${v('exeter/iplay-exeter', 'iPlay')}, Exeter: socks for all children and adults in the play area, as part of its health and safety risk assessment. ${ext('https://iplay-softplay.co.uk/faqs.php', 'Source')}</li>
  <li><strong>Wales:</strong> ${v('wrexham/banana-ben-s', 'Banana Ben’s')}, Wrexham: anyone using the play equipment must take their shoes off and keep socks on. ${ext('https://www.bananabens.co.uk/rules-of-play/', 'Source')}</li>
  <li><strong>West Midlands:</strong> ${v('coventry/little-jungle-soft-play-coventry', 'Little Jungle')}, Coventry: socks at all times on the play equipment, with shoes removed. ${ext('https://www.littlejunglesoftplay.co.uk/rules-of-play', 'Source')}</li>
  <li><strong>Yorkshire and the Humber:</strong> ${v('doncaster/charley-s-play-barn-doncaster', 'Charley’s Play Barn')}, Doncaster: socks for anyone going into the play frames, and no shoes. ${ext('https://www.charleysplaybarn.co.uk/faq', 'Source')}</li>
</ul>
<p>This is a snapshot of 12 centres, not a national rule, but it is a clear pattern. If you only remember one thing, remember the socks.</p>

<h2>Do adults need socks at soft play?</h2>
<p>If you go on the equipment, assume yes. Eight of the 12 centres say in so many words that adults need socks too: Rascal Ranch, Mega Kids World, Cookie’s Island, Brocksbushes, Baby Bear’s, Treehouse, iPlay and WonderWorld, which says adults are welcome on its frame but should take their shoes off and wear socks. The Lighthouse asks adults who enter the structure to remove their shoes and says socks must be worn at all times. Banana Ben’s and Charley’s apply their rule to anyone using or going into the frames, and Charley’s says its frames are designed with adults in mind. Little Jungle’s rule asks for socks at all times on the play equipment and does not mention adults separately.</p>
<p>Our tip: even if you plan to sit with a coffee, pack a pair for yourself. Toddlers often need a hand on the frame, and it saves a trip to reception.</p>

<h2>Do you need grip socks for soft play?</h2>
<p>Not at the soft play centres we checked. WonderWorld in Perth says plainly that special gripper socks are not required, as long as socks are worn and feet are not bare. None of the other 11 centres’ rules we read asked for grip socks, so ordinary socks should do. iPlay in Exeter does say non-slip socks are “particularly effective in reducing the risk of slips and falls”, so they are a sensible choice if you have them.</p>
<p>Trampoline parks are different. ${v('derby/oxygen-derby', 'Oxygen Derby')} is a trampoline park that also has a soft play area and Toddler Play sessions for 0 to 5-year-olds. Oxygen’s FAQs, which cover all its parks, say all guests using the equipment must wear grip socks and that only Oxygen-branded grip socks may be worn at Oxygen parks. Its booking policy, which also applies to every park, prices Oxygen jump socks at £3.00 from reception and says they can be washed and reused on later visits. ${ext('https://oxygenactiveplay.co.uk/faqs/', 'FAQs')} · ${ext('https://oxygenactiveplay.co.uk/booking-policy/', 'Booking policy')}</p>

<h2>Why do soft play centres insist on socks?</h2>
<p>For hygiene and safety, in the centres’ own words. Mega Kids World and Cookie’s Island both give hygiene and safety as the reason. iPlay explains it most fully:</p>
<ul>
  <li><strong>Hygiene:</strong> socks act as a barrier between feet and shared play surfaces, reducing the transfer of sweat, skin particles and potential infections such as verrucae or athlete’s foot.</li>
  <li><strong>Injury prevention:</strong> socks help minimise the risk of friction burns, blisters and abrasions from slides, mats and climbing surfaces.</li>
  <li><strong>Equipment protection:</strong> socks reduce wear and tear by preventing toenails or bare skin snagging or damaging netting, mats and padded areas.</li>
  <li><strong>Consistency:</strong> one clear socks-only policy means every visitor follows the same hygiene and safety standards.</li>
</ul>

<h2>Can you buy socks at soft play if you forget?</h2>
<p>Often, but do not rely on it. Mega Kids World, Cookie’s Island and WonderWorld all sell socks at reception, and Brocksbushes sells a disposable pair at the counter for £1.75. The Lighthouse’s party booking page says it can provide socks for a small fee. Brocksbushes was the only one of the 12 to publish a price. The other centres we checked do not say whether they sell socks, so if you are not sure, bring your own.</p>

<h2>What should you pack for soft play?</h2>
<p>Here is a short checklist, built from what the centres ask for:</p>
<ul>
  <li><strong>Socks</strong> for every child, and for you if you might go on the frame. A spare pair is our own tip, not a centre rule, but it helps if a pair gets wet or lost.</li>
  <li><strong>Clothes that cover arms and legs.</strong> Rascal Ranch advises long trousers and long-sleeved shirts, Mega Kids World recommends long sleeves and trousers for friction protection, and Charley’s strongly recommends covering arms and legs to prevent friction burns from slides. Cookie’s Island requires children’s shoulders and upper legs to be covered.</li>
  <li><strong>A water bottle, if allowed.</strong> Rascal Ranch does not allow outside food and drink, but says you can bring your own water bottle. Cookie’s Island welcomes baby food and baby milk, but other food and drink must come from its café. Rules vary, so check first.</li>
  <li><strong>Your tickets</strong>, on your phone or printed, as Brocksbushes reminds visitors.</li>
  <li><strong>Empty pockets and no jewellery.</strong> Charley’s asks for pockets to be emptied before playing, and Mega Kids World asks for jewellery and loose items to be left with adults. Mega Kids World also only allows glasses with retainers or shatterproof lenses.</li>
</ul>
<p>Our tips: a small bag for shoes and used socks, and wipes for hands after play, make the trip home easier.</p>
<p>Visiting with a baby or toddler? See our ${link('/blog/baby-and-toddler-soft-play-uk', 'baby and toddler soft play guide')}, and check the ${link('/blog/soft-play-age-limits-uk', 'age and height limits')} before you go. If socks or busy spaces are hard for your child, our ${link('/blog/sen-friendly-soft-play-uk', 'SEN-friendly soft play guide')} covers quieter sessions.</p>

<h2>Find soft play near you</h2>
<p>Browse the centres in ${v('leicester', 'Leicester')}, ${v('st-neots', 'St Neots')}, ${v('london', 'London')}, ${v('stocksfield', 'Stocksfield')}, ${v('oldham', 'Oldham')}, ${v('lurgan', 'Lurgan')}, ${v('perth', 'Perth')}, ${v('worthing', 'Worthing')}, ${v('exeter', 'Exeter')}, ${v('wrexham', 'Wrexham')}, ${v('coventry', 'Coventry')} and ${v('doncaster', 'Doncaster')}, or open your ${link('/soft-play', 'town or city page')}. Then check your centre’s own rules, and pack the socks.</p>`,
    faq: [
      {
        q: 'Do you have to wear socks at soft play?',
        a: 'Almost always. All 12 UK centres we checked on 29 November 2026 ask children to wear socks on the play equipment, and most say shoes must come off first. Most also say the same for adults who go on the frames.',
      },
      {
        q: 'Do adults need to wear socks at soft play?',
        a: 'If you go on the equipment, yes at most centres. Rascal Ranch in Leicester, Cookie’s Island in Beckton and Treehouse in Lurgan are among the centres that say adults must wear socks too, and Banana Ben’s in Wrexham applies its sock rule to anyone using the play equipment.',
      },
      {
        q: 'Do I need grip socks for soft play?',
        a: 'Usually not. WonderWorld in Perth says special gripper socks are not required, and none of the other soft play centres we checked asked for them. Trampoline parks are different: Oxygen says all guests using its equipment must wear its own branded grip socks, priced at £3.00.',
      },
      {
        q: 'Can I buy socks at a soft play centre?',
        a: 'Often. Mega Kids World in St Neots, Cookie’s Island in Beckton and WonderWorld in Perth sell socks at reception, and Brocksbushes Play Barn in Stocksfield sells a disposable pair for £1.75. Not every centre says it sells them, so bring your own to be safe.',
      },
      {
        q: 'Can children go barefoot at soft play?',
        a: 'Not at the centres we checked. WonderWorld in Perth says bare feet are not permitted. Baby Bear’s Play Cafe in Oldham makes exceptions only for medical reasons and asks you to tell it before your visit, so contact your centre in advance if your child cannot wear socks.',
      },
    ],
  },
]
