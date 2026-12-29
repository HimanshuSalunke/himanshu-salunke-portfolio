import React from 'react'
import { PageSeo } from '../../components/seo/PageSeo'
import { CinematicDeveloper } from '../../components/developer/redesign/CinematicDeveloper'

const Developer: React.FC = () => {
  return (
    <>
      <PageSeo
        path="/developer"
        title="My Tech Stack - Himanshu Salunke"
        description="Explore my tech stack: Microsoft Fabric, Apache Spark, AI/ML tools, Web Architecture, and Developer Stats."
      />

      <CinematicDeveloper />
    </>
  )
}

export default Developer
