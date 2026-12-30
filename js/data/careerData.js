import bgPort from '../../Assets/Background.png';
import imgOffice from '../../Assets/office-collaboration.jpg';
import imgMeeting from '../../Assets/team-meeting.jpg';
import imgOps from '../../Assets/logistics-operations.jpg';
import imgTrade from '../../Assets/international-trade.jpg';

export const COMPANY_EMAIL = 'hansaiocean@gmail.com';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'why-hansai', label: 'Why Hansai', href: '#why-hansai' },
  { id: 'departments', label: 'Departments', href: '#departments' },
  { id: 'open-positions', label: 'Open Positions', href: '#open-positions' },
  { id: 'career-process', label: 'Career Process', href: '#career-process' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const WHY_HANSAI_CARDS = [
  {
    id: 'global-exposure',
    icon: 'Globe2',
    title: 'Global Exposure',
    description:
      'Work in an international environment and gain experience across global markets.',
  },
  {
    id: 'career-growth',
    icon: 'TrendingUp',
    title: 'Career Growth',
    description:
      'Develop your skills through real projects, responsibility, and continuous learning.',
  },
  {
    id: 'professional-environment',
    icon: 'ShieldCheck',
    title: 'Professional Environment',
    description:
      'Work with a collaborative team that values professionalism, integrity, and accountability.',
  },
  {
    id: 'industry-experience',
    icon: 'Ship',
    title: 'Industry Experience',
    description:
      'Build your career in shipping, logistics, freight forwarding, and international trade.',
  },
  {
    id: 'international-network',
    icon: 'Network',
    title: 'International Network',
    description:
      'Connect with clients, partners, and professionals from different countries.',
  },
  {
    id: 'meaningful-impact',
    icon: 'Anchor',
    title: 'Meaningful Impact',
    description:
      'Be part of a team that keeps global trade and supply chains moving.',
  },
];

export const DEPARTMENTS = [
  {
    id: 'Sales & Business Development',
    icon: 'Briefcase',
    description:
      'Drive commercial growth by building strategic trade partnerships and expanding client portfolios globally.',
    focusAreas: [
      'Client acquisition',
      'Business development',
      'Customer relationship',
      'International market development',
    ],
  },
  {
    id: 'Operations & Logistics',
    icon: 'PackageCheck',
    description:
      'Orchestrate seamless cargo movement, port coordination, and reliable end-to-end delivery schedules.',
    focusAreas: [
      'Shipment coordination',
      'Cargo handling',
      'Logistics operations',
      'Delivery management',
    ],
  },
  {
    id: 'Export & Import',
    icon: 'FileCheck2',
    description:
      'Manage cross-border documentation, customs compliance, and international trade regulations accurately.',
    focusAreas: [
      'Export documentation',
      'Import coordination',
      'Customs documentation',
      'International trade processes',
    ],
  },
  {
    id: 'Customer Service',
    icon: 'Headset',
    description:
      'Deliver responsive client communication, proactive shipment tracking, and timely operational support.',
    focusAreas: [
      'Customer communication',
      'Shipment updates',
      'Problem solving',
      'Client support',
    ],
  },
  {
    id: 'Finance & Accounting',
    icon: 'Calculator',
    description:
      'Maintain financial precision across international billing, settlements, audits, and reporting.',
    focusAreas: [
      'Financial administration',
      'Invoicing',
      'Payment monitoring',
      'Financial reporting',
    ],
  },
  {
    id: 'Human Resources',
    icon: 'Users',
    description:
      'Cultivate high-performing teams through strategic talent acquisition, training, and people culture.',
    focusAreas: [
      'Recruitment',
      'Employee development',
      'Training',
      'Company culture',
    ],
  },
  {
    id: 'Marketing & Communications',
    icon: 'Megaphone',
    description:
      'Strengthen our global corporate presence through strategic digital campaigns and brand storytelling.',
    focusAreas: [
      'Digital marketing',
      'Social media',
      'Brand development',
      'Corporate communication',
    ],
  },
  {
    id: 'Information Technology',
    icon: 'Laptop',
    description:
      'Build resilient internal platforms, digital freight workflows, and modern enterprise infrastructure.',
    focusAreas: [
      'Internal systems',
      'Website development',
      'Digital transformation',
      'IT support',
    ],
  },
];

export const JOBS = [
  {
    id: 'sales-executive',
    title: 'Sales Executive',
    department: 'Sales & Business Development',
    location: 'Jakarta, Indonesia',
    employmentType: 'Full Time',
    experience: '1–3 Years',
    description:
      "Responsible for developing new business opportunities, maintaining client relationships, and supporting the company's sales growth.",
    responsibilities: [
      'Identify and acquire new commercial accounts across freight forwarding, ocean freight, and integrated logistics services.',
      'Build and nurture long-term relationships with importers, exporters, manufacturers, and global trade partners.',
      'Prepare competitive freight quotations, service proposals, and tender submissions in collaboration with pricing and operations teams.',
      'Monitor market trends, trade lane demand, and competitor positioning to uncover regional growth opportunities.',
      'Achieve quarterly revenue and shipment volume targets while maintaining accurate CRM pipeline records.',
    ],
    requirements: [
      "Bachelor's degree in Business Administration, International Trade, Maritime Management, or a related field.",
      '1–3 years of B2B sales experience in shipping, freight forwarding, NVOCC, or international logistics.',
      'Strong negotiation, presentation, and consultative selling skills.',
      'Fluency in English and Bahasa Indonesia, both written and spoken.',
      'Familiarity with Incoterms, ocean/air freight workflows, and commercial trade terminology.',
    ],
    preferredQualifications: [
      'Existing network of corporate shippers, exporters, or supply chain decision-makers.',
      'Experience managing key enterprise accounts across Southeast Asia and East Asia trade lanes.',
      'Proficiency in CRM systems and structured sales forecasting.',
    ],
    whatWeOffer: [
      'Competitive base salary complemented by performance-based commercial incentives.',
      'Direct exposure to international clients, carriers, and cross-border trade lanes.',
      'Structured career progression into Senior Account Management or Business Development leadership.',
      'Comprehensive health insurance and annual professional development support.',
    ],
  },
  {
    id: 'logistics-operations-staff',
    title: 'Logistics Operations Staff',
    department: 'Operations & Logistics',
    location: 'Jakarta, Indonesia',
    employmentType: 'Full Time',
    experience: '1–2 Years',
    description:
      'Coordinate daily shipment activities, communicate with partners, and ensure smooth logistics operations.',
    responsibilities: [
      'Coordinate end-to-end FCL and LCL shipment bookings with shipping lines, trucking vendors, and warehouse operators.',
      'Monitor container pick-up, port gate-in, vessel departure, and final cargo delivery milestones.',
      'Verify operational manifests, shipping instructions, and carrier confirmations to prevent delays.',
      'Resolve day-to-day operational exceptions quickly in partnership with internal teams and external vendors.',
      'Maintain accurate operational logs, vendor job costing, and shipment status records in internal systems.',
    ],
    requirements: [
      'Diploma or Bachelor’s degree in Logistics, Transportation Management, Supply Chain, or a related discipline.',
      '1–2 years of hands-on experience in shipping operations, freight forwarding, or port logistics.',
      'Strong attention to detail, time management, and ability to coordinate multiple active shipments.',
      'Good command of English for daily written correspondence with overseas agents and carriers.',
      'Proficiency in Microsoft Excel and logistics operational software.',
    ],
    preferredQualifications: [
      'Experience working directly with Tanjung Priok port terminal workflows and inland haulage.',
      'Knowledge of hazardous cargo handling guidelines or specialized container equipment (reefer, flat rack).',
    ],
    whatWeOffer: [
      'Collaborative operations environment working closely with international port and carrier networks.',
      'Continuous operational training in global maritime logistics and supply chain execution.',
      'Competitive compensation package with health coverage and performance recognition.',
      'Clear pathway toward Operations Supervisor and Trade Lane Manager roles.',
    ],
  },
  {
    id: 'export-import-staff',
    title: 'Export Import Staff',
    department: 'Export & Import',
    location: 'Jakarta, Indonesia',
    employmentType: 'Full Time',
    experience: '1–2 Years',
    description:
      'Handle export-import documentation, shipment coordination, and communication with international partners.',
    responsibilities: [
      'Prepare, verify, and process core trade documents including Bill of Lading (B/L), Commercial Invoice, Packing List, PEB, and PIB.',
      'Coordinate customs clearance schedules with licensed customs brokers and regulatory authorities.',
      'Audit HS codes, certificates of origin, and compliance permits to ensure zero customs holds.',
      'Communicate shipment documentation milestones with overseas agents, shippers, and consignees.',
      'Archive trade compliance documentation systematically according to audit and statutory standards.',
    ],
    requirements: [
      "Bachelor's degree in International Trade, Customs Administration, Logistics, or equivalent.",
      '1–2 years of proven experience handling export-import documentation and customs procedures.',
      'Solid understanding of Indonesian customs regulations (CEISA, PEB/PIB) and international trade compliance.',
      'High accuracy under tight vessel cut-off schedules.',
      'Strong written and verbal English communication skills.',
    ],
    preferredQualifications: [
      'PPJK (Customs Brokerage) certification or formal customs compliance training.',
      'Experience handling Letters of Credit (L/C) and trade finance documentation.',
    ],
    whatWeOffer: [
      'Deep specialization in international trade compliance and cross-border logistics.',
      'Support for industry certifications and regulatory workshops.',
      'Supportive corporate culture with transparent performance reviews and growth opportunities.',
      'Comprehensive employee benefits and medical coverage.',
    ],
  },
  {
    id: 'customer-service-executive',
    title: 'Customer Service Executive',
    department: 'Customer Service',
    location: 'Jakarta, Indonesia',
    employmentType: 'Full Time',
    experience: '1–3 Years',
    description:
      'Support customers throughout the shipment process and provide accurate and timely shipment information.',
    responsibilities: [
      'Serve as the dedicated point of contact for assigned key accounts from booking confirmation through cargo release.',
      'Provide proactive, accurate shipment tracking updates, vessel schedule notices, and arrival advisories.',
      'Coordinate closely with Operations, Export-Import, and Finance teams to resolve client inquiries swiftly.',
      'Address schedule changes, documentation amendments, or transit exceptions with clarity and professionalism.',
      'Maintain high service-level standards and foster strong client retention across every touchpoint.',
    ],
    requirements: [
      "Bachelor's degree in Communications, International Business, Logistics, or a related field.",
      '1–3 years of customer service experience within shipping lines, freight forwarding, or supply chain companies.',
      'Exceptional interpersonal, written, and verbal communication skills in English and Bahasa Indonesia.',
      'Calm, solution-oriented mindset when handling time-sensitive logistics inquiries.',
      'Organized multitasking capability across email, tracking portals, and ERP tools.',
    ],
    preferredQualifications: [
      'Experience handling international B2B accounts in ocean or air freight.',
      'Familiarity with detention, demurrage, and Bill of Lading release procedures.',
    ],
    whatWeOffer: [
      'Central role interacting directly with global clients and internal trade specialists.',
      'Structured onboarding, mentorship, and client communication workshops.',
      'Competitive salary, medical benefits, and performance bonuses.',
      'Opportunities to advance into Key Account Management or Customer Experience Leadership.',
    ],
  },
  {
    id: 'finance-accounting-staff',
    title: 'Finance & Accounting Staff',
    department: 'Finance & Accounting',
    location: 'Jakarta, Indonesia',
    employmentType: 'Full Time',
    experience: '1–2 Years',
    description:
      'Support financial administration, invoicing, payment monitoring, and accounting activities.',
    responsibilities: [
      'Generate and verify customer invoices, debit/credit notes, and carrier settlement records accurately.',
      'Monitor accounts receivable aging, follow up on client collections, and reconcile incoming payments.',
      'Process vendor and overseas agent payables while validating supporting operational job files.',
      'Assist in monthly financial closing, multi-currency reconciliation, and tax compliance reporting.',
      'Maintain organized financial records for internal controls and annual external audits.',
    ],
    requirements: [
      "Bachelor's degree in Accounting, Finance, or Economics.",
      '1–2 years of experience in accounting, billing, or corporate finance.',
      'Strong command of accounting principles, tax regulations (PPN/PPh), and multi-currency transactions.',
      'Advanced proficiency in Microsoft Excel and familiarity with ERP accounting software.',
      'High integrity, analytical rigor, and attention to numerical accuracy.',
    ],
    preferredQualifications: [
      'Prior finance or billing experience in shipping, logistics, or freight forwarding.',
      'Brevet A & B tax certification.',
    ],
    whatWeOffer: [
      'Exposure to multi-currency international trade finance and global agent settlements.',
      'Structured professional growth within a transparent corporate finance team.',
      'Competitive compensation, health insurance, and annual bonus structure.',
      'Support for continuing accounting and tax certifications.',
    ],
  },
  {
    id: 'digital-marketing-specialist',
    title: 'Digital Marketing Specialist',
    department: 'Marketing & Communications',
    location: 'Jakarta, Indonesia',
    employmentType: 'Full Time',
    experience: '1–3 Years',
    description:
      'Develop digital campaigns, social media content, and communication strategies to strengthen the Hansai brand.',
    responsibilities: [
      'Plan and execute B2B digital marketing campaigns across LinkedIn, Instagram, search, and corporate email channels.',
      'Create compelling industry content highlighting Hansai trade corridors, logistics capabilities, and employer brand.',
      'Manage website content updates, SEO performance, and inbound commercial lead capture.',
      'Coordinate corporate announcements, client newsletters, and international trade exhibition materials.',
      'Track campaign analytics, engagement metrics, and conversion performance to refine digital strategy.',
    ],
    requirements: [
      "Bachelor's degree in Marketing, Communications, Business, or Visual Communication.",
      '1–3 years of digital marketing experience, ideally in B2B, logistics, maritime, or corporate services.',
      'Strong English copywriting skills and an eye for clean corporate visual standards.',
      'Hands-on proficiency with LinkedIn Campaign Manager, Google Analytics, SEO fundamentals, and content tools.',
      'Ability to translate complex logistics services into clear, persuasive messaging.',
    ],
    preferredQualifications: [
      'Experience producing B2B thought-leadership content for supply chain or industrial audiences.',
      'Basic familiarity with Adobe Creative Suite or Figma for corporate collateral.',
    ],
    whatWeOffer: [
      'Creative ownership in shaping the international brand voice of a growing shipping line.',
      'Cross-functional collaboration with commercial leadership and regional teams.',
      'Competitive salary, comprehensive health coverage, and learning stipends.',
      'Hybrid-friendly flexibility for collaborative studio and corporate work.',
    ],
  },
  {
    id: 'hr-talent-specialist',
    title: 'Human Resources Specialist',
    department: 'Human Resources',
    location: 'Jakarta, Indonesia',
    employmentType: 'Full Time',
    experience: '1–3 Years',
    description:
      'Lead end-to-end talent acquisition, onboarding programs, and employee development initiatives across Hansai departments.',
    responsibilities: [
      'Manage full-cycle recruitment across operations, commercial, export-import, and corporate functions.',
      'Design structured onboarding experiences that connect new hires with company culture and compliance standards.',
      'Coordinate annual training calendars, leadership workshops, and technical shipping competency programs.',
      'Support performance appraisal cycles, employee engagement initiatives, and HR administration.',
      'Partner with department heads to forecast workforce needs and strengthen talent retention.',
    ],
    requirements: [
      "Bachelor's degree in Human Resources, Psychology, Management, or a related field.",
      '1–3 years of HR generalist or talent acquisition experience in a corporate environment.',
      'Strong interviewing, stakeholder communication, and organizational skills.',
      'Sound knowledge of Indonesian labor regulations and HR best practices.',
      'Fluency in Bahasa Indonesia and professional English.',
    ],
    preferredQualifications: [
      'Experience recruiting for logistics, maritime, or supply chain roles.',
      'Familiarity with modern HRIS platforms and competency-based assessment frameworks.',
    ],
    whatWeOffer: [
      'Direct influence in shaping talent strategy and workplace culture across the organization.',
      'Collaborative leadership access and continuous HR leadership development.',
      'Competitive remuneration and comprehensive medical benefits.',
    ],
  },
  {
    id: 'it-systems-specialist',
    title: 'IT Systems & Web Support Specialist',
    department: 'Information Technology',
    location: 'Jakarta, Indonesia',
    employmentType: 'Full Time',
    experience: '1–3 Years',
    description:
      'Maintain internal enterprise systems, support web platforms, and drive digital workflow reliability across operations.',
    responsibilities: [
      'Administer and troubleshoot internal ERP, shipment tracking, and corporate communication systems.',
      'Support front-end and back-end enhancements for Hansai internal portals and public web properties.',
      'Provide timely Tier-1 and Tier-2 technical support for Jakarta headquarters and port-office teams.',
      'Enforce cybersecurity hygiene, backup integrity, and access governance across company workstations.',
      'Collaborate with operations and finance teams to automate repetitive reporting workflows.',
    ],
    requirements: [
      "Bachelor's degree in Computer Science, Information Systems, or Information Technology.",
      '1–3 years of experience in IT support, systems administration, or enterprise web maintenance.',
      'Working knowledge of modern web technologies (HTML, CSS, JavaScript), REST APIs, and relational databases.',
      'Strong troubleshooting mindset and clear communication with non-technical colleagues.',
      'Understanding of network fundamentals, cloud workspaces, and endpoint security.',
    ],
    preferredQualifications: [
      'Experience supporting logistics, ERP, or EDI integrations.',
      'Familiarity with React, Node.js, or automated workflow tooling.',
    ],
    whatWeOffer: [
      'Opportunity to modernize real-world maritime and freight technology infrastructure.',
      'Support for technical certifications and cloud engineering growth.',
      'Competitive salary package and full health benefits.',
    ],
  },
  {
    id: 'port-operations-coordinator',
    title: 'Port & Vessel Operations Coordinator',
    department: 'Operations & Logistics',
    location: 'Surabaya, Indonesia',
    employmentType: 'Full Time',
    experience: '2–4 Years',
    description:
      'Oversee terminal coordination, container turnaround, and vessel husbandry activities at our East Java hub.',
    responsibilities: [
      'Coordinate vessel berthing windows, terminal gate movements, and container loading/discharge supervision.',
      'Liaise directly with port authorities, stevedoring teams, and depot operators to uphold schedule integrity.',
      'Track container equipment inventory, repair estimates, and turnaround efficiency.',
      'Prepare accurate port call reports and operational KPI summaries for regional management.',
    ],
    requirements: [
      "Bachelor's degree in Maritime Studies, Port Management, or Supply Chain Logistics.",
      '2–4 years of field experience in port terminal, shipping agency, or liner operations.',
      'Strong command of terminal operating procedures and maritime safety standards.',
      'Proficiency in English and Bahasa Indonesia.',
    ],
    preferredQualifications: [
      'Established working familiarity with Tanjung Perak terminal workflows.',
      'Experience managing container depot coordination and equipment control.',
    ],
    whatWeOffer: [
      'Key operational leadership role at one of Indonesia’s primary maritime gateways.',
      'Competitive salary, operational allowances, and full medical insurance.',
      'Long-term growth within regional liner and port operations.',
    ],
  },
  {
    id: 'international-trade-associate',
    title: 'International Trade & Freight Associate',
    department: 'Export & Import',
    location: 'Jakarta, Indonesia',
    employmentType: 'Contract',
    experience: '0–1 Years',
    description:
      'Structured entry-level pathway supporting export-import documentation, shipment tracking, and international partner coordination.',
    responsibilities: [
      'Assist senior export-import specialists in preparing shipping instructions, packing lists, and draft Bills of Lading.',
      'Update shipment milestone logs and coordinate routine document exchanges with clients and agents.',
      'Learn customs compliance workflows, Incoterms application, and global freight documentation standards.',
      'Support cross-departmental coordination between Customer Service and Operations.',
    ],
    requirements: [
      'Recent graduate or final-year candidate with a Bachelor’s degree in International Business, Logistics, or Economics.',
      '0–1 year of experience; internship experience in shipping or trade is a plus.',
      'Strong attention to detail, eagerness to learn, and solid written English.',
      'Proficiency in Microsoft Office / Google Workspace.',
    ],
    preferredQualifications: [
      'Academic coursework or certification in international trade or supply chain management.',
      'Demonstrated leadership in university organizations or case competitions.',
    ],
    whatWeOffer: [
      'Dedicated mentorship from experienced shipping and customs professionals.',
      'Hands-on foundation in global freight forwarding and cross-border commerce.',
      'Strong conversion pathway to permanent full-time roles upon performance review.',
    ],
  },
];

export const CAREER_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Application',
    description:
      'Submit your application for the position that matches your skills and interests.',
  },
  {
    step: '02',
    title: 'Application Review',
    description:
      'Our recruitment team reviews your qualifications and experience.',
  },
  {
    step: '03',
    title: 'Interview',
    description:
      'Meet our team and learn more about the role and Hansai.',
  },
  {
    step: '04',
    title: 'Assessment',
    description:
      'Complete an assessment relevant to the position when required.',
  },
  {
    step: '05',
    title: 'Join Hansai',
    description:
      'Start your journey and grow with the Hansai team.',
  },
];

