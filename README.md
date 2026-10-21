# Portfolio

**us the inspiration from the image reference for tailwind theme**
Molecular Dynamics Lab Website - Product Specification

1. Product Overview

The Molecular Dynamics Lab website is a comprehensive digital presence for a computational chemistry research group, designed to showcase cutting-edge protein-drug interaction research while attracting top graduate students and fostering collaborations. This site serves multiple audiences: prospective students evaluating graduate programs, fellow researchers seeking collaboration opportunities, funding agencies reviewing impact, and the broader scientific community following research outputs. Built with Vite, Shadcn UI, Tailwind CSS, and Framer Motion, this modern tech stack ensures fast performance, accessible design, and engaging interactions that reflect the innovative nature of the research while maintaining the professionalism expected in academic settings.

2. Key Features & Requirements

Home Page

Requirements:





Display compelling hero section with lab mission and research overview



Highlight 3-4 featured research projects with visual appeal



Show recent lab news and achievements in an accessible format



Present key statistics demonstrating lab impact and activity



Include prominent call-to-action for prospective graduate students



Provide quick navigation to all major site sections

Mock Data:





Hero Section:





Headline: "Advancing Drug Discovery Through Computational Innovation"



Subheadline: "The Molecular Dynamics Lab combines machine learning, molecular simulation, and structural biology to accelerate the development of life-saving therapeutics"



Lab Statistics:





12 Active Researchers



47 Publications (Last 5 Years)



5 Current Research Projects



$2.3M Active Funding



Featured Research:





AI-Driven Drug Discovery Platform: "Developing machine learning models to predict drug-target binding affinity with 94% accuracy"



Protein Misfolding Mechanisms: "Uncovering molecular pathways in Alzheimer's and Parkinson's diseases"



Cancer Therapeutic Targets: "Identifying novel protein interactions for precision oncology"



Recent News:





"Dr. Elena Martinez receives NSF CAREER Award - January 15, 2025"



"New Nature Communications paper on AI drug discovery - December 3, 2024"



"PhD student Maya Patel wins Best Poster at Biophysical Society Meeting - November 18, 2024"

Visual Requirements:





Hero section with full-width background using bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 and overlay pattern



Featured research cards in 3-column grid (grid-cols-1 md:grid-cols-3 gap-6) with bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow



Stats section with animated counters that trigger on scroll into viewport



News items in card format with dates and category badges



Framer Motion: Staggered fade-up animation for featured research cards (delay 0.1s between each), counter animations for statistics

Team Page

Requirements:





Feature Principal Investigator with expanded bio and research interests



Organize team members by role (Postdocs, PhD Students, Undergraduates)



Display professional headshots with hover effects revealing additional details



Include research interests, education, and contact information for each member



Show alumni section with their current positions



Provide filtering by research area or role



Allow clicking on team member cards to open detailed modal with full bio

Mock Data:





Principal Investigator:





Dr. Elena Martinez



Title: Associate Professor, Department of Chemistry & Biochemistry



Education: PhD Computational Chemistry (Stanford, 2015), BS Chemistry (MIT, 2009)



Research Interests: Machine learning for drug discovery, protein dynamics, molecular simulation methods



Contact: e.martinez@university.edu



Bio: "Dr. Martinez leads the Molecular Dynamics Lab with a focus on computational approaches to understand and predict protein-drug interactions. Her work has been recognized with the NSF CAREER Award and the ACS Division of Computers in Chemistry Young Investigator Award."



Postdoctoral Researchers:





Dr. James Chen (Machine Learning & Drug Discovery) - PhD UC Berkeley 2022



Dr. Sarah Williams (Molecular Simulation Methods) - PhD Cambridge 2023



PhD Students:





Alex Rivera (4th year) - Research: Protein folding mechanisms in neurodegenerative diseases



Maya Patel (3rd year) - Research: Drug binding kinetics and optimization



Jordan Kim (2nd year) - Research: Enzyme catalysis mechanisms



Priya Sharma (1st year) - Research: Antibody-antigen interactions



Undergraduate Researchers:





Sam Taylor (Senior, Chemistry) - Working on machine learning model development



