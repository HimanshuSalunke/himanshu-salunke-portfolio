/**
 * schema.org data shared by the Home and About pages.
 * Kept small on purpose; personSchema.test.ts checks it against live-content.json.
 */
export const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Himanshu Salunke',
  alternateName: 'Himanshu Kishor Salunke',
  jobTitle: 'Junior Backend Developer',
  worksFor: {
    '@type': 'Organization',
    name: 'GrubPac Technologies',
  },
  description:
    'Junior Backend Developer and aspiring Data Scientist & ML Engineer. Builds custom AI systems, data pipelines, and scalable backend APIs.',
  url: 'https://himanshu-salunke.vercel.app',
  sameAs: [
    'https://github.com/HimanshuSalunke',
    'https://www.linkedin.com/in/himanshuksalunke',
    'https://twitter.com/Wiser_0221',
  ],
  knowsAbout: [
    'Python',
    'Machine Learning',
    'Artificial Intelligence',
    'Data Engineering',
    'Microsoft Fabric',
    'Apache Spark',
    'Node.js',
    'TypeScript',
    'React',
    'PostgreSQL',
    'AWS Cloud',
    'Web Development',
    'Full-Stack Development',
  ],
}
