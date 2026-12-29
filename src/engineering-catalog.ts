// https://knoxpo.com/services/
export const services = [
  {
    title: 'Custom software development',
    description: 'Design software around the way your team works and adapt it as those processes change.',
  },
  {
    title: 'Full-stack development',
    description: 'Build the interface, APIs and database together so one team can deliver a complete feature.',
  },
  {
    title: 'UI and UX design',
    description: 'Map the steps in a task, test a prototype with users and turn the design into working screens.',
  },
  {
    title: 'Data science and analytics',
    description: 'Analyze historical data, build predictive models and check their forecasts against actual results.',
  },
  {
    title: 'Generative AI integration',
    description: 'Help users draft content and adapt it to different audiences inside an existing product.',
  },
  {
    title: 'IoT development',
    description: 'Connect devices to an application so operators can read sensors and adjust settings remotely.',
  },
  {
    title: 'Quality assurance and testing',
    description: 'Test critical user journeys by hand and automate the checks that need to run on every release.',
  },
  {
    title: 'Enterprise modernization',
    description: 'Update legacy applications for the cloud and simplify the parts that are difficult to maintain.',
  },
  {
    title: 'MVP development',
    description: 'Identify the smallest useful version of a product, prototype it and launch it with early users.',
  },
] as const;

// https://knoxpo.com/solutions/
export const solutions = [
  {
    title: 'Mobile apps',
    description: 'Build iOS and Android apps that connect to your existing services and use native device features.',
  },
  {
    title: 'Web applications',
    description: 'Create online stores, customer portals and subscription software that work across screen sizes.',
  },
  {
    title: 'Cross-platform apps',
    description: 'Share code across mobile, desktop and web apps while adapting controls to each platform.',
  },
  {
    title: 'Analytics and forecasting',
    description: 'Turn large datasets into dashboards and forecasting tools that help teams spot changes in demand.',
  },
  {
    title: 'Design systems',
    description: 'Give designers and developers a shared library of accessible components to use across products.',
  },
  {
    title: 'Cloud management',
    description: 'Migrate applications to your cloud account, monitor performance and identify unnecessary costs.',
  },
  {
    title: 'DevOps automation',
    description: 'Set up pipelines to test and deploy changes, then monitor each release for problems.',
  },
  {
    title: 'Connected devices',
    description: 'Process sensor readings on the device and show live conditions across a fleet in one dashboard.',
  },
  {
    title: 'Software testing',
    description: 'Check how an application handles peak traffic, catch regressions and verify that it meets user needs.',
  },
] as const;

// https://knoxpo.com/technologies/
export const technologies = [
  { title: 'Front end', items: ['Angular (MEAN)', 'React', 'Vue.js', 'Next.js'] },
  {
    title: 'Back end',
    items: [
      'Node.js', 'Java', 'Python', 'PHP', '.NET', 'Go', 'Express', 'NestJS', 'Flask', 'Django',
      'GraphQL', 'Elasticsearch', 'RabbitMQ', 'Kafka',
    ],
  },
  { title: 'Mobile', items: ['Android', 'iOS', 'React Native', 'Flutter'] },
  { title: 'CMS and commerce', items: ['WordPress', 'WooCommerce', 'Shopify'] },
  {
    title: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'SQLite', 'Firebase', 'MySQL', 'DynamoDB', 'Redis'],
  },
  {
    title: 'DevOps and cloud',
    items: ['AWS', 'Kubernetes', 'Google Cloud', 'GitHub Actions', 'Jenkins', 'Docker', 'Terraform', 'Azure'],
  },
  { title: 'Project management', items: ['Microsoft Teams', 'Jira', 'ClickUp', 'Asana', 'Slack'] },
] as const;

// https://knoxpo.com/industries/
export const industries = [
  'Healthcare', 'Fintech', 'Food and beverage', 'Manufacturing', 'E-commerce', 'Travel and hospitality',
  'Entertainment', 'Real estate', 'Social media and communication', 'Education', 'Sports', 'Marketing',
] as const;