Chris Anderson (Junior, Computer Science) - Building data pipeline infrastructure



Alumni:





Dr. Michael Zhang → Assistant Professor, University of Washington (2024)



Dr. Lisa Johnson → Senior Scientist, Pfizer (2023)



Dr. Ahmed Hassan → Postdoc, Max Planck Institute (2022)

Visual Requirements:





PI section: Full-width card with large headshot on left, bio on right (grid grid-cols-1 lg:grid-cols-3 gap-8, PI takes 1 column for image, 2 for content)



Team member grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6



Team cards: bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all with aspect-square image containers



Role section headers with text-2xl font-bold text-slate-900 mb-6 pb-2 border-b-2 border-teal-500



Hover effect on cards: Overlay with research interests appears with bg-gradient-to-t from-slate-900/90 to-transparent



Filter buttons: Shadcn Badge components with toggle states using bg-slate-200 text-slate-700 (inactive) and bg-teal-500 text-white (active)



Modal: Shadcn Dialog with expanded bio, publications, and contact details



Framer Motion: Cards scale to 1.02 on hover, staggered entrance animation when filtering, smooth modal fade-in

Research Page

Requirements:





Present research organized by thematic areas



Display current projects with detailed descriptions



Show project status (Active, Completed, In Planning)



List team members associated with each project



Include funding acknowledgments



Provide links to related publications



Show visual representations (diagrams, molecular structures, or conceptual graphics)

Mock Data:





Research Themes:





Computational Drug Discovery



Protein Dynamics & Folding



Molecular Simulation Methods



Machine Learning Applications



Current Projects:





AI-Driven Drug Discovery Platform





Status: Active



Duration: 2023-2026



Team: Dr. Martinez (PI), Dr. Chen (Lead), Maya Patel, Sam Taylor



Funding: NSF CAREER Award ($500,000)



Description: "Developing deep learning models to predict drug-target binding affinity, reducing the time and cost of early-stage drug discovery by 75%. Our platform has screened over 2 million compounds and identified 15 promising candidates currently in preclinical testing."



Publications: 3 papers published, 2 in preparation



Understanding Protein Misfolding in Neurodegenerative Diseases





Status: Active



Duration: 2022-2025



Team: Dr. Martinez (PI), Dr. Williams (Lead), Alex Rivera, Jordan Kim



Funding: NIH R01 ($1.2M)



Description: "Investigating the molecular mechanisms of protein aggregation in Alzheimer's and Parkinson's diseases using advanced molecular dynamics simulations. Our work has revealed novel intermediate states in the aggregation pathway that could serve as therapeutic targets."



Publications: 5 papers published, 1 under review



Novel Therapeutic Targets for Cancer Treatment





Status: Active



Duration: 2024-2027



Team: Dr. Martinez (PI), Maya Patel (Lead), Priya Sharma



Funding: American Cancer Society Research Grant ($400,000)



Description: "Identifying and validating novel protein-protein interactions in cancer signaling pathways. Using computational screening and experimental validation, we've discovered 3 new druggable targets currently being evaluated by pharmaceutical partners."



Publications: 2 papers published



Computational Methods for Antibody Design





Status: In Planning



Duration: 2025-2028



Team: Dr. Martinez (PI), Dr. Chen, Priya Sharma



Funding: Proposal submitted to DOE



Description: "Developing next-generation computational tools for rational antibody design, enabling faster and more effective therapeutic antibody development for infectious diseases and cancer immunotherapy."

Visual Requirements:





Hero section: Full-width banner with bg-gradient-to-r from-teal-500 to-slate-700 py-20 containing theme overview



Research themes: 4-column grid on desktop (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4) with icon and brief description cards



Project cards: 2-column grid (grid-cols-1 lg:grid-cols-2 gap-8) with bg-white rounded-xl p-8 shadow-md



Status badges: Shadcn Badge components - Active: bg-emerald-100 text-emerald-700 border-emerald-300, Completed: bg-slate-100 text-slate-700, In Planning: bg-amber-100 text-amber-700



Team member pills: inline-flex items-center px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm mr-2 mb-2



Section spacing: space-y-12 between major sections



Visual placeholder areas for molecular graphics: aspect-video bg-slate-100 rounded-lg mb-4 with subtle pattern



