/**
 * UK guide to soft play supervision rules: how many children one adult can bring, whether you can drop a child off,
 * whether staff supervise, whether older children or teenagers can go without an adult, whether adults go on the
 * frame, and party ratios. Hand-written; every rule was checked on the centre's own website on 6 December 2026
 * (sources listed in /workspace/softplay/blog/pending/soft-play-supervision-ratios-uk/sources.md). One centre per UK
 * nation/English region, only venues already listed on the site.
 */
import type { BlogPost } from './blogPosts'

const link = (href: string, label: string) => `<a href="${href}" class="text-purple-700 hover:underline">${label}</a>`
const v = (path: string, label: string) => link(`/soft-play/${path}`, label)
const ext = (href: string, label: string) =>
  `<a href="${href}" class="text-purple-700 hover:underline" target="_blank" rel="noopener nofollow">${label}</a>`

export const supervisionPosts: BlogPost[] = [
  {
    slug: 'soft-play-supervision-ratios-uk',
    title: 'Soft Play Supervision Rules UK (2026): Adult-to-Child Ratios and Can Kids Go Alone?',
    metaTitle: 'Soft Play Ratios and Supervision Rules | Soft Play Near Me',
    metaDescription:
      'How many children can one adult take to soft play? Ratios, drop-off rules, teenagers and party rules from 12 UK centres, checked December 2026.',
    city: 'UK',
    excerpt:
      'At soft play, you are the supervisor: the centres we checked expect you to watch your own children, and you usually cannot drop them off at a normal session. Several also limit how many children one adult can bring, usually to four, five or six. We checked one centre in each UK nation and English region on 6 December 2026.',
    publishedAt: '2026-12-06T00:00:00.000Z',
    updatedAt: '2026-12-06T00:00:00.000Z',
    datePublished: '2026-12-06T00:00:00.000Z',
    dateModified: '2026-12-06T00:00:00.000Z',
    verifiedOn: '6 December 2026',
    contentHtml: `<h2>How many children can one adult take to soft play?</h2>
<p>Where a centre sets a limit, it is usually four to six children per adult, though it depends on the centre and on how young the children are. Of the centres we checked that publish a number, Kidspace Romford allows one adult to four children, Wacky Warehouse and Jumbo Fun &amp; Play ask for at least one adult for every five, and Ocean Exmouth lets one adult supervise up to six. Rainforest Adventure in Motherwell asks for one adult for every six children over five, but one for every three children under five. These are each centre’s own rules and they vary, so check with the centre before you go.</p>

<h2>Can I drop my child off at soft play?</h2>
<p>Usually not, at a normal play session. Jolly Jungle, near Rhyl, answers this question directly: if you want to leave the premises, it asks you to take all your children with you. Jumbo Fun &amp; Play says parents and guardians must remain on the premises at all times, and Grass Hoppers in Leeds says children can never be left there unattended. A centre may run separate supervised sessions: Level Up Soft Play in Brighton says children must always be supervised by a responsible adult unless they are booked into its supervised under-5s sessions.</p>

<h2>Do staff supervise the children?</h2>
<p>Not at a normal session at the centres we checked: staff may monitor the play area, but watching your child is your job. Dragonflies Durham says it “does not supervise children”. At Bury Lane Fun Barn, staff monitor the safety of the area and look after first aid, but not the children themselves. Wacky Workshop at Goldrush, Portrush, says it is not a replacement for parental supervision.</p>

<h2>Can older children or teenagers go to soft play without an adult?</h2>
<p>Not at the centres we checked: children young enough to play need a supervising adult with them. Several centres we checked define the supervising adult as 18 or over, so an older brother or sister usually cannot be in charge. Grass Hoppers and Bury Lane both require an adult over 18. Rainforest Adventure says children under 18 must be with an adult over 18, unless the child’s parent is 16 to 18. Ocean Exmouth counts anyone aged 16 or over as an adult, and Kidspace Romford says a responsible person can include older siblings or relatives, typically aged 16 or over, who have been entrusted with supervision. At Cheeky Monkees in Corby, 13 to 17-year-olds can only visit with younger children aged 0 to 12 and an adult over 18, though its page still has some COVID-era wording, so check with the centre. Many frames also have upper age limits, so older children may not be allowed to play at all: see our ${link('/blog/soft-play-age-limits-uk', 'soft play age limits guide')}.</p>

<h2>Do adults have to go on the soft play frame?</h2>
<p>Not usually, but you need to stay close, and some centres want you on the frame with under-5s. Kidspace Romford says under-5s must be accompanied by a grown-up on the main play frame. By contrast, Ocean Exmouth asks adults not to use the play area and to go in only to help their child. Its rules say children under 3 must be supervised by a responsible person. At Wacky Workshop, parents must stay with their child in the baby and toddler area, which is for ages 0 to 3. If you do go in, you will usually need socks: see our ${link('/blog/soft-play-socks-what-to-pack-uk', 'soft play socks guide')}.</p>

<h2>What are the supervision rules for soft play parties?</h2>
<p>Some centres set a ratio for parties too, and the organiser is responsible for keeping to it. Bury Lane’s party and group terms set a ratio of one adult to six children at all times, not counting staff. Wacky Warehouse’s party terms ask the organiser to make sure there is at least one adult for every five children. Check this before you send invitations, as it affects how many parents need to stay. Our ${link('/blog/soft-play-party-cost-uk', 'soft play party cost guide')} and ${link('/blog/plan-soft-play-birthday-party-uk', 'party planning guide')} cover the rest.</p>

<h2>Supervision rules at 12 UK centres</h2>
<p>One centre per UK nation and English region, checked on each centre’s own website on 6 December 2026 (regions in alphabetical order).</p>
<ul>
  <li><strong>East Midlands:</strong> ${v('corby/cheeky-monkees', 'Cheeky Monkees')}, Corby: adults are 18 plus. Young people aged 13 to 17 can only visit with younger children (0 to 12) and adults over 18. Its page still has some COVID-era wording, so check with the centre. ${ext('https://www.cheeky-monkees.co.uk/book-tickets.php', 'Source')}</li>
  <li><strong>East of England:</strong> ${v('cambridge/bury-lane-fun-barn', 'Bury Lane Fun Barn')}, Melbourn, near Royston: all children must be supervised by an adult over 18. For parties and large groups, the ratio is one adult to six children at all times, not counting staff. ${ext('https://burylane.co.uk/tickets/sen-sessions/', 'Source')}</li>
  <li><strong>London:</strong> ${v('london/kidspace-romford', 'Kidspace Romford')}: there is no child-only entry, and the limit is one adult to four children. Under-5s must be accompanied by a grown-up on the main play frame. ${ext('https://kidspaceadventures.com/romford/grown-up-stuff/rules-of-play/', 'Source')} ${ext('https://kidspaceadventures.com/romford/grown-up-stuff/terms-conditions/', 'Terms and conditions')}</li>
  <li><strong>North East:</strong> ${v('durham/dragonflies', 'Dragonflies Durham')}: it does not supervise children, and you are responsible for your own child. ${ext('https://www.dragonfliesdurham.co.uk/terms-and-conditions', 'Source')}</li>
  <li><strong>North West:</strong> ${v('blackpool/air-balloon-wacky-warehouse-blackpool', 'Wacky Warehouse at the Air Balloon')}, Blackpool: Wacky Warehouse’s rules of play for all its venues say the play area is monitored by its team, but a parent or guardian must supervise at all times, with at least one adult for every five children. Children must be under 12 and below 4ft 9in. ${ext('https://www.wackywarehouse.co.uk/rules-of-play', 'Source')}</li>
  <li><strong>Northern Ireland:</strong> ${v('portrush/goldrush-portrush', 'Wacky Workshop at Goldrush')}, Portrush: children must be with someone with parental responsibility at all times. The frame is for ages 9 and under, and parents must stay with their child in the 0 to 3 area. ${ext('https://goldrushportrush.com/wacky-workshop-portrush/rules-of-play-wacky-workshop-portrush/', 'Source')}</li>
  <li><strong>Scotland:</strong> ${v('hamilton/rainforest-adventure-motherwell', 'Rainforest Adventure')}, Motherwell: one adult for every six children over five, and one for every three under five. An adult means a parent or guardian over 18. ${ext('https://www.rainforestadventuremotherwell.com/important-info', 'Source')}</li>
  <li><strong>South East:</strong> ${v('brighton/level-up-soft-play', 'Level Up Soft Play')}, Brighton: you cannot drop off and leave, unless your child is booked into its supervised under-5s sessions. ${ext('https://www.freedom-leisure.co.uk/centres/withdean-sports-complex/level-up-soft-play/', 'Source')}</li>
  <li><strong>South West:</strong> ${v('exmouth/soft-play-at-ocean-exmouth', 'Ocean Exmouth')}: an adult is 16 or over, and one adult may supervise up to six children. The play area is for children under 11. ${ext('https://www.oceanexmouth.co.uk/soft-play/rules-of-play/', 'Source')}</li>
  <li><strong>Wales:</strong> ${v('rhyl/jolly-jungle-play-cafe', 'Jolly Jungle Play Cafe')}, Towyn, near Rhyl: you are responsible for supervising your child at all times, and if you leave, you take all your children with you. ${ext('https://jollyjungleplaycafe.co.uk/faqs', 'Source')}</li>
  <li><strong>West Midlands:</strong> ${v('stoke/jumbo-fun-play-stoke', 'Jumbo Fun &amp; Play')}, Newcastle-under-Lyme: parents and guardians must remain on the premises at all times, with at least one adult for every five children. ${ext('https://www.jumbo-play.co.uk/pages/rules-of-play.php', 'Source')}</li>
  <li><strong>Yorkshire:</strong> ${v('leeds/grass-hoppers-indoor-outdoor-play-tingley-garden-centre-leeds', 'Grass Hoppers')}, Tingley, Leeds: it calls itself an unsupervised play area. Children must be supervised by an adult over 18, inside and outside. ${ext('https://grasshoppersplay.co.uk/terms-conditions-faqs/', 'Source')}</li>
</ul>

<h2>What should I check before I go?</h2>
<ul>
  <li><strong>The ratio.</strong> If you are bringing several children, look for a number in the centre’s rules, terms or FAQs, and ask whether babies count.</li>
  <li><strong>Who counts as an adult.</strong> Several centres we checked say 18, but Ocean Exmouth says 16.</li>
  <li><strong>Whether you must stay in the building.</strong> Assume you must, and that you cannot pop out to the shops.</li>
  <li><strong>Separate sessions.</strong> Some centres run separate supervised sessions or SEN sessions. If your child has additional needs, see our ${link('/blog/sen-friendly-soft-play-uk', 'SEN-friendly soft play guide')}.</li>
</ul>

<h2>Find soft play near you</h2>
<p>Open your ${link('/soft-play', 'town or city page')} to find centres near you, then check each centre’s own supervision rules before you set off. For more on staying safe, see our guide: ${link('/blog/is-soft-play-safe-uk', 'is soft play safe?')}</p>`,
    faq: [
      {
        q: 'How many children can one adult take to soft play?',
        a: 'It depends on the centre. At the centres we checked on 6 December 2026 that publish a limit, it was one adult for every four to six children: four at Kidspace Romford, five at Wacky Warehouse and Jumbo Fun & Play, and six at Ocean Exmouth. Rainforest Adventure in Motherwell allows six children over five but only three under five per adult.',
      },
      {
        q: 'Can I leave my child at soft play?',
        a: 'Usually not at a normal session. Jumbo Fun & Play says parents must remain on the premises at all times, Grass Hoppers says children can never be left unattended, and Jolly Jungle asks you to take your children with you if you leave. A centre may run separate supervised sessions, such as Level Up Soft Play’s under-5s sessions in Brighton.',
      },
      {
        q: 'Can a 12-year-old take a younger sibling to soft play?',
        a: 'Usually not. Several centres we checked define the supervising adult as 18 or over, including Grass Hoppers, Bury Lane and Rainforest Adventure. Ocean Exmouth counts anyone aged 16 or over as an adult, and Kidspace Romford says older siblings, typically 16 or over, can supervise if entrusted to. Check the centre’s rules before you go.',
      },
      {
        q: 'Can teenagers go to soft play on their own?',
        a: 'Not at the centres we checked. Cheeky Monkees in Corby only admits 13 to 17-year-olds when they come with younger children and an adult over 18 (its page still has some COVID-era wording, so check with the centre), and Rainforest Adventure in Motherwell says under-18s must be with an adult over 18 unless the child’s parent is 16 to 18. Many frames also have an upper age limit, such as under 12 at Wacky Warehouse.',
      },
      {
        q: 'Do staff watch the children at soft play?',
        a: 'Not at a normal session at the centres we checked. Staff may monitor the play area, but supervising your child is your job. Dragonflies Durham says it does not supervise children, and Bury Lane says its staff monitor the safety of the area and first aid but not the children themselves.',
      },
    ],
  },
]
