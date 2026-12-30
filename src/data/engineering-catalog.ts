// https://knoxpo.com/services/
export const services = [
  {
    title: 'Custom software development',
    description: 'Design software around the way your team works and adapt it as those processes change.',
    example: 'A warehouse supervisor can route a damaged shipment to the right inspector using the supplier and item category.',
  },
  {
    title: 'Full-stack development',
    description: 'Build the interface, APIs and database together so one team can deliver a complete feature.',
    example: 'When a guest books a room online, reception sees the reservation and other guests see the updated availability.',
  },
  {
    title: 'UI and UX design',
    description: 'Map the steps in a task, test a prototype with users and turn the design into working screens.',
    example: 'Watch a first-time shopper try to change the delivery address in a checkout prototype and see where they hesitate.',
  },
  {
    title: 'Data science and analytics',
    description: 'Analyze historical data, build predictive models and check their forecasts against actual results.',
    example: 'A bakery owner can compare predicted demand with actual sales to adjust how much bread to bake each morning.',
  },
  {
    title: 'Generative AI integration',
    description: 'Help users draft content and adapt it to different audiences inside an existing product.',
    example: 'A support agent can turn technical notes into a draft reply and review it before sending it to the customer.',
  },
  {
    title: 'IoT development',
    description: 'Connect devices to an application so operators can read sensors and adjust settings remotely.',
    example: 'A grower can check soil moisture on a phone and start irrigation for a single greenhouse bed.',
  },
  {
    title: 'Quality assurance and testing',
    description: 'Test critical user journeys by hand and automate the checks that need to run on every release.',
    example: 'A tester can interrupt a payment and check that retrying the checkout creates only one order.',
  },
  {
    title: 'Enterprise modernization',
    description: 'Update legacy applications for the cloud and simplify the parts that are difficult to maintain.',
    example: 'A purchasing manager can approve an order in a browser while the existing accounting system records the decision.',
  },
  {
    title: 'MVP development',
    description: 'Identify the smallest useful version of a product, prototype it and launch it with early users.',
    example: 'A tutor can test a booking page with students before deciding whether to add payments or calendar reminders.',
  },
] as const;

// https://knoxpo.com/solutions/
export const solutions = [
  {
    title: 'Mobile apps',
    description: 'Build iOS and Android apps that connect to your existing services and use native device features.',
    example: 'A courier can scan a parcel with the phone camera and attach a photo to the delivery record.',
  },
  {
    title: 'Web applications',
    description: 'Create online stores, customer portals and subscription software that work across screen sizes.',
    example: 'A customer can open a past order in a browser and reorder selected items for a different branch.',
  },
  {
    title: 'Cross-platform apps',
    description: 'Share code across mobile, desktop and web apps while adapting controls to each platform.',
    example: 'An inspector can mark defects on a tablet during a site visit and finish the same report on a laptop.',
  },
  {
    title: 'Analytics and forecasting',
    description: 'Turn large datasets into dashboards and forecasting tools that help teams spot changes in demand.',
    example: 'A retail planner can select a store on a map to see which products might sell out before the next delivery.',
  },
  {
    title: 'Design systems',
    description: 'Give designers and developers a shared library of accessible components to use across products.',
    example: 'A developer can reuse the same keyboard-friendly date picker in a booking form and a staff scheduling tool.',
  },
  {
    title: 'Cloud management',
    description: 'Migrate applications to your cloud account, monitor performance and identify unnecessary costs.',
    example: 'An engineer can trace a rise in overnight costs to an idle test environment and schedule it to shut down.',
  },
  {
    title: 'DevOps automation',
    description: 'Set up pipelines to test and deploy changes, then monitor each release for problems.',
    example: 'A developer can open a preview of a proposed change directly from a pull request once the automated checks pass.',
  },
  {
    title: 'Connected devices',
    description: 'Process sensor readings on the device and show live conditions across a fleet in one dashboard.',
    example: 'A dispatcher can select a refrigerated truck on a fleet map to see when its cargo temperature started rising.',
  },
  {
    title: 'Software testing',
    description: 'Check how an application handles peak traffic, catch regressions and verify that it meets user needs.',
    example: 'Before tickets go on sale, simulate fans choosing the same seat and verify that only one booking succeeds.',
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

export const industryExamples: Record<(typeof industries)[number], string> = {
  Healthcare: 'A patient can reschedule a follow-up visit without calling the clinic during office hours.',
  Fintech: 'A bookkeeper can match an incoming bank transfer to the invoice it pays.',
  'Food and beverage': 'A restaurant manager can mark a dish unavailable across ordering channels when an ingredient runs out.',
  Manufacturing: 'An operator can scan a batch label to see which quality checks are still pending.',
  'E-commerce': 'A shopper can exchange a jacket for a different size from the original order page.',
  'Travel and hospitality': 'A hotel guest can request a late checkout and see the extra charge before confirming.',
  Entertainment: 'A viewer can pause a show on a phone and resume it on the living room TV.',
  'Real estate': 'A buyer can compare floor plans for available apartments in the same building.',
  'Social media and communication': 'A community moderator can review a reported comment alongside the conversation that led to it.',
  Education: 'A teacher can annotate a paragraph in an assignment and return it for revision.',
  Sports: 'A coach can select a corner kick on the match timeline to replay it from another angle.',
  Marketing: 'A campaign manager can see which newsletter links brought readers to an event registration page.',
};