Framer Motion: Cards slide in from left/right alternating, hover lift effect with scale 1.01 and increased shadow

Publications Page

Requirements:





Display comprehensive list of all lab publications



Allow filtering by year, publication type, and author



Highlight lab members in author lists



Show citation metrics and impact



Provide direct links to papers (DOI, PubMed, arXiv)



Feature selected high-impact publications



Group publications by year with clear visual separation



Include search functionality

Mock Data:





Featured Publications:





"Deep Learning Approaches for Predicting Protein-Drug Binding Affinity" - Nature Communications, 2024



"Molecular Mechanisms of Amyloid-β Aggregation: Insights from Multi-Scale Simulations" - Journal of the American Chemical Society, 2023



"Machine Learning-Guided Drug Discovery: A Computational Framework" - Nature Reviews Drug Discovery, 2023



2024 Publications:





Chen, J., Patel, M., Martinez, E. "Deep Learning Approaches for Predicting Protein-Drug Binding Affinity." Nature Communications 15, 2847 (2024). DOI: 10.1038/s41467-024-xxxxx. Citations: 45



Rivera, A., Williams, S., Kim, J., Martinez, E. "Conformational Dynamics of α-Synuclein in Parkinson's Disease." Biophysical Journal 116(4), 823-834 (2024). Citations: 23



Sharma, P., Martinez, E. "Computational Identification of Cancer Drug Targets." ACS Chemical Biology 19(3), 445-456 (2024). Citations: 12



2023 Publications:





Martinez, E., Chen, J., Zhang, M. "Machine Learning-Guided Drug Discovery: A Computational Framework." Nature Reviews Drug Discovery 22, 687-702 (2023). Citations: 156



Williams, S., Rivera, A., Martinez, E. "Molecular Mechanisms of Amyloid-β Aggregation: Insights from Multi-Scale Simulations." Journal of the American Chemical Society 145(28), 15234-15245 (2023). Citations: 89



Patel, M., Hassan, A., Martinez, E. "Kinetic Analysis of Drug Binding to Membrane Proteins." PNAS 120(15), e2301234120 (2023). Citations: 67



Johnson, L., Martinez, E. "Advanced Sampling Methods for Protein Folding Studies." Journal of Chemical Theory and Computation 19(9), 2456-2468 (2023). Citations: 43

Visual Requirements:





Filter sidebar on desktop (left side, w-64 fixed), collapsible drawer on mobile



Filters using Shadcn Select and Checkbox components with space-y-4



Featured publications: Large cards in grid-cols-1 md:grid-cols-3 gap-6 with bg-gradient-to-br from-teal-50 to-slate-50 p-6 rounded-xl border-2 border-teal-200



Year headers: text-3xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-slate-200



Publication entries: bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow mb-3 border-l-4 border-teal-500



Lab member names in author lists: font-semibold text-teal-700 underline decoration-teal-300



Citation counts: Pill-style badge with bg-slate-100 text-slate-600 px-2 py-1 rounded-full text-xs



Links: Icons for DOI, PubMed, PDF using appropriate symbols with text-teal-600 hover:text-teal-700



Search bar: Shadcn Input component at top with w-full mb-6



Framer Motion: Publications fade in with stagger when filtering changes, smooth collapse/expand of year sections

Join Us Page

Requirements:





Communicate lab culture and values



List open positions with detailed descriptions



Explain application process step-by-step



Describe what makes a successful candidate



Showcase lab life and team dynamics



Provide resources for prospective students (housing, stipends, benefits)



Include testimonials from current lab members



FAQ section addressing common questions



Clear contact information and application deadlines

Mock Data:





Open Positions:





PhD Students (2 positions available)





Start Date: Fall 2025



Application Deadline: December 15, 2024



Requirements: Strong background in chemistry, physics, or computer science; programming experience (Python preferred); interest in computational research



What We Offer: $38,000 annual stipend, full tuition coverage, health insurance, conference travel support



Postdoctoral Researcher (1 position)





Start Date: Flexible (2025)



Application Deadline: Rolling



Requirements: PhD in computational chemistry, biophysics, or related field; experience with molecular dynamics simulations and/or machine learning; strong publication record



