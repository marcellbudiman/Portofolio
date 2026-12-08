import { useState } from 'react'

const About = ({ darkMode }) => {
  const coreSkills = [
    'Database Management',
    'Query Optimization',
    'API Development',
    'Data Automation',
    'Magento 2',
    'SEO',
  ]

  const programmingLanguages = [
    'Python',
    'PHP',
    'Java',
    'SQL',
    'JavaScript',
    'HTML',
    'CSS',
  ]

  const frameworksAndDatabases = [
    'Django',
    'Magento 2',
    'PostgreSQL',
    'Oracle Database',
    'PL/SQL',
  ]

  const experiences = [
    {
      title: 'B2B Web E-Commerce Operations',
      company: 'PT Lautan Luas Tbk',
      period: 'Apr 2026 – Present',
      detail: [
        'Managed B2B customer account administration and platform configurations within Magento 2 to ensure data accuracy and completeness.',
        'Monitored and maintained data synchronization between Magento 2 and SAP ERP to ensure seamless order, inventory, and customer data integration.',
        'Executed UI adjustments, regular Quality Assurance (QA) testing, and operational/performance reporting to enhance user experience and site reliability.',
        'Managed technical SEO configurations and Google Search Console integration to improve search engine visibility and indexing performance.',
      ],
    },
    {
      title: 'Backend Developer',
      company: 'PT Pharos Indonesia',
      period: 'Jan 2025 – Jan 2026',
      detail: [
        'Designed and implemented scalable relational database models for high-volume data, performing SQL query optimization to maximize system efficiency.',
        'Built automated data-processing workflows to minimize manual intervention and accelerate operational turnaround.',
        'Developed and maintained backend APIs and services using Object-Oriented Programming (OOP) principles for long-term scalability and maintainability.',
        'Conducted root-cause troubleshooting and debugging across backend services to ensure production stability.',
      ],
    },
    {
      title: 'Lab Instructor',
      company: 'Tarumanagara University',
      period: 'Feb 2024 – Dec 2024',
      subjects: 'Object-Based Programming · Oracle DBA · Web Development · Database Design & Management · Applied Statistics',
      detail: [
        'Object-Based Programming (Java): Guided students in building Java backend data-processing logic integrated with HTML, CSS, and JavaScript UIs.',
        'Oracle Database Administrator: Instructed students on installing, configuring, and administering Oracle Databases on Linux using SQL.',
        'Web Development (PHP): Taught foundational full-stack web development connecting PHP backends and databases with HTML and CSS frontends.',
        'Database Design & Management (PL/SQL): Assisted in teaching relational database modeling, normalization, and PL/SQL programming.',
        'Applied Statistics: Supported coursework on data processing, statistical inference, and quantitative analysis.',
      ],
    },
  ]

  const organizations = [
    {
      title: 'I/O Festival, BEM FTI Tarumanagara University',
      role: 'Support & Logistics Division',
      period: '2024',
      detail: 'Collaborated with cross-functional committees to procure, prepare, and manage technical and logistical equipment throughout the event.',
    },
    {
      title: 'New Student Admission, BEM Tarumanagara University',
      role: 'Event Division',
      period: '2023',
      detail: 'Planned and coordinated event schedules and on-site execution to ensure smooth program delivery.',
    },
  ]

  const stats = [
    { value: '2+', label: 'Years Experience' },
  ]

  const theme = {
    bg: darkMode ? 'bg-gray-900' : 'bg-gray-50',
    card: darkMode ? 'bg-gray-800/60' : 'bg-white/80',
    border: darkMode ? 'border-gray-700' : 'border-orange-100',
    cardBorder: darkMode ? 'border-gray-700' : 'border-gray-100',
    textPrimary: darkMode ? 'text-white' : 'text-gray-900',
    textSecondary: darkMode ? 'text-gray-300' : 'text-gray-600',
    textMuted: darkMode ? 'text-gray-400' : 'text-gray-500',
    statBg: darkMode ? 'bg-gray-700/60' : 'bg-orange-50',
    tag: darkMode ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' : 'bg-orange-100 text-orange-600',
    expCard: darkMode ? 'bg-gray-800/60 border-gray-700' : 'bg-white border-gray-100',
    timelineLine: darkMode ? 'bg-gray-700' : 'bg-orange-100',
    typeBadge: darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-500',
  }

  return (
    <section
      id="about"
      className={`min-h-screen overflow-hidden flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 ${theme.bg}`}
    >
      <div className="max-w-6xl w-full">

        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className={`text-sm font-semibold tracking-widest uppercase ${theme.textMuted}`}>
            Get to know me
          </span>
          <h2 className={`text-4xl sm:text-5xl font-bold mt-2 ${theme.textPrimary}`}>
            About <span className="text-orange-500">Me</span>
          </h2>
          <div className="flex justify-center mt-4">
            <div className="h-1 w-12 rounded-full bg-orange-500" />
            <div className="h-1 w-4 rounded-full bg-amber-400 ml-1" />
            <div className="h-1 w-2 rounded-full bg-orange-300 ml-1" />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-6" data-aos="fade-left" data-aos-delay="200">

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {['Information Systems', 'Backend Developer', 'B2B E-Commerce Operations', 'Database & Automation'].map((tag) => (
              <span key={tag} className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.tag}`}>
                {tag}
              </span>
            ))}
          </div>

          {/* Bio */}
          <div>
            <h3 className={`text-2xl sm:text-3xl font-bold mb-3 ${theme.textPrimary}`}>
              Marcell Budiman
            </h3>
            <p className={`leading-relaxed ${theme.textSecondary}`}>
              Information Systems graduate from Tarumanagara University (GPA 3.90/4.00) with a strong interest in{' '}
              <span className="text-orange-500 font-medium">database management</span>, query optimization, automation,
              and managing high-volume data.
            </p>
            <p className={`leading-relaxed mt-3 ${theme.textSecondary}`}>
              Currently working in <span className="text-orange-500 font-medium">B2B Web E-Commerce Operations</span> at
              PT Lautan Luas Tbk, handling Magento 2, SAP ERP data integration, and SEO. Previously worked as a{' '}
              <span className="text-orange-500 font-medium">Backend Developer</span> Intern at PT Pharos Indonesia and as a
              Lab Instructor for 5 subjects at Tarumanagara University.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className={`rounded-2xl p-4 text-center ${theme.statBg} border ${theme.border}`}>
                <p className="text-2xl font-bold text-orange-500">{stat.value}</p>
                <p className={`text-xs mt-1 ${theme.textMuted}`}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Core Skills */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-3 ${theme.textMuted}`}>Core Skills</h4>
            <div className="flex flex-wrap gap-2">
              {coreSkills.map((skill, i) => (
                <span key={skill} data-aos="fade-left" data-aos-delay={300 + i * 60}
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${darkMode ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' : 'bg-orange-100 text-orange-600'}`}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Programming Languages */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-3 ${theme.textMuted}`}>Programming Languages</h4>
            <div className="flex flex-wrap gap-2">
              {programmingLanguages.map((lang, i) => (
                <span key={lang} data-aos="fade-left" data-aos-delay={400 + i * 60}
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${darkMode ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'bg-cyan-100 text-cyan-700'}`}>
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Frameworks & Databases */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-3 ${theme.textMuted}`}>Frameworks &amp; Databases</h4>
            <div className="flex flex-wrap gap-2">
              {frameworksAndDatabases.map((item, i) => (
                <span key={item} data-aos="fade-left" data-aos-delay={450 + i * 60}
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${darkMode ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-amber-100 text-amber-700'}`}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-6 ${theme.textMuted}`}>Experience</h4>

            <div className="relative">
              {/* vertical line */}
              <div className={`absolute left-4 top-0 bottom-0 w-px ${theme.timelineLine}`} />

              <div className="flex flex-col gap-6">
                {experiences.map((exp, i) => (
                  <div key={i} className="relative pl-12" data-aos="fade-up" data-aos-delay={i * 100}>

                    {/* dot */}
                    <div className="absolute left-0 top-5 w-8 h-8 rounded-full bg-orange-500/10 border-2 border-orange-500 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                    </div>

                    {/* card */}
                    <div className={`rounded-2xl border p-5 ${theme.expCard} shadow-sm`}>
                      {/* header */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <div>
                          <p className={`font-bold text-base ${theme.textPrimary}`}>{exp.title}</p>
                          <p className="text-orange-500 text-sm font-medium">{exp.company}</p>
                          {exp.subjects && (
                            <p className={`text-xs mt-0.5 italic ${theme.textMuted}`}>{exp.subjects}</p>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${theme.typeBadge}`}>
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      {/* divider */}
                      <div className={`my-3 h-px ${theme.timelineLine}`} />

                      {/* bullet points */}
                      <ul className="flex flex-col gap-1.5">
                        {exp.detail.map((d, j) => (
                          <li key={j} className="flex items-start gap-2">
                            <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-orange-400" />
                            <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>{d}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-4 ${theme.textMuted}`}>Education</h4>
            <div className={`rounded-2xl border p-5 ${theme.expCard} shadow-sm`} data-aos="fade-up">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                <div>
                  <p className={`font-bold text-base ${theme.textPrimary}`}>Tarumanagara University</p>
                  <p className="text-orange-500 text-sm font-medium">Bachelor of Information Systems</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${theme.typeBadge}`}>
                  2022 – 2025
                </span>
              </div>
              <div className={`my-3 h-px ${theme.timelineLine}`} />
              <ul className="flex flex-col gap-1.5">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-orange-400" />
                  <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>
                    <strong className={theme.textPrimary}>GPA:</strong> 3.90 / 4.00
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-orange-400" />
                  <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>
                    <strong className={theme.textPrimary}>Undergraduate Thesis:</strong> Itinerary Recommendation System using Particle Swarm Optimization (PSO) Algorithm.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          {/* Organizational & Event Experience */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-4 ${theme.textMuted}`}>
              Organizational &amp; Event Experience
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {organizations.map((org, i) => (
                <div key={i} className={`rounded-2xl border p-5 ${theme.expCard} shadow-sm`} data-aos="fade-up" data-aos-delay={i * 100}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <div>
                      <p className={`font-bold text-sm ${theme.textPrimary}`}>{org.title}</p>
                      <p className="text-orange-500 text-xs font-medium">{org.role}</p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${theme.typeBadge}`}>
                      {org.period}
                    </span>
                  </div>
                  <div className={`my-3 h-px ${theme.timelineLine}`} />
                  <p className={`text-xs leading-relaxed ${theme.textSecondary}`}>{org.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex gap-3 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 rounded-full font-semibold text-sm
              bg-linear-to-r from-orange-500 to-amber-500 text-white
              hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </a>
            <a
              href="#project"
              className={`inline-flex items-center px-6 py-3 rounded-full font-semibold text-sm
              border-2 border-orange-500 transition-all duration-300 hover:scale-105
              ${darkMode ? 'text-orange-400 hover:bg-orange-500 hover:text-white' : 'text-orange-500 hover:bg-orange-500 hover:text-white'}`}
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About