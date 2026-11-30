/**
 * Sections that were hardcoded on the website and had no place in the CMS. Each one opens
 * pre-filled with the copy that is on the site today, so publishing it changes nothing until
 * you edit it.
 */
import { defineField } from 'sanity'
import { str, text, url, image, singleton, stringList } from './shared'

export const BENEFIT_CARDS = [
  { title1: 'Low Tech', title2: 'High Activity!', text: 'At Kiddos Camp, technology takes a backseat. Campers get hands dirty, create, make friends, and focus on the exciting activities they want to try!' },
  { title1: 'Highly Trained', title2: '& Loyal Staff', text: 'Our energetic counselors are CPR/First Aid certified and love working with kids. Many return each summer, ensuring a familiar and caring environment.' },
  { title1: 'A Focus', title2: 'on Safety', text: 'We prioritize safety with a 1:15 camper ratio, CPR-certified staff, first aid kits, and emergency plans. Our goal: send your kid home dirty and healthy!' },
  { title1: 'Character', title2: '& Confidence Building:', text: 'Kiddos Camps focus on growth through teamwork and kindness. Whether building a bridge in architecture or inviting a new friend to dance, we nurture skills.' },
  { title1: 'Serious Fun!', title2: '(Seriously!)', text: 'From epic water slide Fridays to creative pep rallies and hilarious games, Kiddos offers endless smiles and excitement, ensuring campers come home happily exhausted!' },
  { title1: 'Campers', title2: 'Choice', text: 'Kids thrive when they choose activities! Art lovers can dive in, sports fans can play, and science enthusiasts can experiment—all while trying new things!' },
  { title1: 'Quests', title2: 'for Big Kiddos', text: 'Rising 5th and 6th graders embark on Quests—exciting projects like Street Art, Cooking, Sculpting, and Parkour—giving them an opportunity to challenge themselves daily!' },
  { title1: 'Non-Stop', title2: 'Variety', text: 'With 720+ activities planned, there’s no chance for boredom! Daily specials, camp songs, Quests, and silly games keep things fresh and fun all summer long.' },
  { title1: 'Community', title2: '+ Friendship', text: 'Our inclusive camp culture fosters friendships through team-building games and activities. Campers leave feeling part of the Kiddos family, embraced by kindness.' },
  { title1: 'Convenient', title2: 'for Parents', text: 'Just drop off your child with sunscreen, a filled water bottle, and a lunchbox. We handle the fun and mess, ensuring your child comes home happily worn out!' },
]

export const benefitsSection = singleton('benefitsSection', 'Benefit Cards (Home)', [
  defineField({
    name: 'cards', title: 'The ten "What Makes Kiddos Camp the Best" cards', type: 'array',
    description: 'Up to ten cards show (3 / 4 / 3 on desktop). Drag to reorder. Each position has its own default icon and blob artwork; upload an icon to replace the default. Turn on "Hide" to take a card off the site without deleting it.',
    validation: (R) => R.max(10),
    of: [{
      type: 'object', name: 'card',
      fields: [
        str('title1', 'Title line 1 (green)'),
        str('title2', 'Title line 2 (blue)'),
        text('text', 'Paragraph', { rows: 3 }),
        image('icon', 'Icon', { description: 'Optional. SVG or PNG with a transparent background, roughly square. Leave empty to keep the default drawing for this position.' }),
        defineField({ name: 'hidden', title: 'Hide this card', type: 'boolean', initialValue: false, description: 'Hidden cards stay here but do not show on the site.' }),
      ],
      preview: { select: { title: 'title1', subtitle: 'title2', hidden: 'hidden', media: 'icon' }, prepare: ({ title, subtitle, hidden, media }) => ({ title: hidden ? `(hidden) ${title}` : title, subtitle, media }) },
    }],
  }),
], { initialValue: { cards: BENEFIT_CARDS.map((c, i) => ({ _key: `card${i + 1}`, _type: 'card', ...c })) } })

export const NAV_DEFAULT = {
  home: { label: 'HOME', link: '/' },
  aboutUs: { label: 'ABOUT US', items: [{ _key: 'a1', name: 'THE KIDDOS WAY', link: 'values' }, { _key: 'a2', name: 'OUR TEAM', link: 'team' }] },
  campDetails: { label: 'CAMP DETAILS', items: [{ _key: 'c1', name: 'SCHEDULE & ACTIVITIES', link: 'schedule' }, { _key: 'c2', name: 'RATES & ENROLLMENT', link: 'pricing' }, { _key: 'c3', name: 'PARENT & GUARDIAN INFO', link: 'policies' }] },
  faq: { label: 'FAQ’S', link: 'faq' },
  enroll: { text: 'ENROLL', url: 'https://kiddosatlanta.reg.eleyo.com/child-care/1/kiddos-summer' },
  contact: { text: 'CONTACT US', url: 'contact' },
  brands: [
    { _key: 'b1', label: 'KIDDOS SUMMER CAMP', link: 'https://Kiddossummercamp.com' },
    { _key: 'b2', label: 'KIDDOS EARLY LEARNING CENTER', link: 'https://Kiddoselc.com' },
    { _key: 'b3', label: 'KIDDOS AFTER SCHOOL', link: 'https://kiddosatlanta.com/after-school-programs' },
  ],
}

const items = (name, title) => defineField({
  name, title, type: 'array',
  of: [{ type: 'object', fields: [str('name', 'Label'), url('link', 'Link', { description: 'A page on this site (schedule, pricing, team…) or a full https:// address' })], preview: { select: { title: 'name', subtitle: 'link' } } }],
})
const linkItem = (name, title) => defineField({ name, title, type: 'object', options: { columns: 2 }, fields: [str('label', 'Label'), url('link', 'Link')] })
const button = (name, title) => defineField({ name, title, type: 'object', options: { columns: 2 }, fields: [str('text', 'Button text'), url('url', 'Button link')] })

export const navigation = singleton('navigation', 'Navigation', [
  defineField({
    name: 'brands', title: 'Brand switcher (the three Kiddos sites)', type: 'array',
    description: 'Shown when the logo is clicked. Keep three entries; the logos are fixed.',
    validation: (R) => R.max(3),
    of: [{ type: 'object', fields: [str('label', 'Label'), url('link', 'Link')], preview: { select: { title: 'label', subtitle: 'link' } } }],
  }),
  linkItem('home', 'Home'),
  defineField({ name: 'aboutUs', title: 'About Us dropdown', type: 'object', fields: [str('label', 'Label'), items('items', 'Dropdown items')] }),
  defineField({ name: 'campDetails', title: 'Camp Details dropdown', type: 'object', fields: [str('label', 'Label'), items('items', 'Dropdown items')] }),
  linkItem('faq', 'FAQ'),
  button('enroll', 'ENROLL button'),
  button('contact', 'CONTACT US button'),
], { initialValue: NAV_DEFAULT })
