export const publications = [
  {
    id: 'rural-healthcare-access',
    title: 'Social Determinants of Rural Healthcare Access in Atlantic Canada',
    domain: 'health',
    year: 2024,
    methodology: 'Multivariate Regression',
    abstract: 'This study examines the correlation between social capital indices and healthcare access in rural Atlantic Canada, revealing that highly networked communities experience 34% shorter average wait times for specialized care, independent of localized funding levels.',
    authors: ['Dr. James Okafor', 'Sarah MacDonald'],
    citation: 'Okafor, J., MacDonald, S. (2024). Social Determinants of Rural Healthcare Access in Atlantic Canada. SCRI Journal of Health Sociology, 12(4), 112-128.'
  },
  {
    id: 'agricultural-water-usage',
    title: 'Agricultural Water Usage Patterns and Groundwater Depletion Across Prairie Provinces',
    domain: 'agriculture',
    domainSecondary: 'environment',
    year: 2023,
    methodology: 'Longitudinal Cohort',
    abstract: 'Analyzing 15 years of agricultural census data against hydrogeological surveys to map the socioeconomic drivers of unsustainable groundwater extraction in Saskatchewan and Alberta.',
    authors: ['Dr. Pierre Tremblay', 'Dr. Mei Lin'],
    citation: 'Tremblay, P., Lin, M. (2023). Agricultural Water Usage Patterns. Prairie Research Review, 8(2), 45-62.'
  },
  {
    id: 'social-capital-network-density',
    title: 'Measuring Community Social Capital Through Network Density Indices',
    domain: 'society',
    year: 2024,
    methodology: 'Mixed Methods',
    abstract: 'A novel framework for quantifying the "invisible weave" of community trust, demonstrating how network density acts as a buffer against localized economic shocks in single-industry towns.',
    authors: ['Dr. Amara Singh', 'Ravi Patel'],
    citation: 'Singh, A., Patel, R. (2024). Measuring Community Social Capital. Canadian Journal of Sociology, 49(1), 18-35.'
  },
  {
    id: 'food-security-income-disparities',
    title: 'Food Security and Urban-Rural Income Disparities: A National Survey Analysis',
    domain: 'society',
    domainSecondary: 'agriculture',
    year: 2023,
    methodology: 'Cross-sectional Survey',
    abstract: 'Exploring the paradox of high food insecurity in primary agricultural regions compared to urban centers, mapped against median household incomes and local supply chain structures.',
    authors: ['Sarah MacDonald', 'Dr. Pierre Tremblay'],
    citation: 'MacDonald, S., Tremblay, P. (2023). Food Security and Urban-Rural Income Disparities. Food Policy Studies, 15(3), 201-218.'
  },
  {
    id: 'climate-adaptation-indigenous',
    title: 'Climate Adaptation Strategies in Indigenous-Led Land Management',
    domain: 'environment',
    year: 2024,
    methodology: 'Qualitative + GIS',
    abstract: 'A comprehensive review mapping traditional ecological knowledge systems against current climate adaptation frameworks in Northern British Columbia and Yukon.',
    authors: ['Dr. Pierre Tremblay'],
    citation: 'Tremblay, P. (2024). Climate Adaptation Strategies in Indigenous-Led Land Management. Northern Environmental Research, 22(1), 55-80.'
  }
];

export const insights = [
  {
    slug: 'measuring-social-capital',
    title: 'Why We Measure Social Capital Differently from Traditional Economic Surveys',
    domain: 'society',
    date: '2024-05-14',
    author: 'Dr. Amara Singh',
    excerpt: 'Traditional economics looks at what people have. We look at who people know, and how those connections function as a shadow economy during crises.'
  },
  {
    slug: 'rural-mental-health-agriculture',
    title: 'The Hidden Connectivity Between Rural Mental Health and Agricultural Stress',
    domain: 'health',
    date: '2024-04-02',
    author: 'Dr. James Okafor',
    excerpt: 'Crop yields don\'t just affect the market; they are directly correlated to community mental health metrics in prairie towns.'
  },
  {
    slug: 'environmental-data-gap',
    title: 'Canada\'s Environmental Data Gap: What We Still Don\'t Know',
    domain: 'environment',
    date: '2024-03-10',
    author: 'SCRI Research Team',
    excerpt: 'Despite widespread reporting, micro-level environmental data in Northern communities remains remarkably sparse, preventing targeted policy interventions.'
  }
];

