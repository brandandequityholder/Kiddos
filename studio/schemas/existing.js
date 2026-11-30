/**
 * Document types that already exist in the dataset. Field names match the data exactly
 * (including a few legacy spellings the website code depends on), so everything the
 * client has already written shows up and keeps working.
 */
import { defineField } from 'sanity'
import { str, text, url, image, video, singleton, section, stringList } from './shared'

const cta = () => [str('ctaText', 'Button text'), url('ctaLink', 'Button link', { description: 'e.g. schedule, pricing, or a full https:// address' })]

export const announcement = singleton('announcement', 'Announcement Bar', [
  defineField({ name: 'enabled', title: 'Show the yellow bar', type: 'boolean', initialValue: true }),
  str('text', 'Text'),
  str('linkText', 'Link text'),
  url('linkUrl', 'Link'),
])

export const footer = singleton('footer', 'Footer', [
  str('title', 'Title'),
  text('description', 'Description', { rows: 3 }),
  str('address', 'Address'),
  url('addressLink', 'Address map link'),
  str('email', 'Email'),
  str('phone', 'Phone'),
  str('copyrightText', 'Copyright line'),
  str('socialsText', 'Social handle', { description: 'e.g. @kiddos_camp' }),
  defineField({
    name: 'socialLinks', title: 'Social links', type: 'array',
    of: [{ type: 'object', fields: [defineField({ name: 'platform', title: 'Platform', type: 'string', options: { list: ['Facebook', 'Instagram', 'TikTok', 'YouTube', 'LinkedIn'] } }), url('url', 'Link')], preview: { select: { title: 'platform', subtitle: 'url' } } }],
  }),
  defineField({
    name: 'externalLinks', title: 'Kiddos family links (bottom bar)', type: 'array',
    of: [{ type: 'object', fields: [str('name', 'Label'), url('url', 'Link'), str('bgColor', 'Colour (hex)')], preview: { select: { title: 'name', subtitle: 'url' } } }],
  }),
])

export const lastSec = singleton('lastSec', '"One Click Away" CTA', [
  text('preTitle', 'Lead-in lines', { rows: 3, description: 'Use <br> between lines.' }),
  str('boldTitle', 'Big line'),
  text('description', 'Paragraph'),
  str('ctaText', 'Button text'),
  url('ctaUrl', 'Button link'),
])

export const anythingElseSection = singleton('anythingElseSection', '"Anything Else?" block', [
  str('mainHeadline', 'Headline'),
  text('contactDescription', 'Intro sentence', { rows: 3, description: 'Ends just before the Contact Us link.' }),
  defineField({ name: 'contactUsLink', title: 'Contact link', type: 'object', options: { columns: 2 }, fields: [str('linkText', 'Text'), url('urlSlug', 'Link')] }),
  str('emailLeadIn', 'Words between the Contact link and the email', { description: 'Leave empty to keep: "page or email us at"' }),
  defineField({ name: 'emailLink', title: 'Email link', type: 'object', options: { columns: 2 }, fields: [str('linkText', 'Text'), url('url', 'Link')] }),
  text('availabilityText', 'Availability sentence', { rows: 3, description: 'Ends just before the phone number.' }),
  defineField({ name: 'phoneLink', title: 'Phone link', type: 'object', options: { columns: 2 }, fields: [str('linkText', 'Text'), url('url', 'Link')] }),
  str('summerTime', 'Summer hours sentence', { description: 'Shown right after the phone number, e.g. ". During the summer from 7:30am-6pm."' }),
])

export const homePageContent = singleton('homePageContent', 'Home', [
  str('title', 'Internal name', { hidden: true }),
  section('firstSection', 'Hero', [text('mainTitle', 'Headline', { rows: 2 }), text('description', 'Paragraph'), ...cta()]),
  section('secSection', '"Kiddos Day Camp is…" + info blocks', [
    str('mainHeadline', 'Headline'),
    text('description', 'Paragraph'),
    ...cta(),
    defineField({
      name: 'infoBlocks', title: 'Info blocks (Dates / Hours / Ages / Enroll)', type: 'array',
      of: [{ type: 'object', fields: [str('blockTitle', 'Title'), text('mainValue', 'Main value', { rows: 2 }), text('subText', 'Small text', { rows: 2 })], preview: { select: { title: 'blockTitle', subtitle: 'mainValue' } } }],
    }),
  ]),
  section('dayInLifeSection', 'A Day in the Life', [
    str('mainHeadline', 'Headline', { description: 'Use <br> where the second line starts.' }),
    defineField({ name: 'steps', title: 'Numbered steps', type: 'array', of: [{ type: 'object', fields: [text('stepText', 'Step', { rows: 2 })], preview: { select: { title: 'stepText' } } }] }),
    ...cta(),
  ]),
  section('benefitsSection', 'What Makes Kiddos Camp the Best — heading', [
    str('mainHeadline', 'Headline'),
    text('summary', 'Paragraph'),
    defineField({ name: 'note', title: ' ', type: 'string', readOnly: true, initialValue: 'The ten cards themselves are under "Benefit Cards" in the sidebar.', hidden: false }),
  ]),
  section('camperChoiceSection', 'Campers Choice (blue band)', [str('tagline', 'Small caps line'), str('headline', 'Headline'), text('description', 'Paragraph'), ...cta()]),
  section('communitySection', 'Testimonials', [
    str('tagline', 'Small caps line'),
    text('headline', 'Headline', { rows: 2 }),
    defineField({
      name: 'testimonials', title: 'Testimonials', type: 'array',
      of: [{ type: 'object', fields: [text('reviewText', 'Quote'), str('reviewerName', 'Name'), str('reviewerItentity', 'Who they are', { description: 'e.g. CAMP PARENT' })], preview: { select: { title: 'reviewerName', subtitle: 'reviewText' } } }],
    }),
  ]),
])