What We Offer: $65,000+ salary (NIH scale), benefits, research independence, mentorship opportunities



Undergraduate Researchers





Start Date: Rolling admissions



Requirements: Sophomore or above, good academic standing, willingness to commit 10-15 hours per week



What We Offer: Research experience, potential for co-authorship, preparation for graduate school



Application Process:





Step 1: Submit application through university graduate admissions portal



Step 2: Include statement of research interests (mention our lab specifically)



Step 3: Request 3 letters of recommendation



Step 4: Shortlisted candidates invited for virtual interviews (January-February)



Step 5: Admission decisions sent by March 15



Step 6: Prospective student visit days (March-April)



What We Look For:





Intellectual curiosity and passion for research



Strong analytical and problem-solving skills



Collaborative mindset and team player attitude



Effective communication (writing and presentation)



Programming proficiency or willingness to learn



Research experience (not required but beneficial)



Testimonials:





"The collaborative environment and access to cutting-edge computational resources have accelerated my research beyond what I imagined. Dr. Martinez's mentorship style balances independence with support perfectly." - Maya Patel, 3rd year PhD student



"I joined as an undergraduate with no programming experience. The lab provided patient training and now I'm contributing to projects that could impact drug development. It's incredibly rewarding." - Sam Taylor, Undergraduate researcher



"The interdisciplinary nature of the research meant I could apply my computer science background to real-world healthcare problems. I left with skills and publications that launched my industry career." - Dr. Lisa Johnson, Alumni



FAQ:





Q: Do I need prior computational research experience? A: Not necessarily. We value diverse backgrounds and provide training for motivated students.



Q: What programming languages should I know? A: Python is most common in our lab, but we'll teach you what you need.



Q: Can international students apply? A: Absolutely! We welcome applications from all qualified candidates.



Q: What's the typical time to graduation? A: PhD students typically graduate in 5-6 years.



Q: Are summer rotations available? A: Yes, we offer summer research opportunities for current students.

Visual Requirements:





Hero section: bg-gradient-to-r from-slate-800 to-teal-700 py-16 with lab culture statement and team photo placeholder



Position cards: grid-cols-1 lg:grid-cols-3 gap-6 layout with bg-white rounded-xl p-6 shadow-lg



Application process: Vertical timeline using connected circles (w-10 h-10 rounded-full bg-teal-500) with lines between them



Requirements and benefits: Two-column lists with checkmark icons (text-emerald-500) for bullet points



Testimonials: bg-slate-50 p-6 rounded-lg italic text-slate-700 border-l-4 border-teal-500 with author attribution



FAQ: Shadcn Accordion component with space-y-2 between items



Call-to-action section: bg-teal-500 text-white py-12 rounded-xl text-center with application button



Contact info: bg-white p-8 rounded-lg shadow-md with email, address, and office hours



Framer Motion: Timeline animates drawing lines as you scroll, testimonials slide in from sides, accordion smooth expand/collapse

News & Updates Page

Requirements:





Display recent lab news in reverse chronological order



Categorize updates (Publications, Awards, Presentations, Events, Announcements)



Include images or graphics where applicable



Allow filtering by category



Show date prominently for each update



Provide social sharing capabilities



Include an RSS feed option



Archive older news with pagination

Mock Data:





Recent Updates:





NSF CAREER Award (January 15, 2025) - Category: Awards "Dr. Elena Martinez has been awarded a prestigious NSF CAREER Award totaling $500,000 over five years. This funding will support the development of our AI-driven drug discovery platform and provide training opportunities for graduate students in computational chemistry and machine learning."



Nature Communications Publication (December 3, 2024) - Category: Publications "Our latest research on deep learning for protein-drug binding prediction has been published in Nature Communications. Lead author Dr. James Chen demonstrated 94% accuracy in predicting binding affinity, representing a major advance in computational drug screening. Read the paper →"



Best Poster Award at Biophysical Society (November 18, 2024) - Category: Awards "Congratulations to Maya Patel for winning Best Poster Award at the Biophysical Society Annual Meeting! Her work on drug binding kinetics received outstanding recognition from the computational biophysics community."



