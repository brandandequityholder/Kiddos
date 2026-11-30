/** Default copy for the ten "What Makes Kiddos Camp the Best" cards (editable in Sanity → Benefit Cards). */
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

export const BENEFITS_QUERY = `*[_type == "benefitsSection"][0]{ cards[]{ title1, title2, text } }`

/** Merge CMS cards over the defaults by position, so a half-filled CMS list still renders ten cards. */
export function mergeCards(cms) {
  const cards = cms?.cards || []
  return BENEFIT_CARDS.map((d, i) => ({ ...d, ...Object.fromEntries(Object.entries(cards[i] || {}).filter(([, v]) => v)) }))
}