export const schedulePage = singleton('schedulePage', 'Schedule & Activities', [
  str('title', 'Internal name', { hidden: true }),
  section('firstSection', 'Hero', [text('title', 'Headline', { rows: 2 }), text('description', 'Paragraph')]),
  section('heroSection', 'What Does Kiddos Have to Offer', [text('titleBlue', 'Headline (blue)', { rows: 2 }), str('titleGreen', 'Headline (green)'), text('description', 'Paragraph')]),
  section('campersChoice', 'Campers Choice', [str('titleWhite', 'Headline (white)'), str('titleYellow', 'Headline (yellow)'), text('description', 'Paragraph')]),
  section('activitiesSection', 'Activity cards', [
    defineField({
      name: 'activities', title: 'Activities', type: 'array',
      of: [{ type: 'object', fields: [str('title', 'Title', { description: 'Use <br> for a two-line title.' }), text('description', 'Description', { rows: 3 }), image('icon', 'Icon'), str('maxwdith', 'Card width class', { description: 'Advanced: Tailwind max-width, e.g. max-w-[344px]. Leave as is.' })], preview: { select: { title: 'title', media: 'icon' } } }],
    }),
  ]),
  section('questsSection', 'Specials & Quests', [str('titleMainOne', 'Headline line 1'), str('titleMainTwo', 'Headline line 2'), str('titleMain', 'Quests headline'), text('description', 'Paragraph')]),
  section('dailyProgram', 'A Day in the Life (timeline)', [
    str('headline', 'Headline'),
    defineField({
      name: 'schedule', title: 'Timeline', type: 'array',
      of: [{ type: 'object', fields: [str('time', 'Time'), str('label', 'Label'), text('description', 'Description', { rows: 3 })], preview: { select: { title: 'label', subtitle: 'time' } } }],
    }),
  ]),
])

const addon = (name, title) => section(name, title, [str('heading', 'Heading'), text('subHeadiing', 'Text', { rows: 3 })], { options: { collapsible: true, collapsed: true } })

export const homePage = singleton('homePage', 'Rates & Enrollment', [
  section('heroSection', 'Hero', [str('headline', 'Headline'), text('subHeadline', 'Paragraph')]),
  defineField({
    name: 'steps', title: 'Enrollment steps', type: 'array',
    of: [{ type: 'object', fields: [str('title', 'Title'), text('description', 'Description'), image('icon', 'Icon')], preview: { select: { title: 'title', media: 'icon' } } }],
  }),
  section('ratesSection', 'Rates box', [
    str('heading', 'Heading'),
    str('baseRate', 'Base rate'),
    str('deposit', 'One-time deposit'),
    str('paySchedule', 'Pay schedule'),
    text('details', 'Details paragraph'),
  ]),
  section('discountsSection', 'Add-ons & discounts', [addon('first', 'Row 1'), addon('second', 'Row 2'), addon('third', 'Row 3'), addon('paySchedule', 'Row 4')]),
  section('policiesSection', 'Scholarships & cancelation', [text('Scholarshipheading', 'Scholarship paragraph'), text('Cancelationheading', 'Cancelation policy paragraph')]),
  section('labels', 'Section headings & button labels', [
    str('stepsHeading', 'Steps heading', { description: 'Leave empty to keep: "Enrollment in <green>5 Easy Steps!</green>"' }),
    str('baseRateLabel', 'Base rate label', { description: 'Leave empty to keep: "Base Rate:"' }),
    str('depositLabel', 'Deposit label', { description: 'Leave empty to keep: "One Time Deposit:"' }),
    str('payScheduleLabel', 'Pay schedule label', { description: 'Leave empty to keep: "Pay Schedule:"' }),
    str('addonsHeading', 'Add-ons & discounts heading', { description: 'Leave empty to keep: "Other Add-Ons & Discounts"' }),
    str('enrollCta', 'Enroll button text', { description: 'Leave empty to keep: "ENROLL NOW"' }),
    str('scholarshipsHeading', 'Scholarships heading', { description: 'Leave empty to keep: "Scholarships"' }),
    str('scholarshipCta', 'Scholarship button text', { description: 'Leave empty to keep: "APPLY FOR A SCHOLARSHIP"' }),
    str('cancelationHeading', 'Cancelation heading', { description: 'Leave empty to keep: "Cancelation Policy"' }),
  ]),
])

