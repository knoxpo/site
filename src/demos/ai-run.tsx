import { Bot, Settings2, User } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { AiService } from '@/data/ai-services';

const actors = { Agent: [Bot, 'Agent'], System: [Settings2, 'Software'], Person: [User, 'Your team'] } as const;

export function AiRun({run}:{run:AiService['run']}) {
  return <Tabs className="enquiry stacked-tabs ai-run" defaultValue={run.steps[0].label}>
    <TabsList aria-label="Sample run">
      {run.steps.map(({label})=><TabsTrigger key={label} value={label}>{label}</TabsTrigger>)}
    </TabsList>
    {run.steps.map(({label,actor,title,text,details},i)=>{
      const [Icon,name]=actors[actor];
      return <TabsContent keepMounted key={label} value={label}>
        <p className="eyebrow"><Icon size={18} aria-hidden/>Step {i+1} · {name}</p>
        <h3>{title}</h3>
        <p>{text}</p>
        <dl>{details.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
      </TabsContent>;
    })}
  </Tabs>;
}
