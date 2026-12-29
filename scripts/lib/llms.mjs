import { SITE_URL } from './content.mjs'

const bullets = (items) => items.map((item) => `- ${item}`).join('\n')
const section = (heading, ...parts) => [heading, ...parts.filter(Boolean)].join('\n\n')
const link = (path) => `${SITE_URL}${path === '/' ? '' : path}`

/** Pushes markdown headings down two levels, leaving fenced code untouched. */
function nestHeadings(markdown) {
  let inCode = false
  return markdown
    .split('\n')
    .map((line) => {
      if (/^\s*```/.test(line)) inCode = !inCode
      return !inCode && /^#{1,4} /.test(line) ? `##${line}` : line
    })
    .join('\n')
    .trim()
}

/** Short index in the llms.txt format: who this is and where everything lives. */
export function buildLlmsIndex({ live, projects, articles }) {
  const { profile, siteNavigation } = live

  return `# ${profile.fullName}

> ${profile.headline}. ${profile.summary}

Complete portfolio text in one file: ${SITE_URL}/llms-full.txt

## Pages

${bullets(Object.entries(siteNavigation).map(([path, about]) => `[${path === '/' ? 'Home' : path.slice(1)}](${link(path)}): ${about}`))}

## Projects

${bullets(projects.map((project) => `[${project.title}](${SITE_URL}/work/${project.slug}): ${project.summary}`))}

## Articles

${bullets(articles.map((article) => `[${article.title}](${article.link}): ${article.excerpt}`))}

## Contact and profiles

${bullets([
  `Email: ${profile.email}`,
  `[LinkedIn](${profile.linkedin})`,
  `[GitHub](${profile.github})`,
  `[Resume (PDF)](${profile.resumeDownload})`,
])}
`
}

/** The whole portfolio as one plain-text file. */
export function buildLlmsFull({ live, currentFocus, social, projects, articles }) {
  const { profile, services } = live
  const { payment } = services.booking

  const sections = [
    section(
      `# ${profile.fullName} - Full Portfolio`,
      `> ${profile.headline}. ${profile.summary}`,
      bullets([
        `Website: ${profile.portfolio}`,
        `Location: ${profile.location}`,
        `Availability: ${profile.availability}`,
        `Email: ${profile.email} (reply time: ${profile.responseTime.toLowerCase()})`,
        `LinkedIn: ${profile.linkedin} (${social.linkedin.followers} followers)`,
        `GitHub: ${profile.github}`,
        `Twitter: ${profile.twitter}`,
        `Resume (PDF): ${profile.resumeDownload}`,
        `Preparing for: ${profile.gateExam.target}, ${profile.gateExam.paper}`,
        `Totals: ${projects.length} portfolio projects, ${articles.length} articles, ${live.metrics.freelanceProjectsClaim} freelance client projects, ${live.metrics.clientSatisfactionClaim} client satisfaction`,
      ])
    ),
    section(
      '## Work experience',
      ...live.experience.map((job) =>
        section(
          `### ${job.title} - ${job.company}`,
          `${job.period} | ${job.location}`,
          job.description,
          `Stack: ${job.stack.join(', ')}`
        )
      ),
      ...live.consultantRoles.map((role) =>
        section(
          `### ${role.title}`,
          `${role.period} | ${role.status}`,
          role.description,
          `Focus: ${role.focus.join(', ')}`
        )
      )
    ),
    section(
      '## Education',
      bullets(live.education.map((e) => `${e.degree}, ${e.school} (${e.period}) - ${e.score}`))
    ),
    section(
      '## Certifications',
      bullets(
        live.credentials.map(
          (c) => `${c.name} - ${c.issuer}, ${c.date}. ${c.description} Verify: ${c.verificationUrl}`
        )
      )
    ),
    section(
      '## Achievements',
      bullets(live.achievements.map((a) => `${a.title} - ${a.event} (${a.year}, ${a.level}). ${a.description}`))
    ),
    section(
      '## Skills',
      ...Object.entries(live.skillCategories).map(([id, name]) =>
        section(
          `### ${name}`,
          live.skills
            .filter((skill) => skill.category === id)
            .map((skill) => `${skill.name} (${skill.level}%)`)
            .join(', ')
        )
      ),
      section(
        '### Tech stack by area',
        bullets(live.techStackGroups.map((group) => `${group.label}: ${group.items.join(', ')}`))
      )
    ),
    section(
      '## Current focus',
      bullets(currentFocus.map((f) => `${f.title} (${f.status}): ${f.description}`)),
      section('### Learning now', bullets(live.learningNow.map((l) => `${l.title}: ${l.description}`))),
      section(
        '### Short-term goals',
        bullets(live.shortTermGoals.map((g) => `${g.goal} - ${g.progress}% done, target: ${g.deadline}`))
      )
    ),
    section(
      '## Personal story and career journey',
      ...live.storyTimeline.map((entry) =>
        section(
          `### ${entry.title}`,
          `${entry.subtitle} | ${entry.period}`,
          entry.description,
          entry.detailedDescription
        )
      )
    ),
    section(
      '## Mission and values',
      live.mission.content,
      bullets(live.mission.goals),
      section('### Core values', bullets(live.values.map((v) => `${v.title}: ${v.description}`))),
      `"${live.closingQuote.text}" - ${live.closingQuote.attribution}`
    ),
    section(
      '## Interests',
      bullets(
        live.interests.flatMap(({ category, items }) =>
          items.map((item) => `${category} - ${item.name}: ${item.description}`)
        )
      )
    ),
    section(
      '## Services',
      `${services.pitch} ${services.availability}.`,
      ...services.capabilities.map((c) =>
        section(`### ${c.title} - ${c.subtitle}`, c.description, bullets(c.specs))
      ),
      section(
        '### Pricing',
        bullets(services.pricing.map((p) => `${p.name}: ${p.range}. ${p.desc} Includes: ${p.features.join(', ')}`))
      ),
      section(
        '### Process',
        services.process.map((step, i) => `${i + 1}. ${step.title}: ${step.desc}`).join('\n')
      ),
      section(
        '### Booking and payment',
        services.booking.howToBook,
        bullets([
          payment.advance,
          payment.completion,
          `Payment methods: ${payment.methods.join(', ')}`,
          ...payment.notes,
        ])
      )
    ),
    section(
      '## Projects',
      ...projects.map((project) =>
        section(
          `### ${project.title}`,
          bullets(
            [
              `Page: ${SITE_URL}/work/${project.slug}`,
              `Category: ${project.category}`,
              `Status: ${project.status}`,
              `Date: ${project.date}`,
              `Tech stack: ${project.techStack.join(', ')}`,
              project.metrics?.length &&
                `Key metrics: ${project.metrics.map((m) => `${m.label}: ${m.value}`).join('; ')}`,
              project.githubUrl && `Code: ${project.githubUrl}`,
              project.liveUrl && `Live demo: ${project.liveUrl}`,
            ].filter(Boolean)
          ),
          project.summary,
          nestHeadings(project.content)
        )
      )
    ),
    section(
      '## Articles',
      'Summaries only. The full text of each article is on LinkedIn.',
      bullets(
        articles.map(
          (a) => `${a.title} (${a.category}, ${a.date}, ${a.readTime} min read): ${a.excerpt} ${a.link}`
        )
      )
    ),
    section(
      '## How this website is built',
      bullets(
        live.portfolioSiteStack.map((l) => `${l.layer}: ${l.description} (${l.technologies.join(', ')})`)
      )
    ),
  ]

  return `${sections.join('\n\n')}\n`
}
