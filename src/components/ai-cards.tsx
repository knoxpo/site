import { aiArt } from '@/art/ai-art';
import { CatalogIllustration } from '@/art/catalog-illustration';
import { Arrow, Link } from '@/components/link';
import { aiServices, type AiService } from '@/data/ai-services';
import { href } from '@/data/routes';

export function AiCards({base,except}:{base:string; except?:AiService['id']}) {
  return <div className="ai-cards">
    {aiServices.filter(item=>item.id!==except).map(({id,path,title,summary})=><Link key={id} href={href(base,path)}>
      <CatalogIllustration scene={aiArt[id]}/>
      <h3>{title}<Arrow/></h3>
      <p>{summary}</p>
    </Link>)}
  </div>;
}
