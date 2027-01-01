import { AiArt } from '@/art/ai-art';
import { Arrow, Link } from '@/components/link';
import { aiServices, type AiService } from '@/data/ai-services';
import { href } from '@/data/routes';

export function AiCards({base,except}:{base:string; except?:AiService['id']}) {
  return <div className="ai-cards" data-related={except ? '' : undefined}>
    {aiServices.filter(item=>item.id!==except).map(({id,path,title,summary,uses})=><Link key={id} href={href(base,path)}>
      <AiArt id={id}/>
      <div>
        <h3>{title}<Arrow/></h3>
        <p>{summary}</p>
        {!except && <p className="ai-card-example"><b>For example:</b> {uses[0][1]}</p>}
      </div>
    </Link>)}
  </div>;
}