export const teamPage = singleton('teamPage', 'Our Team', [
  str('title', 'Internal name', { hidden: true }),
  section('heroSection', 'Hero', [text('title', 'Headline (blue)', { rows: 3 }), str('subtitle', 'Headline (green)')]),
  section('founderSection', 'Founder', [str('title', 'Title line'), str('name', 'Name'), text('description', 'Bio', { rows: 8 })]),
  section('FoundersSection', 'Team intro', [text('title', 'Headline', { rows: 3 }), text('subtitle', 'Paragraph')]),
  defineField({
    name: 'founders', title: 'Team members', type: 'array',
    of: [{ type: 'object', fields: [str('name', 'Name'), str('role', 'Role'), text('description', 'Bio', { rows: 5 }), video('video', 'Video'), image('blob', 'Name blob artwork'), str('blobPosition', 'Blob position classes', { description: 'Advanced: optional Tailwind offsets.' })], preview: { select: { title: 'name', subtitle: 'role' } } }],
  }),
])

const block = (name, title) => section(name, title, [str('headline', 'Headline'), text('bodyText', 'Paragraph', { rows: 6 })])

export const KiddosWayPage = singleton('KiddosWayPage', 'The Kiddos Way', [
  section('heroSection', 'Hero', [str('mainHeadline', 'Headline'), text('description', 'Paragraph')]),
  section('pinkyPromiseSection', 'Pinky Promise', [str('pinkyPromiseTitle', 'Title'), str('pinkyPromiseSubtitle', 'Subtitle')]),
  block('storyMissionSection', 'Our Story & Mission'),
  block('growthSection', 'Our Growth'),
  block('teamSection', 'Our Team'),
  block('recognitionSection', 'Recognition & Community Trust'),
])

export const policiesPage = singleton('policiesPage', 'Parent & Guardian Info', [
  str('pageTitle', 'Headline'),
  text('pageDescription', 'Paragraph'),
  defineField({
    name: 'policies', title: 'Policy cards', type: 'array',
    of: [{ type: 'object', fields: [str('headline', 'Title', { description: 'Use <br> for a two-line title.' }), text('bodyText', 'Text', { rows: 5 })], preview: { select: { title: 'headline' } } }],
  }),
])

export const faqPage = singleton('faqPage', "FAQ's", [
  str('title', 'Internal name', { hidden: true }),
  section('heroSection', 'Hero', [str('mainHeadline', 'Headline'), text('description', 'Intro paragraph')]),
  defineField({ name: 'faqs', title: 'Questions', type: 'array', of: [{ type: 'object', fields: [str('question', 'Question'), text('answer', 'Answer')], preview: { select: { title: 'question' } } }] }),
])

export const contactPage = singleton('contactPage', 'Contact', [
  str('title', 'Internal name', { hidden: true }),
  section('heroSection', 'Hero', [
    str('mainHeadline', 'Headline', { description: 'Leave empty to keep: "Any Questions, Kudos, Concerns <br> or Collabs? <green>Let’s Connect!</green>". Use <green>…</green> for green words and <br> for line breaks.' }),
    text('description', 'Paragraph'),
  ]),
  section('form', 'Form', [
    str('prompt', 'Question above the dropdown', { description: 'Leave empty to keep: "How can we help you?"' }),
    str('placeholder', 'Dropdown placeholder', { description: 'Leave empty to keep: "Choose from the list...."' }),
    stringList('categories', 'Dropdown options', { description: 'Leave empty to keep: General Inquiry · Partnership / Collaboration · Enrollment Questions · Feedback / Complaints · Other' }),
    str('fullNameLabel', 'Full name label', { description: 'Leave empty to keep: "Full Name"' }),
    str('emailLabel', 'Email label', { description: 'Leave empty to keep: "Email Address"' }),
    str('emailPlaceholder', 'Email placeholder', { description: 'Leave empty to keep: "My Email Address is..."' }),
    str('phoneLabel', 'Phone label', { description: 'Leave empty to keep: "Phone Number"' }),
    str('phonePlaceholder', 'Phone placeholder', { description: 'Leave empty to keep: "My Phone Number is..."' }),
    str('messageLabel', 'Message label', { description: 'Leave empty to keep: "Message"' }),
    str('submitText', 'Submit button', { description: 'Leave empty to keep: "SEND AWAY!"' }),
  ]),
  section('locationSection', 'Location', [
    str('headline', 'Headline'),
    text('description', 'Paragraph'),
    str('locationName', 'Location name', { description: 'Leave empty to keep: "Atlanta Classical Academy"' }),
    str('address', 'Address'),
    url('mapLink', 'Google Maps link'),
    str('directionsText', 'Directions button text', { description: 'Leave empty to keep: "GET DIRECTIONS"' }),
  ]),
])