NIH Grant Renewal (October 22, 2024) - Category: Funding "Our NIH R01 grant on protein misfolding mechanisms has been renewed for an additional three years with $1.2M in funding. This allows us to expand our investigation of therapeutic targets for neurodegenerative diseases."



ACS Conference Presentation (September 8, 2024) - Category: Presentations "Dr. Martinez delivered a keynote address at the ACS Division of Computers in Chemistry symposium, discussing the integration of quantum mechanics and machine learning for drug discovery."



New Lab Members (August 15, 2024) - Category: Announcements "We're excited to welcome two new PhD students to the lab! Priya Sharma joins from MIT and will work on antibody design. Chris Anderson, our new undergraduate researcher from computer science, will help build our data infrastructure."



Summer Research Showcase (July 30, 2024) - Category: Events "Our undergraduate researchers presented their summer projects to the department. Sam Taylor's machine learning model development and Chris Anderson's pipeline infrastructure both received excellent feedback."

Visual Requirements:





Category filters at top: Shadcn Badge components in flex flex-wrap gap-2 mb-8 with toggle functionality



News items: bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow mb-6 border-l-4 with category-specific border colors (Awards: border-emerald-500, Publications: border-teal-500, Presentations: border-blue-500, Events: border-purple-500, Announcements: border-amber-500)



Date display: text-sm text-slate-500 font-semibold in top right corner of card



Category badge on each item: Matching the filter badge styles



Image placeholders: aspect-video rounded-lg mb-4 bg-slate-100 for news with photos



Read more links: text-teal-600 hover:text-teal-700 font-medium with arrow icon



Pagination: Shadcn Button components at bottom with flex justify-center gap-2 mt-12



Social share buttons: Icon buttons with text-slate-400 hover:text-slate-600



Framer Motion: News items fade and slide up with stagger on load and filter changes, smooth transitions when categories toggle

Navigation & Layout

Requirements:





Fixed header with logo and main navigation



Mobile-responsive hamburger menu



Footer with contact information and quick links



Breadcrumb navigation for deeper pages



Smooth scrolling between sections



Accessibility features (skip links, ARIA labels, keyboard navigation)



Loading states for content transitions

Mock Data:





Navigation Links: Home, Team, Research, Publications, Join Us, News, Contact



Footer:





Lab Address: Molecular Dynamics Lab, Department of Chemistry & Biochemistry, University Research Institute, 123 Science Drive, Research City, ST 12345



Phone: (555) 123-4567



Email: info@molecdynamicslab.edu



Office Hours: Monday-Friday, 9:00 AM - 5:00 PM



Social: Twitter, LinkedIn, GitHub, Google Scholar



Quick Links: Privacy Policy, Accessibility Statement, University Homepage



Copyright: © 2025 Molecular Dynamics Lab. All rights reserved.

Visual Requirements:





Header: fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-slate-200 z-50 py-4



Logo: Lab name in text-2xl font-bold text-slate-900 with molecular icon



Desktop nav: hidden md:flex gap-6 with text-slate-600 hover:text-teal-600 transition-colors



Active nav indicator: border-b-2 border-teal-500 on current page



Mobile menu: Shadcn Sheet component sliding from right with w-80 bg-white p-6



Footer: bg-slate-900 text-slate-300 py-12 with 4-column grid collapsing to 1 on mobile



Breadcrumbs: text-sm text-slate-500 with chevron separators



Skip to content link: sr-only focus:not-sr-only for accessibility



Framer Motion: Navigation underline slides to active page, mobile menu slides in with spring animation, page transitions fade with slight scale

3. Design System

Color Palette

Primary Colors:





Deep Slate: #1e293b (bg-slate-800, text-slate-800)



Medium Slate: #475569 (bg-slate-600, text-slate-600)



Light Slate: #cbd5e1 (bg-slate-300, text-slate-300)



Teal Accent: #14b8a6 (bg-teal-500, text-teal-500)



Dark Teal: #0d9488 (bg-teal-600, text-teal-600)



Light Teal: #5eead4 (bg-teal-300, text-teal-300)

Neutral Colors:





White: #ffffff (bg-white, text-white)