export const LIFE_BENEFITS = [
  {
    icon: 'Rocket',
    title: 'Professional Growth',
    description: 'Clear advancement paths backed by real operational responsibility.',
  },
  {
    icon: 'BookOpen',
    title: 'Learning & Development',
    description: 'Ongoing industry training in maritime trade, customs, and leadership.',
  },
  {
    icon: 'Users',
    title: 'Collaborative Environment',
    description: 'Open, supportive teams across operations, commercial, and corporate desks.',
  },
  {
    icon: 'Globe',
    title: 'International Exposure',
    description: 'Daily collaboration with global carriers, ports, and overseas partners.',
  },
  {
    icon: 'Compass',
    title: 'Career Opportunities',
    description: 'Cross-functional mobility as Hansai expands across international corridors.',
  },
  {
    icon: 'Award',
    title: 'Team Culture',
    description: 'Respectful, high-accountability culture celebrating shared milestones.',
  },
];

export const LIFE_GALLERY = [
  {
    id: 'office',
    src: imgOffice,
    alt: 'Hansai Shipping Line specialists reviewing international shipping routes in modern harbor-view office',
    tag: 'Global Trade Hub',
    caption: 'Modern Harbor-View Workspace & Route Planning',
    span: 'lg:col-span-7 lg:row-span-2',
    heightClass: 'h-72 sm:h-80 lg:h-[420px]',
  },
  {
    id: 'meeting',
    src: imgMeeting,
    alt: 'International business team collaborating during a strategy meeting',
    tag: 'Team Collaboration',
    caption: 'Cross-Border Strategy & Client Alignment',
    span: 'lg:col-span-5',
    heightClass: 'h-60 lg:h-[202px]',
  },
  {
    id: 'ops',
    src: imgOps,
    alt: 'Logistics operations coordinator inspecting container terminal activities',
    tag: 'Logistics Operations',
    caption: 'On-Ground Port & Container Terminal Execution',
    span: 'lg:col-span-5',
    heightClass: 'h-60 lg:h-[202px]',
  },
  {
    id: 'trade',
    src: imgTrade,
    alt: 'Aerial view of deep-water container port and neatly aligned shipping containers',
    tag: 'International Trade',
    caption: 'Connecting Container Networks Across Major Ports',
    span: 'lg:col-span-6',
    heightClass: 'h-64 lg:h-64',
  },
  {
    id: 'vessel',
    src: bgPort,
    alt: 'Hansai Shipping Line container vessel berthed beneath port gantry cranes at sunset',
    tag: 'Maritime Fleet',
    caption: 'Hansai Vessel Operations & Global Freight Corridors',
    span: 'lg:col-span-6',
    heightClass: 'h-64 lg:h-64',
  },
];

