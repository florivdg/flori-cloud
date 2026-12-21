import { projectPage, pageHref, type Locale } from '../i18n/ui'
import type { Project } from './projects'
import { PROVIDER } from './provider'

/** A node of a page's schema.org graph. */
export type SchemaNode = Record<string, unknown>

/** The ids tie the nodes of all pages together, so search engines read the
 * home page and a project's page as statements about the same things. */
export const personRef = (site: URL) => ({ '@id': new URL('#florian', site).href })

export const personNode = (site: URL): SchemaNode => ({
  '@type': 'Person',
  ...personRef(site),
  name: PROVIDER.name,
  url: PROVIDER.url,
})

export const projectNode = (project: Project, locale: Locale, site: URL): SchemaNode => ({
  '@type': project.schemaType,
  '@id': new URL(`#${project.id}`, site).href,
  name: project.name,
  url: project.url,
  description: project.description[locale],
  creator: personRef(site),
  mainEntityOfPage: new URL(pageHref(locale, projectPage(project.id)), site).href,
})