Slate 50: #f8fafc (bg-slate-50)



Slate 100: #f1f5f9 (bg-slate-100)



Slate 200: #e2e8f0 (bg-slate-200)



Slate 700: #334155 (text-slate-700)



Slate 900: #0f172a (bg-slate-900, text-slate-900)

Status Colors:





Success/Active: #10b981 (bg-emerald-500, text-emerald-500)



Success Light: #d1fae5 (bg-emerald-100)



Warning/In Progress: #f59e0b (bg-amber-500, text-amber-500)



Warning Light: #fef3c7 (bg-amber-100)



Info: #3b82f6 (bg-blue-500, text-blue-500)



Info Light: #dbeafe (bg-blue-100)



Error: #ef4444 (bg-red-500, text-red-500)

Category Colors (for news/updates):





Publications: Teal #14b8a6 (border-teal-500)



Awards: Emerald #10b981 (border-emerald-500)



Presentations: Blue #3b82f6 (border-blue-500)



Events: Purple #8b5cf6 (border-purple-500)



Announcements: Amber #f59e0b (border-amber-500)

Typography

Font Families:





Primary: Inter (font-sans)



Headings: Inter with tighter tracking (font-sans tracking-tight)



Mono (for code/data): JetBrains Mono (font-mono)

Font Sizes:





Extra Small: 0.75rem (text-xs) - Captions, labels



Small: 0.875rem (text-sm) - Secondary text, metadata



Base: 1rem (text-base) - Body text



Large: 1.125rem (text-lg) - Emphasized body text



Extra Large: 1.25rem (text-xl) - Small headings



2XL: 1.5rem (text-2xl) - Section subheadings



3XL: 1.875rem (text-3xl) - Section headings



4XL: 2.25rem (text-4xl) - Page titles



5XL: 3rem (text-5xl) - Hero headlines



6XL: 3.75rem (text-6xl) - Major hero headlines (desktop only)

Font Weights:





Regular: 400 (font-normal) - Body text



Medium: 500 (font-medium) - Emphasis, labels



Semibold: 600 (font-semibold) - Subheadings, important info



Bold: 700 (font-bold) - Headings, key information



Extrabold: 800 (font-extrabold) - Hero headlines

Line Heights:





Tight: 1.25 (leading-tight) - Headings, display text



Snug: 1.375 (leading-snug) - Subheadings



Normal: 1.5 (leading-normal) - Body text (default)



Relaxed: 1.625 (leading-relaxed) - Long-form content, research descriptions



Loose: 2 (leading-loose) - Spaced content

Letter Spacing:





Tighter: -0.05em (tracking-tighter) - Large headlines



Tight: -0.025em (tracking-tight) - Headlines



Normal: 0 (tracking-normal) - Body text



Wide: 0.025em (tracking-wide) - Small caps, labels



Wider: 0.05em (tracking-wider) - Uppercase headings

Core Components

Cards:





Base Card: White background (bg-white), rounded corners (rounded-lg or rounded-xl), subtle shadow (shadow-md), padding (p-6 or p-8), hover effect (hover:shadow-xl transition-shadow)



Team Member Card: Image container with aspect-square or aspect-[3/4], overlay on hover with research interests, clean typography



Research Project Card: Header with status badge, content section with description, footer with team member pills and link buttons



Publication Card: Compact design with left border for visual interest (border-l-4), structured layout for title/authors/journal/year, icon links aligned right



News Card: Date badge in top corner, category badge on left border, image placeholder at top if applicable, expandable content



Featured Card: Enhanced styling with gradient backgrounds (bg-gradient-to-br from-teal-50 to-slate-50), thicker borders, larger padding

Buttons:





Primary Button: Shadcn Button with bg-teal-500 hover:bg-teal-600 text-white styling, rounded (rounded-lg), medium padding (px-6 py-3)



Secondary Button: Outlined style with border-2 border-slate-300 hover:border-teal-500 text-slate-700 hover:text-teal-600



Text Button: No background, underline on hover, text-teal-600 hover:text-teal-700 underline-offset-4



Icon Button: Square or circular with centered icon, minimal padding (p-2), hover background (hover:bg-slate-100)