export const team = [
  {
    name: 'Dr. Amara Singh',
    role: 'Executive Director',
    credentials: 'PhD Sociology (U of T)',
    bio: 'Pioneering researcher in network sociology with 20 years of experience mapping community resilience.'
  },
  {
    name: 'Dr. James Okafor',
    role: 'Lead Researcher Health & Society',
    credentials: 'PhD Epidemiology (McGill)',
    bio: 'Specializes in the social determinants of health and rural healthcare access inequities.'
  },
  {
    name: 'Dr. Mei Lin',
    role: 'Director of Data Science',
    credentials: 'PhD Statistics (UBC)',
    bio: 'Architect of SCRI\'s proprietary data models and advanced statistical regression methodologies.'
  },
  {
    name: 'Dr. Pierre Tremblay',
    role: 'Senior Researcher Environment & Agriculture',
    credentials: 'PhD Environmental Science (Laval)',
    bio: 'Expert in longitudinal studies of agricultural ecosystems and indigenous land management practices.'
  },
  {
    name: 'Sarah MacDonald',
    role: 'Research Associate',
    credentials: 'MSc Public Health (Dalhousie)',
    bio: 'Focuses on translating complex health data into actionable insights for community policymakers.'
  },
  {
    name: 'Ravi Patel',
    role: 'Data Visualization Specialist',
    credentials: 'MSc Applied Mathematics (Waterloo)',
    bio: 'Brings complex datasets to life through interactive, transparent, and rigorous visualizations.'
  }
];

export const globalStats = [
  { label: 'Published Studies', value: 128 },
  { label: 'Communities Surveyed', value: 42 },
  { label: 'Research Domains', value: 4 },
  { label: 'Years of Data', value: 16 },
  { label: 'Peer-Reviewed Citations', value: 89 },
  { label: 'Partner Universities', value: 12 }
];

export const provinceData = {
  BC: { name: 'British Columbia', health: 82.1, environment: 76.4, agriculture: 68.2, society: 80.5, metrics: ['Coastal resilience index: 88', 'Agri-tech adoption: 74%'] },
  AB: { name: 'Alberta', health: 78.4, environment: 65.2, agriculture: 88.7, society: 76.1, metrics: ['Rural healthcare access: 72', 'Water usage intensity: 89'] },
  SK: { name: 'Saskatchewan', health: 74.2, environment: 68.1, agriculture: 92.4, society: 78.3, metrics: ['Farming network density: 94', 'Soil depletion rate: -1.2%'] },
  MB: { name: 'Manitoba', health: 76.8, environment: 71.5, agriculture: 86.2, society: 79.8, metrics: ['Flood resilience: 81', 'Community trust index: 84'] },
  ON: { name: 'Ontario', health: 84.5, environment: 72.8, agriculture: 78.4, society: 85.2, metrics: ['Urban-rural divide gap: 42', 'Greenbelt protection: 66'] },
  QC: { name: 'Quebec', health: 85.2, environment: 78.9, agriculture: 74.5, society: 88.4, metrics: ['Social safety net coverage: 92', 'Agro-forestry integration: 77'] },
  NB: { name: 'New Brunswick', health: 72.1, environment: 81.2, agriculture: 65.8, society: 82.1, metrics: ['Forestry reliance: 84', 'Aging population support: 68'] },
  NS: { name: 'Nova Scotia', health: 73.5, environment: 82.4, agriculture: 62.1, society: 84.5, metrics: ['Coastal vulnerability: 89', 'Local food network: 76'] },
  PE: { name: 'Prince Edward Island', health: 75.2, environment: 77.6, agriculture: 81.3, society: 89.2, metrics: ['Soil erosion rate: 3.4%', 'Community density: 95'] },
  NL: { name: 'Newfoundland and Labrador', health: 68.4, environment: 84.1, agriculture: 45.2, society: 86.7, metrics: ['Remote healthcare access: 54', 'Fishery sustainability: 71'] },
  YT: { name: 'Yukon', health: 65.2, environment: 88.5, agriculture: 22.1, society: 74.2, metrics: ['Permafrost monitoring: 92', 'Indigenous knowledge integration: 88'] },
  NT: { name: 'Northwest Territories', health: 62.8, environment: 89.2, agriculture: 18.4, society: 76.5, metrics: ['Resource extraction impact: 78', 'Traditional diet reliance: 64'] },
  NU: { name: 'Nunavut', health: 58.4, environment: 91.5, agriculture: 5.2, society: 82.8, metrics: ['Food insecurity index: 86', 'Climate warming impact: 98'] }
};
