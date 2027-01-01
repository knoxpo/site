// Copy for the AI engineering overview. Describe how the work is done. Leave out results we can't show.
export const shift = [
  ['Define', 'A specification passes from team to team.', 'Engineers write the goal, the limits and the tests an agent must meet.', 'What is worth building'],
  ['Build', 'Developers write each part by hand.', 'Agents write the parts, several at a time, in separate branches.', 'How the parts fit together'],
  ['Test', 'Testing waits until the code is finished.', 'Agents run the tests after each change and fix what fails.', 'Which failures matter'],
  ['Review', 'A colleague reads the change when time allows.', 'A second agent looks for faults first. An engineer reads what remains.', 'Whether it is good enough'],
  ['Run', 'Small fixes join a long queue.', 'Agents investigate alerts and propose a fix with the evidence.', 'What goes live, and when'],
] as const;

// Bottom layer first, matching the drawing in ai-art.tsx.
export const layers = [
  ['Your systems', 'The ERP, accounting package, machines and shared folders you already run. They stay where they are and remain the official record.', 'Purchase order 1042 is stored in the ERP.'],
  ['Knowledge', 'Contracts, manuals and procedures, prepared so an agent can find the right passage and cite it. Each person’s access rules still apply.', 'The supplier contract allows a price change with 30 days’ notice.'],
  ['Tools and permissions', 'A short list of things the agent may do, such as read an order or draft an email. Anything not on the list is out of reach.', 'It may read orders and draft emails. It can’t release a payment.'],
  ['Agent', 'An AI model with a clear goal. It reads the case, chooses the next step, uses a tool and checks the result until it finishes or needs help.', 'The price rose without notice, so it drafts a query to the supplier.'],
  ['Checks and approval', 'Fixed rules, test cases and named people decide what goes through. Every step is recorded, so you can see why something happened.', 'A buyer reads the draft, changes one line and sends it.'],
] as const;

export const departments = [
  ['Procurement', 'Compares quotes line by line, flags missing terms and drafts questions for suppliers.', 'Which supplier to use'],
  ['Production', 'Gathers downtime notes and sensor readings into one account of each stoppage.', 'What to change on the line'],
  ['Quality', 'Checks inspection records against the specification and collects the evidence for an audit.', 'Whether to release the batch'],
  ['Maintenance', 'Finds the right manual page, the past repairs and the parts in stock for a fault.', 'Whether to repair or replace'],
  ['Sales', 'Reads an enquiry, checks products and prices, and prepares a first quotation.', 'The final price and terms'],
  ['Finance', 'Matches invoices, orders and receipts, then explains each difference.', 'What to pay and what to query'],
] as const;

export const fit = {
  good: ['It happens often and follows a pattern', 'The inputs are documents, messages or records', 'Someone can quickly tell right from wrong', 'A mistake can be caught before it costs money'],
  poor: ['A fixed rule or a form would solve it', 'Nobody agrees on what a good result is', 'It controls safety equipment directly', 'The records it needs don’t exist yet'],
} as const;

export const stages = [
  ['Study the work', 'We sit with the people who do the job, collect real cases and mark the decisions that must stay with them.', 'A process map and a recommendation, even if it is “don’t use AI here”'],
  ['Prove it on past cases', 'A first version works through cases you have already closed. We compare its answers with what your team did.', 'A scored test set and a list of failures'],
  ['Run it alongside your team', 'The agent prepares the work and people approve every result. We correct it as new cases appear.', 'A live workflow with approvals and logs'],
  ['Hand over and widen', 'Routine cases run with spot checks. Your team learns to adjust the rules, and we move to the next task.', 'Source code, documentation and trained owners'],
] as const;

export const questions = [
  ['Will this replace our team?', 'It changes what the team spends time on. Agents take the reading, copying and first drafts. People keep the decisions, the relationships and the unusual cases, so the same team can handle more work.'],
  ['What happens to our data?', 'We agree where data is stored and which providers may process it before connecting anything. Where your rules require it, we can look at models that run in your own cloud account or on your own servers.'],
  ['Which AI model do you use?', 'We test several on your cases and choose by accuracy, speed, cost and where they can run. The system is built so the model can be replaced later.'],
  ['What if the agent gets it wrong?', 'Assume it sometimes will. That is why it has limited permissions, fixed checks and a person at the costly steps. Each mistake becomes a new test case.'],
  ['Do our records have to be tidy first?', 'No, but we need to know where they are weak. The study stage shows which gaps matter for the first task and which can wait.'],
] as const;