Large CTA Button: Enhanced primary button with text-lg px-8 py-4, potentially with icon

Badges:





Status Badges: Shadcn Badge with color-coded backgrounds (Active: bg-emerald-100 text-emerald-700, In Planning: bg-amber-100 text-amber-700, Completed: bg-slate-100 text-slate-700)



Category Badges: Pill-shaped with rounded-full px-3 py-1 text-xs font-medium, category-specific colors



Count Badges: Small circular badges for numbers (bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full)

Lists:





Publication List: Structured entries with consistent formatting, alternating subtle backgrounds optional, clear hierarchy for title > authors > journal > metadata



Team List: Grid-based layout adapting from 1-4 columns based on viewport, consistent card heights where possible



Timeline List: Vertical timeline with connecting lines, circular markers for events, alternating left/right content on desktop



Bullet Lists: Custom styled bullets using before: pseudo-elements with checkmark icons for features/requirements

Forms & Inputs:





Search Bar: Shadcn Input with icon prefix, full width in container, border-slate-200 focus:border-teal-500 focus:ring-teal-500



Filter Controls: Shadcn Select components with clear labels, grouped logically, reset button for clearing all filters



Checkbox Groups: Shadcn Checkbox with label, organized in columns if many options



Contact Form: Clean layout with labels above inputs, validation states, submit button aligned right

Navigation:





Header Navigation: Horizontal list on desktop, hamburger menu on mobile, active state with underline or background highlight



Footer Navigation: Multi-column layout on desktop (About, Quick Links, Contact, Follow Us), single column on mobile



Breadcrumbs: Text-based with separator icons, last item not clickable, text-sm for compact look



Pagination: Number buttons with prev/next, current page highlighted with bg-teal-500 text-white, others with bg-white text-slate-700 hover:bg-slate-50

Modals & Overlays:





Bio Modal: Shadcn Dialog with photo on left, detailed info on right, close button in top-right corner, smooth backdrop fade



Image Gallery: Full-screen overlay with navigation arrows, thumbnail strip at bottom, zoom capability



Confirmation Dialogs: Centered modal with icon, heading, message, and action buttons

Loading States:





Skeleton Screens: Animated gradient placeholders matching content structure using animate-pulse and gradient backgrounds



Spinner: Circular spinner with border-4 border-teal-500 border-t-transparent rounded-full animate-spin



Progress Indicators: Thin bar at top of page for page transitions

Animation Specifications (Framer Motion)

Page Transitions:





Fade in/out with slight scale change (0.95 to 1)



Duration: 0.3s



Easing: ease-in-out



Implementation: Wrap page content in motion.div with initial={{ opacity: 0, scale: 0.95 }}, animate={{ opacity: 1, scale: 1 }}

Scroll Animations:





Fade Up: Elements fade in and move up 20px as they enter viewport





Initial: { opacity: 0, y: 20 }



Animate: { opacity: 1, y: 0 }



Transition: { duration: 0.5, ease: 'easeOut' }



Stagger Children: Parent container animates children with 0.1s delay between each





staggerChildren: 0.1



delayChildren: 0.2



Parallax Hero: Background moves slower than foreground creating depth





Use scroll-based animation with y offset based on scroll position

Hover Effects:





Card Lift: Scale to 1.02 and increase shadow





whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}



Button Press: Scale to 0.98 on press





whileTap={{ scale: 0.98 }}



Image Zoom: Slight scale increase within container





Overflow hidden on container, scale 1.05 on hover



Color Shift: Smooth transition between colors





Use Tailwind transitions, Framer not needed for simple color changes

State Transitions:





Filter Changes: Fade out current content, fade in new (0.2s each)



Accordion Expand: Smooth height animation with spring physics





transition={{ type: 'spring', stiffness: 300, damping: 30 }}



Modal Open: Scale from 0.9 to 1 with backdrop fade





initial={{ scale: 0.9, opacity: 0 }}



animate={{ scale: 1, opacity: 1 }}

Loading Animations:





Counter Animation: Numbers count up from 0 to target value





Use motion.div with custom animation hook for incrementing numbers



Progress Bar: Width animates from 0 to percentage





animate={{ width: ${percentage}% }}



