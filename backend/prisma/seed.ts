import 'dotenv/config';
import { PrismaClient, SkillWorld, ProjectWorld, ExperienceType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding My Digital Universe database with verified portfolio data...');

  // 1. Seed Profile (only verified information provided by Abhishek Mutthalkar)
  await prisma.profile.upsert({
    where: { id: 'primary' },
    update: {},
    create: {
      id: 'primary',
      fullName: 'Abhishek Mutthalkar',
      title: 'Full Stack Developer | Data Analyst',
      tagline: 'Turning Ideas into Digital Experiences and Data into Insights.',
      aboutText:
        'I am a BCA student with a strong interest in Full Stack Development and Data Analytics. I enjoy building useful web applications, working with databases, exploring datasets, and transforming raw information into meaningful insights.',
      aboutSecondary:
        'My focus is on continuous learning, practical projects, and developing solutions to real-world problems.',
      technicalInterests: [
        'Full Stack Web Development',
        'Relational & NoSQL Databases',
        'Data Cleaning & Exploratory Analysis',
        'Interactive Dashboards & BI',
        'Cross-Platform Mobile Development',
      ],
      professionalGoals:
        'To build reliable, scalable software products and empower decision-making through clear, accurate data analysis.',
      availabilityStatus: 'Open to Internships & Collaborations',
      isAvailable: true,
      college: 'G. H. Raisoni SkillTech University',
      degree: 'Bachelor of Computer Applications (BCA)',
      sgpa: '9.96',
      cgpa: '9.50',
      // Unprovided fields stay null until configured via Admin Dashboard
      email: null,
      phone: null,
      location: null,
      linkedinUrl: null,
      githubUrl: null,
      githubUsername: process.env.GITHUB_USERNAME || null,
      avatarUrl: null,
      resumeUrl: null,
    },
  });

  // 2. Seed Full Stack Development Skills (no invented proficiency percentages)
  const fullStackSkills: Array<{ name: string; category: string; description: string; sortOrder: number }> = [
    { name: 'HTML', category: 'Frontend', description: 'Semantic markup and accessible document structure.', sortOrder: 1 },
    { name: 'CSS', category: 'Frontend', description: 'Responsive layouts, Flexbox, Grid, and modern styling.', sortOrder: 2 },
    { name: 'JavaScript', category: 'Frontend', description: 'Interactive client-side logic and DOM engineering.', sortOrder: 3 },
    { name: 'Python', category: 'Backend', description: 'Server-side programming, scripting, and application logic.', sortOrder: 4 },
    { name: 'Django', category: 'Backend', description: 'Full-featured Python web framework for rapid, secure development.', sortOrder: 5 },
    { name: 'Flutter', category: 'Mobile', description: 'Cross-platform mobile UI toolkit.', sortOrder: 6 },
    { name: 'Dart', category: 'Mobile', description: 'Client-optimized language powering Flutter applications.', sortOrder: 7 },
    { name: 'PostgreSQL', category: 'Database', description: 'Relational data modeling, queries, and transactional integrity.', sortOrder: 8 },
    { name: 'MySQL', category: 'Database', description: 'Structured relational database management.', sortOrder: 9 },
    { name: 'MongoDB', category: 'Database', description: 'Document-oriented NoSQL storage for flexible schemas.', sortOrder: 10 },
    { name: 'Git and GitHub', category: 'Tooling', description: 'Version control, branching workflows, and collaborative repositories.', sortOrder: 11 },
  ];

  // 3. Seed Data Analytics Skills (no invented proficiency percentages)
  const dataAnalyticsSkills: Array<{ name: string; category: string; description: string; sortOrder: number }> = [
    { name: 'Microsoft Excel', category: 'Tools & BI', description: 'Spreadsheets, formulas, pivot tables, and structured reporting.', sortOrder: 1 },
    { name: 'Power BI', category: 'Tools & BI', description: 'Interactive business intelligence dashboards and visual storytelling.', sortOrder: 2 },
    { name: 'Tableau', category: 'Tools & BI', description: 'Visual analytics and exploratory dashboarding.', sortOrder: 3 },
    { name: 'Python', category: 'Programming', description: 'Data exploration, preprocessing, and analytical workflows.', sortOrder: 4 },
    { name: 'SQL', category: 'Querying', description: 'Extracting, joining, filtering, and aggregating relational datasets.', sortOrder: 5 },
    { name: 'Data Cleaning', category: 'Methodology', description: 'Handling missing values, inconsistencies, and data preparation.', sortOrder: 6 },
    { name: 'Data Visualization', category: 'Methodology', description: 'Communicating patterns and insights through clear visual charts.', sortOrder: 7 },
    { name: 'Dashboard Development', category: 'Reporting', description: 'Designing decision-ready KPI views and analytical interfaces.', sortOrder: 8 },
    { name: 'Data Analysis', category: 'Methodology', description: 'Transforming raw datasets into structured, actionable insights.', sortOrder: 9 },
  ];

  const createdSkills = new Map<string, string>();

  for (const s of fullStackSkills) {
    const record = await prisma.skill.upsert({
      where: { name_world: { name: s.name, world: SkillWorld.FULL_STACK } },
      update: { category: s.category, description: s.description, sortOrder: s.sortOrder },
      create: { ...s, world: SkillWorld.FULL_STACK },
    });
    createdSkills.set(`FS:${s.name}`, record.id);
  }

  for (const s of dataAnalyticsSkills) {
    const record = await prisma.skill.upsert({
      where: { name_world: { name: s.name, world: SkillWorld.DATA_ANALYTICS } },
      update: { category: s.category, description: s.description, sortOrder: s.sortOrder },
      create: { ...s, world: SkillWorld.DATA_ANALYTICS },
    });
    createdSkills.set(`DA:${s.name}`, record.id);
  }

  // 4. Seed Verified Projects (only FreelanceHub & MITAOE Campus Navigator; no invented URLs or fake features)
  const freelanceSkillIds = ['FS:Django', 'FS:Python', 'FS:PostgreSQL', 'DA:Data Analysis']
    .map((k) => createdSkills.get(k))
    .filter((id): id is string => Boolean(id));

  await prisma.project.upsert({
    where: { slug: 'freelancehub' },
    update: {},
    create: {
      slug: 'freelancehub',
      title: 'FreelanceHub',
      subtitle: 'Freelancing Marketplace & Business Intelligence Platform',
      description:
        'A freelancing marketplace and business intelligence platform built using Django, Python and PostgreSQL.',
      longDescription:
        'FreelanceHub combines full-stack marketplace architecture with business intelligence capabilities, powered by Django, Python, and PostgreSQL. Additional screenshots, detailed features, and repository links can be updated directly from the Admin Dashboard.',
      world: ProjectWorld.HYBRID,
      featured: true,
      status: 'Featured',
      technologies: ['Django', 'Python', 'PostgreSQL'],
      features: [],
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      sortOrder: 1,
      skills: {
        connect: freelanceSkillIds.map((id) => ({ id })),
      },
    },
  });

  const campusSkillIds = ['FS:HTML', 'FS:CSS', 'FS:JavaScript']
    .map((k) => createdSkills.get(k))
    .filter((id): id is string => Boolean(id));

  await prisma.project.upsert({
    where: { slug: 'mitaoe-campus-navigator' },
    update: {},
    create: {
      slug: 'mitaoe-campus-navigator',
      title: 'MITAOE Campus Navigator',
      subtitle: 'Smart Campus Navigation Website',
      description:
        'A smart campus navigation website that helps students and visitors locate classrooms, laboratories, buildings and campus facilities.',
      longDescription:
        'MITAOE Campus Navigator is designed to make navigating classrooms, laboratories, buildings, and campus facilities clear and intuitive for students and visitors. Live demo links, repository URLs, and additional screenshots can be attached via the Admin Dashboard.',
      world: ProjectWorld.FULL_STACK,
      featured: true,
      status: 'Featured',
      technologies: ['Web Application', 'Campus Navigation'],
      features: [
        'Locate classrooms, laboratories, buildings, and campus facilities',
        'Designed for students and campus visitors',
      ],
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      sortOrder: 2,
      skills: {
        connect: campusSkillIds.map((id) => ({ id })),
      },
    },
  });

  // 5. Seed Verified Forage Virtual Job Simulation (clearly separated from work experience / internships)
  const existingExp = await prisma.experience.count();
  if (existingExp === 0) {
    await prisma.experience.create({
      data: {
        title: 'Introduction to Data for Decision Makers',
        organization: 'BCG (via Forage)',
        type: ExperienceType.VIRTUAL_SIMULATION,
        description:
          'Completed the Forage virtual job simulation focused on using data to support structured decision making.',
        highlights: [],
        sortOrder: 1,
      },
    });
  }

  // 6. Seed Verified Education
  const existingEdu = await prisma.education.count();
  if (existingEdu === 0) {
    await prisma.education.create({
      data: {
        degree: 'Bachelor of Computer Applications (BCA)',
        institution: 'G. H. Raisoni SkillTech University',
        fieldOfStudy: 'Computer Applications',
        score: 'CGPA: 9.50 | SGPA: 9.96',
        description:
          'Focused on Full Stack Development, databases, programming fundamentals, and Data Analytics.',
        highlights: [
          'Current SGPA: 9.96',
          'Overall CGPA: 9.50',
        ],
        sortOrder: 1,
      },
    });
  }

  // 6b. Seed Verified Certification / Completed Forage Simulation (no invented dates or URLs)
  const existingCert = await prisma.certification.count();
  if (existingCert === 0) {
    await prisma.certification.create({
      data: {
        title: 'BCG – Introduction to Data for Decision Makers',
        issuer: 'BCG (via Forage)',
        category: 'Data Analytics',
        description:
          'Verified completed Forage job simulation focused on leveraging data for structured business decision making.',
        issueDate: null,
        credentialId: null,
        credentialUrl: null,
        isApproved: true,
        sortOrder: 1,
      },
    });
  }

  // 7. Bootstrap Admin User from environment variables only
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME?.trim() || 'Abhishek Mutthalkar';

  if (adminEmail && adminPassword) {
    if (adminPassword.length < 8) {
      throw new Error('ADMIN_PASSWORD must be at least 8 characters long.');
    }
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: { name: adminName, passwordHash },
      create: { email: adminEmail, name: adminName, passwordHash },
    });
    console.log(`Admin user configured for: ${adminEmail}`);
  } else {
    console.log('Skipping AdminUser seed: set ADMIN_EMAIL and ADMIN_PASSWORD in .env to create the admin account.');
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
