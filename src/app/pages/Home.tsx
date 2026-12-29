import React from 'react'
import { Helmet } from 'react-helmet-async'
import { PageSeo } from '../../components/seo/PageSeo'
import { PERSON_SCHEMA } from '../../config/personSchema'
import { CinematicHero } from '../../components/home/redesign/CinematicHero'
import { ImpactMetrics } from '../../components/home/redesign/ImpactMetrics'
import { CertificationHighlights } from '../../components/home/redesign/CertificationHighlights'
import { CinematicFocus } from '../../components/home/redesign/CinematicFocus'
import { ExplorationGrid } from '../../components/home/redesign/ExplorationGrid'

const Home: React.FC = () => {
  return (
    <>
      <PageSeo
        path="/"
        title="Himanshu Salunke | Data Scientist & AI Engineer"
        description="Building intelligent solutions with React, Python, and Machine Learning. Explore my projects, research, and technical writing."
      />
      <Helmet>
        <meta property="og:image" content="https://himanshu-salunke.vercel.app/og-card.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:image" content="https://himanshu-salunke.vercel.app/og-card.png" />

        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(PERSON_SCHEMA)}
        </script>
      </Helmet>

      <div className="min-h-screen overflow-x-hidden bg-neutral-50 dark:bg-[#030014]">
        {/* 1. Cinematic Hero Section */}
        <CinematicHero />

        {/* 2. Impact Metrics (Integrated Stats) */}
        <ImpactMetrics />

        {/* 3. 2026 Certification Highlights */}
        <CertificationHighlights />

        {/* 4. Current Focus (Active Learning) */}
        <CinematicFocus />

        {/* 5. Exploration Grid (Bento Navigation) */}
        <ExplorationGrid />
      </div>
    </>
  )
}

export default Home