Skeleton Pulse: Continuous subtle fade in/out





animate={{ opacity: [0.5, 1, 0.5] }}, repeat: Infinity

Entrance Animations:





Hero Elements: Stagger text lines, buttons, and images





Headline: fade up (delay 0.2s)



Subheadline: fade up (delay 0.4s)



CTA buttons: fade up (delay 0.6s)



Grid Items: Stagger based on index





custom prop with index, delay = index * 0.1



Timeline: Lines draw from top to bottom as you scroll





Use pathLength animation for SVG lines

Responsive Design Principles

Breakpoints (Tailwind defaults):





Mobile: < 640px (sm)



Tablet: 640px - 1023px (md to lg)



Desktop: 1024px+ (lg to xl)



Wide Desktop: 1280px+ (xl)

Layout Grid Adaptations:





Hero Sections:





Mobile: Single column, text-center, smaller padding (py-12)



Tablet: Single column, text-center, medium padding (py-16)



Desktop: Two column (text left, image right), larger padding (py-20)



Team Grid:





Mobile: 1 column (grid-cols-1)



Tablet: 2 columns (sm:grid-cols-2)



Desktop: 3-4 columns (lg:grid-cols-3 xl:grid-cols-4)



Research Projects:





Mobile: 1 column (grid-cols-1)



Desktop: 2 columns (lg:grid-cols-2)



Publication Filters:





Mobile: Collapsible drawer or accordion at top



Desktop: Fixed sidebar on left (w-64)

Typography Scaling:





Hero headlines: text-3xl sm:text-4xl lg:text-5xl xl:text-6xl



Section headings: text-2xl sm:text-3xl lg:text-4xl



Body text: Remains at text-base but line-height adjusts (leading-relaxed on desktop)



Mobile: Tighter line heights for compact reading

Navigation Behavior:





Mobile: Hamburger menu icon reveals full-height Sheet drawer with vertical navigation



Tablet: Horizontal navigation may start wrapping or use dropdown for secondary items



Desktop: Full horizontal navigation with hover states

Component Adaptations:





Cards: Maintain padding on mobile but reduce gap between cards



Modals: Full-screen on mobile, centered with max-width on desktop



Tables: Horizontal scroll on mobile, or transform to card view



Images: Full width on mobile with aspect ratio preservation, constrained width on desktop

Content Priority:





Mobile-first approach: Essential information displayed first



Progressive enhancement: Add detail and context as screen size increases



Hide or collapse secondary content on mobile (e.g., extended bios, detailed descriptions)

Touch vs. Mouse:





Larger tap targets on mobile (min 44x44px)



Hover states only active on devices with hover capability



Swipe gestures for carousels on touch devices



Click interactions optimized for touch (no reliance on precise positioning)

Performance Considerations:





Lazy load images below the fold



Reduce animation complexity on mobile



Defer loading of off-screen content



Optimize image sizes for different viewports (use srcset)



Code splitting by route to minimize initial bundle size

Accessibility Requirements

Semantic HTML:





Proper heading hierarchy (h1, h2, h3 in order)



Meaningful link text (not "click here")



Lists use ul/ol elements



Forms with proper label/input association

ARIA Labels:





Landmark regions (header, nav, main, footer)



Button purposes clearly labeled



Dynamic content changes announced



Hidden content properly marked with aria-hidden

Keyboard Navigation:





All interactive elements reachable via Tab



Logical tab order maintained



Focus indicators visible (focus:ring-2 focus:ring-teal-500 focus:ring-offset-2)



Skip to main content link at top



Modal traps focus within dialog

Color Contrast:





Text meets WCAG AA standards (4.5:1 for normal text, 3:1 for large)



Interactive elements have clear visual states



Don't rely solely on color to convey information



Status indicators use icons + color

Screen Reader Support:





Alt text for all meaningful images



Empty alt for decorative images



Proper table headers



Form validation errors announced



Loading states announced

Motion & Animation:





Respect prefers-reduced-motion media query



Provide option to disable animations



Ensure content accessible without animation



Avoid flashing content (seizure risk)

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://yattibtumaini.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d5552313-3ff7-4d00-b351-dee7ce4be3e0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
