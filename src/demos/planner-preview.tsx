import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';
import { Circle, CircleCheck, CircleDot, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger } from '@/components/ui/select';

const lanes = [
  { id: 'todo', label: 'To do', Icon: Circle },
  { id: 'working', label: 'In progress', Icon: CircleDot },
  { id: 'done', label: 'Done', Icon: CircleCheck },
] as const;
type Stage = typeof lanes[number]['id'];

const sprint = [
  { title: 'Test contact form', owner: 'Ravi', stage: 'todo' },
  { title: 'Check page speed', owner: 'Dev', stage: 'todo' },
  { title: 'Review mobile layout', owner: 'Mira', stage: 'working' },
  { title: 'Write homepage copy', owner: 'Asha', stage: 'working' },
  { title: 'Approve wireframes', owner: 'Mira', stage: 'done' },
  { title: 'Build navigation', owner: 'Dev', stage: 'done' },
] as const;
const team = [...new Set(sprint.map(task => task.owner))];

function Avatar({ owner }: { owner: string }) {
  return <span className="sprint-avatar" data-owner={owner} aria-hidden>{owner[0]}</span>;
}

export function PlanPreview() {
  const stagesSignal = useDeltaSignal<Stage[]>(sprint.map(task => task.stage));
  const stages = useDeltaValue(stagesSignal);
  const noticeSignal = useDeltaSignal('');
  const notice = useDeltaValue(noticeSignal);
  const tasks = sprint.map((task, index) => ({ ...task, index, stage: stages[index] }));
  const complete = stages.filter(stage => stage === 'done').length;
  const progress = `${complete} of ${sprint.length} done`;
  const changed = sprint.some((task, index) => task.stage !== stages[index]);

  function move(index: number, next: Stage | null) {
    if (!next || next === stages[index]) return;
    stagesSignal.update(previous => previous.map((stage, i) => i === index ? next : stage));
    noticeSignal.set(`${sprint[index].title} moved to ${lanes.find(lane => lane.id === next)?.label}.`);
  }

  function reset() {
    stagesSignal.set(sprint.map(task => task.stage));
    noticeSignal.set('Sprint reset.');
  }

  return <div className="sprint">
    <div className="sprint-header">
      <div>
        <span>Sprint 3</span>
        <h2>Website redesign</h2>
      </div>
      <div className="sprint-team" role="img" aria-label={'Sprint team, ' + team.join(', ')}>
        {team.map(owner => <Avatar key={owner} owner={owner}/>)}
      </div>
    </div>
    <div className="sprint-progress">
      <div aria-hidden><span style={{ width: 100 * complete / sprint.length + '%' }}/></div>
      <span role="status" aria-atomic="true"><span className="sr-only">{notice} </span>{progress}</span>
    </div>
    <div className="sprint-board">
      {/* Keep each select mounted across moves so its menu can restore focus. */}
      {lanes.flatMap(({ id, label, Icon }) => {
        const cards = tasks.filter(task => task.stage === id).map(({ title, owner, index }) =>
          <Select<Stage> key={title} value={id} onValueChange={next => move(index, next)}>
            <SelectTrigger className="sprint-task" data-stage={id}
              onFocus={event => event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })}
              aria-label={`${title}, assigned to ${owner}. Status ${label}`}>
              <span>
                <span className="sprint-title">{title}</span>
                <span className="sprint-assignee"><Avatar owner={owner}/>{owner}</span>
              </span>
            </SelectTrigger>
            <SelectContent className="sprint-options" alignItemWithTrigger={false}>
              <SelectGroup>
                {lanes.map(option =>
                  <SelectItem key={option.id} value={option.id} data-stage={option.id}>
                    <option.Icon size={15} aria-hidden/>{option.label}
                  </SelectItem>
                )}
              </SelectGroup>
            </SelectContent>
          </Select>
        );
        return [
          <h3 key={id} data-stage={id}>
            <Icon size={15} aria-hidden/>{label}<span>{cards.length}</span>
          </h3>,
          ...cards,
          cards.length === 0 && <p key={id + '-empty'} data-stage={id}>No tasks</p>,
        ];
      })}
    </div>
    <div className="sprint-footer">
      <span>Choose a task to move it.</span>
      <Button variant="ghost" disabled={!changed} onClick={reset}>
        <RotateCcw data-icon="inline-start" aria-hidden/>Reset
      </Button>
    </div>
  </div>;
}
