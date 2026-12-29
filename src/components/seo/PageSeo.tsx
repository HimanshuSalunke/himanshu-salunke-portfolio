import React from 'react'
import { Helmet } from 'react-helmet-async'
import { SITE_CONFIG } from '../../config/site'

interface PageSeoProps {
  /** Route path, starting with "/" */
  path: string
  title: string
  description: string
  /** Share title, when it should differ from the tab title */
  ogTitle?: string
}

/** Title, description, share tags and canonical URL for a standard page. */
export const PageSeo: React.FC<PageSeoProps> = ({ path, title, description, ogTitle = title }) => {
  const url = `${SITE_CONFIG.url}${path}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={ogTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
