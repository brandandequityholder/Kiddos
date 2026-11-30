import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

/**
 * Every content type is a single document. The existing ones keep the ids they were
 * created with (so all current content shows up); the new ones get fixed ids.
 */
const IDS = {
  homePageContent: '8594ca2a-b859-48ed-acc1-67f3a029d62d',
  benefitsSection: 'benefitsSection',
  KiddosWayPage: '9278e04c-22cf-4551-b8dc-6370846a6e33',
  teamPage: '667259f7-c951-417a-bacc-2a5e64b0f55c',
  schedulePage: 'a1056c15-aefe-4d19-92b2-fd97fb1455c9',
  homePage: 'a9eb4bb3-ac64-4cce-b025-609be931be78',
  policiesPage: 'a8758780-0942-4fa6-a817-7bc48d4014de',
  faqPage: '39ac6bbc-15ba-46d6-89e1-2bdc05b38885',
  contactPage: '836ef77e-a73d-4309-93a7-8b22ffa2f8da',
  announcement: 'c492fa73-462f-4e58-9e54-c2268835755d',
  navigation: 'navigation',
  footer: '631e07e3-b93f-4d6a-ab2a-d2fa7e01fa7e',
  lastSec: '5222157b-2b76-46eb-a36f-8185fa07b9fd',
  anythingElseSection: 'd65a052e-9801-474a-83af-e34e5c32fce8',
}
const PAGES = ['homePageContent', 'benefitsSection', 'KiddosWayPage', 'teamPage', 'schedulePage', 'homePage', 'policiesPage', 'faqPage', 'contactPage']
const GLOBAL = ['announcement', 'navigation', 'footer', 'lastSec', 'anythingElseSection']
const TITLES = Object.fromEntries(schemaTypes.map((t) => [t.name, t.title]))
const single = (S, name) => S.listItem().title(TITLES[name]).id(name).child(S.document().schemaType(name).documentId(IDS[name]))

export default defineConfig({
  name: 'kiddos-summer-camp',
  title: 'Kiddos Summer Camp',
  projectId: 'mpky4rym',
  dataset: 'production',
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list().title('Content').items([
          S.listItem().title('Pages').child(S.list().title('Pages').items(PAGES.map((n) => single(S, n)))),
          S.divider(),
          ...GLOBAL.map((n) => single(S, n)),
        ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
  document: {
    newDocumentOptions: (prev, { creationContext }) => (creationContext.type === 'global' ? [] : prev),
    actions: (prev) => prev.filter(({ action }) => !['unpublish', 'delete', 'duplicate'].includes(action)),
  },
})
