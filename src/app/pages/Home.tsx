import React from 'react'
import { Helmet } from 'react-helmet-async'
import { CinematicHero } from '../../components/home/redesign/CinematicHero'
import { ImpactMetrics } from '../../components/home/redesign/ImpactMetrics'
import { CertificationHighlights } from '../../components/home/redesign/CertificationHighlights'
import { CinematicFocus } from '../../components/home/redesign/CinematicFocus'
import { ExplorationGrid } from '../../components/home/redesign/ExplorationGrid'

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Himanshu Salunke | Data Scientist & AI Engineer</title>
        <meta name="description" content="Building intelligent solutions with React, Python, and Machine Learning. Explore my projects, research, and technical writing." />
        <meta property="og:title" content="Himanshu Salunke | Data Scientist & AI Engineer" />
        <meta property="og:description" content="Building intelligent solutions with React, Python, and Machine Learning. Explore my projects, research, and technical writing." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://himanshu-salunke.vercel.app" />
        <meta property="og:image" content="https://himanshu-salunke.vercel.app/og-card.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Himanshu Salunke | Data Scientist & AI Engineer" />
        <meta name="twitter:description" content="Building intelligent solutions with React, Python, and Machine Learning. Explore my projects, research, and technical writing." />
        <meta name="twitter:image" content="https://himanshu-salunke.vercel.app/og-image.png" />

        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Himanshu Salunke",
            "jobTitle": "Aspiring Data Scientist",
            "description": "Aspiring Data Scientist specializing in React, TypeScript, Python, and cutting-edge AI technologies",
            "url": "https://himanshu-salunke.vercel.app",
            "sameAs": [
              "https://github.com/HimanshuSalunke",
              "https://www.linkedin.com/in/himanshuksalunke",
              "https://twitter.com/Wiser_0221"
            ],
            "knowsAbout": [
              "React",
              "TypeScript",
              "Python",
              "Machine Learning",
              "Artificial Intelligence",
              "Microsoft Fabric",
              "Apache Spark",
              "Web Development",
              "Full-Stack Development"
            ]
          })}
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
