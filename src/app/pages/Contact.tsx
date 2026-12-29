import React from 'react'
import { PageSeo } from '../../components/seo/PageSeo'
import { CinematicContact } from '../../components/contact/redesign/CinematicContact'

const Contact: React.FC = () => {
  return (
    <>
      <PageSeo
        path="/contact"
        title="Contact - Himanshu Salunke"
        description="Let's build something amazing together. Get in touch for project inquiries or collaboration."
      />

      <CinematicContact />
    </>
  )
}

export default Contact

