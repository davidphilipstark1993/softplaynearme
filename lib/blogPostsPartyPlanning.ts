/**
 * UK guide to planning a soft play birthday party: choosing a venue, shared party vs exclusive hire, costs,
 * deposits, numbers and a checklist. Hand-written; every price, deposit and deadline was checked on the
 * centre's own party page (sources below). Party prices reuse our 20 November 2026 checks in
 * blogPostsPartyCost.ts; Clowntown's packages were re-checked on its party page on 5 December 2026.
 * This is the planning guide; per-child prices in detail are in blogPostsPartyCost.ts
 * (soft-play-party-cost-uk), and hiring equipment for home is in blogPostsHire.ts.
 */
import type { BlogPost } from './blogPosts'

const link = (href: string, label: string) => `<a href="${href}" class="text-purple-700 hover:underline">${label}</a>`
const v = (path: string, label: string) => link(`/soft-play/${path}`, label)
const ext = (href: string, label: string) =>
  `<a href="${href}" class="text-purple-700 hover:underline" target="_blank" rel="noopener nofollow">${label}</a>`

export const partyPlanningPosts: BlogPost[] = [
  {
    slug: 'plan-soft-play-birthday-party-uk',
    title: 'How to Plan a Soft Play Birthday Party (2026): Costs, Hire and Checklist',
    metaTitle: 'How to Plan a Soft Play Birthday Party (2026) | Soft Play Near Me',
    metaDescription:
      'How to plan a soft play birthday party: shared party or exclusive hire, what it costs, deposits, numbers and a checklist, from UK centres checked Dec 2026.',
    city: 'UK',
    excerpt:
      'A soft play birthday party is one of the easiest parties to run: the venue provides the entertainment, the food and the room, and you bring the cake and the children. The decisions that matter are shared party or exclusive hire, how many children to invite, and how far ahead to book. Here is how to plan one, what it costs, and the small print worth reading before you pay a deposit.',
    publishedAt: '2026-12-05T00:00:00.000Z',
    updatedAt: '2026-12-05T00:00:00.000Z',
    datePublished: '2026-12-05T00:00:00.000Z',
    dateModified: '2026-12-05T00:00:00.000Z',
    verifiedOn: '5 December 2026',
    contentHtml: `<h2>Step 1: pick your date and book early</h2>
<p>Book once you know the date. At least six of the 12 centres we checked ask for a deposit or booking fee to secure a party, and ${v('bedford/kids-world', 'Kids World')}, Bedford, advises booking its exclusive hire early. Saturday slots go first, so if the birthday falls on a weekend, ask about availability before you send invitations. Our ${link('/blog/soft-play-party-cost-uk', 'soft play party cost guide')} has the per-child prices for 12 UK centres.</p>

<h2>Step 2: shared party or exclusive hire?</h2>
<p>A shared party uses the play frame during normal opening hours, with a private room or reserved table for food. Exclusive (private) hire gives your group the whole centre, often in the early evening or at quieter times. Exclusive hire is not always more expensive per child:</p>
<ul>
  <li><strong>${v('ayr/kidz-play', 'Kidz Play')}, Prestwick:</strong> private parties at £12 per child on Monday to Thursday evenings (minimum 20), compared with £14 for its standard party.</li>
  <li><strong>${v('lisburn/happy-days-lisburn', 'Happy Days')}, Lisburn:</strong> private hire at £14 per child (minimum 15).</li>
  <li><strong>${v('rugby/the-adventure-zone-soft-play', 'The Adventure Zone')}, Rugby:</strong> private hire at £395 for 16 children.</li>
  <li><strong>${v('morpeth/castlemania-indoor-adventure-play', 'Castle Mania')}, Amble:</strong> no-frills private hire at £330 for at least 35 children, bringing your own food.</li>
  <li><strong>${v('london/clowntown', 'Clowntown')}, London:</strong> private hire with exclusive use of the whole centre — contact for pricing. ${ext('https://clowntown.co.uk/parties', 'Party page')}</li>
</ul>
<p>Pick a shared party for a straightforward birthday with a class-sized group. Pick exclusive hire if you want the place to yourselves, if the birthday child is very young and you want the toddler area without older children, or if you have a large group — Castle Mania's £330 for 35 children works out cheaper per head than most shared parties. If you are thinking of hiring soft play equipment for your home or a hall instead, see our ${link('/blog/soft-play-hire-for-parties-uk', 'guide to soft play hire for parties')}.</p>

<h2>Step 3: what does it cost?</h2>
<p>Most centres price parties per child, with a minimum number. Of the 12 centres we checked on 20 November 2026, nine list a per-child price for a standard party with food, ranging from £11 to £20 per child. Two examples, re-checked on 5 December 2026:</p>
<ul>
  <li><strong>${v('london/clowntown', 'Clowntown')}, London:</strong> Clowntown Party from £15 per child off-peak and from £20 peak, for two hours, with a private party tent and food. Toddler parties from £10 off-peak. ${ext('https://clowntown.co.uk/parties', 'Party page')}</li>
  <li><strong>${v('lisburn/happy-days-lisburn', 'Happy Days')}, Lisburn:</strong> £11 per child Tuesday to Friday and £12 on Saturdays, minimum 10 children.</li>
</ul>
<p>Character packages cost more — for example, Kids World's Build-A-Bear party is from £26 per child. Prices change, so always confirm with the centre. The full comparison is in our ${link('/blog/soft-play-party-cost-uk', 'soft play party cost guide')}.</p>

<h2>Step 4: what is usually included?</h2>
<p>Packages vary, but the parties we looked at usually combine play time on the frame, food in a party room or reserved area, and drinks for the children, most lasting between 90 minutes and two hours. Many centres add a party host. A birthday cake is usually down to you: Castle Mania and ${v('llandudno/bonkerz-fun-centre', 'Bonkerz')}, Llandudno, both say the cake is not included. Ask these four questions before you book: is the cake included, is a host included, how long is the party, and what food is served.</p>

<h2>Step 5: how many children can you invite?</h2>
<p>Most of the centres that state a minimum ask for at least 10 children, and some charge for the minimum even if fewer come: ${v('kettering/tigers-indoor-play', 'Tigers Indoor Play')}, Kettering, charges for 15, and ${v('carlisle/wee-rascalz-adventure-world', 'Wee Rascalz Adventure World')}, Carlisle, charges for 20. For standard parties, maximums ranged from 16 children to 35 on the pages we checked. Count carefully before you book — inviting 8 children to a party with a 10-child minimum still costs you for 10.</p>

<h2>Step 6: deposits, deadlines and the small print</h2>
<p>Read this before you pay anything. From the centres we checked on 20 November 2026:</p>
<ul>
  <li><strong>Deposits and booking fees.</strong> Castle Mania takes a £20 non-refundable booking fee, Kidz Play a £20 deposit, Wee Rascalz a £30 non-refundable deposit, and Happy Days a £50 deposit, as does ${v('rochester/monkey-bizz', 'Monkey Bizz')}, Strood, for standard parties. Clowntown adds a £4 booking transaction fee for non-members.</li>
  <li><strong>Final numbers and balances.</strong> Wee Rascalz needs final numbers and the balance seven days before the party, and Tigers asks for the balance on the Thursday before your party.</li>
  <li><strong>Food rules.</strong> Kids World charges £30 if you bring your own food to an exclusive hire. Kidz Play does not allow outside food and drink.</li>
  <li><strong>Add-ons.</strong> Kids World's upgrade (party bag, balloon, slush and vouchers) is £4 extra per child. Playgroots lists party bags at £1.50 each and a mascot visit at £30, and Monkey Bizz lists mascots at £35.</li>
  <li><strong>Changing your date.</strong> Tigers says its pre-payment is non-refundable, but you may be able to rearrange for a £50 admin fee at the management's discretion.</li>
</ul>
<p>If the venue were to close with your party booked, start with the venue itself — some owners refund party bookings themselves. Our ${link('/blog/soft-play-closed-party-booking', 'guide to a party venue closing')} explains the money-back steps.</p>

<h2>Do adults pay at a soft play party?</h2>
<p>It depends on the centre, so check before you send invitations. Tigers includes one free adult ticket with each child guest. Monkey Bizz allows one free adult per child, with extra adults at £3.50 each. ${v('exeter/iplay-exeter', 'iPlay')}, Exeter, covers six adults in its party price, then £2 per extra adult. Kids World includes free adult entry with its Pizza &amp; Play party and four free adult entries with its Mega Party, with an adult pass at £12.</p>

<h2>Party planning checklist</h2>
<ul>
  <li><strong>As soon as you know the date:</strong> shortlist two or three centres, check party availability, and ask for the per-child price, minimum number and deposit.</li>
  <li><strong>When you book:</strong> pay the deposit, get the booking in writing, and note the final-numbers deadline and the balance date.</li>
  <li><strong>Three weeks before:</strong> send invitations with the centre's address, start time and any food or allergy notes the venue asks for.</li>
  <li><strong>A week before:</strong> confirm final numbers with the venue (Wee Rascalz needs them seven days before) and order the cake.</li>
  <li><strong>The day before:</strong> check the balance is paid (Tigers asks for it by the Thursday before) and pack party bags, candles and a lighter.</li>
  <li><strong>On the day:</strong> arrive early, bring socks for everyone, and check whether the centre wants you to bring the cake or has somewhere to keep it.</li>
</ul>

<h2>Find a party venue near you</h2>
<p>Open your ${link('/soft-play', 'town or city page')} to find soft play centres near you, then check each centre's party page for current prices. Our guides to ${link('/blog/soft-play-party-cost-uk', 'soft play party costs')}, ${link('/blog/baby-and-toddler-soft-play-uk', 'baby and toddler soft play')} and ${link('/blog/sen-friendly-soft-play-uk', 'SEN-friendly soft play')} may help you choose the right kind of venue.</p>`,
    faq: [
      {
        q: 'How far ahead should I book a soft play birthday party?',
        a: 'As soon as you know the date. At least six of the 12 centres we checked ask for a deposit or booking fee to secure a party, and Kids World in Bedford advises booking its exclusive hire early. Saturday slots go first, so ask about availability before you send invitations.',
      },
      {
        q: 'How much does a soft play birthday party cost per child?',
        a: 'Of the 12 UK centres we checked on 20 November 2026, nine list a per-child price for a standard party with food, ranging from £11 to £20 per child. Clowntown in London, re-checked on 5 December 2026, is from £15 per child off-peak and from £20 at peak times, for two hours. Toddler parties can cost less, from £10 off-peak at Clowntown.',
      },
      {
        q: 'Is a shared party or exclusive hire better?',
        a: 'A shared party is the straightforward choice for a class-sized group. Exclusive hire gives your group the whole centre and is not always more expensive per child — Kidz Play in Prestwick lists private evening parties at £12 per child (minimum 20) against £14 for its standard party. Pick exclusive hire if you want the place to yourselves or have a large group.',
      },
      {
        q: 'Is there a minimum number of children for a soft play party?',
        a: 'Usually. Most of the centres we checked that state a minimum ask for at least 10 children, and some charge for the minimum even if fewer children come — Tigers in Kettering charges for 15 and Wee Rascalz in Carlisle for 20.',
      },
      {
        q: 'Do adults have to pay at a soft play party?',
        a: 'It varies. Some centres include one free adult per child guest, some include a set number of adults, and others charge for extra adults — for example £3.50 each at Monkey Bizz in Strood or £2 each at iPlay in Exeter. Check before you send invitations.',
      },
      {
        q: 'Is the birthday cake included in a soft play party?',
        a: 'Usually not. Castle Mania in Amble and Bonkerz in Llandudno both say the cake is not included, so plan to bring your own. Ask the venue where to keep it and whether candles are allowed.',
      },
    ],
  },
]
