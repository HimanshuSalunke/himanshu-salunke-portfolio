import React from 'react'
import { Helmet } from 'react-helmet-async'
import { PageSeo } from '../../components/seo/PageSeo'
import { PERSON_SCHEMA } from '../../config/personSchema'
import { CinematicAbout } from '../../components/about/redesign/CinematicAbout'

const About: React.FC = () => {
  return (
    <>
      <PageSeo
        path="/about"
        title="About - Himanshu Salunke"
        description="Aspiring Data Scientist & ML Engineer. Discover my journey, skills, and projects."
      />
      <Helmet>
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(PERSON_SCHEMA)}
        </script>
      </Helmet>

      <CinematicAbout />
    </>
  )
}

export default About