export const EMPLOYEE_VALUES = [
  {
    id: 'integrity',
    number: '01',
    icon: 'Scale',
    title: 'Integrity',
    description: 'We build trust through honesty and accountability.',
  },
  {
    id: 'excellence',
    number: '02',
    icon: 'Sparkles',
    title: 'Excellence',
    description: 'We continuously improve the way we work and serve our clients.',
  },
  {
    id: 'collaboration',
    number: '03',
    icon: 'Handshake',
    title: 'Collaboration',
    description: 'We believe great results come from strong teamwork.',
  },
  {
    id: 'growth',
    number: '04',
    icon: 'Sprout',
    title: 'Growth',
    description: 'We encourage continuous learning and professional development.',
  },
  {
    id: 'global-mindset',
    number: '05',
    icon: 'Globe2',
    title: 'Global Mindset',
    description: 'We think beyond borders and embrace international perspectives.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'available-positions',
    question: 'What positions are currently available?',
    answer:
      'We are actively recruiting across Sales & Business Development, Operations & Logistics, Export & Import, Customer Service, Finance & Accounting, Human Resources, Marketing & Communications, and Information Technology. You can browse every open role and filter by department or location in the Open Positions section above.',
  },
  {
    id: 'fresh-graduates',
    question: 'Can fresh graduates apply?',
    answer:
      'Yes. We welcome driven fresh graduates who demonstrate strong analytical thinking, communication skills, and enthusiasm for international shipping and logistics. Roles such as our International Trade & Freight Associate and selected entry-level operations positions are specifically structured with mentorship and hands-on training.',
  },
  {
    id: 'recruitment-process',
    question: 'What is the recruitment process?',
    answer:
      'Our recruitment process follows five transparent stages: online application submission, qualification screening by our HR team, interviews with HR and hiring managers, a role-specific practical assessment where applicable, and the final offer to join Hansai Shipping Line.',
  },
  {
    id: 'location',
    question: 'Where is Hansai Shipping Line located?',
    answer:
      'Our primary corporate headquarters and main operations hub are located in Jakarta, Indonesia, with port operations coverage extending to key maritime gateways including Surabaya. Each job listing specifies the primary work location for that role.',
  },
  {
    id: 'multiple-positions',
    question: 'Can I apply for multiple positions?',
    answer:
      'Yes, you may apply for more than one opening if your skills and background genuinely match the requirements of each role. However, we encourage focusing on the one or two positions that align most closely with your long-term career goals.',
  },
  {
    id: 'application-status',
    question: 'How will I know the status of my application?',
    answer:
      'Once you submit your application, you will receive an immediate confirmation. Our talent acquisition team reviews every submission carefully and contacts shortlisted candidates via email or phone within 5 to 10 business days regarding next steps.',
  },
];
