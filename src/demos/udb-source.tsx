import { useDeltaSignal, useDeltaValue } from '@joinbud/delta-react';

// Taken from the store example in the Unified DB repository (examples/store).
const files = {
  'sources.udb': `// Who can sign in: PostgreSQL 17.
datasource identity {
  provider "postgresql"
  version  "17"
  url      env("IDENTITY_DATABASE_URL")
}

// The store itself: PostgreSQL 19.
datasource store {
  provider "postgresql"
  version  "19"
  url      env("STORE_DATABASE_URL")
}

// Background tasks and caches: Redis 8.
datasource tasks {
  provider "redis"
  version  "8"
  url      env("TASKS_REDIS_URL")
}`,
  'models.udb': `// Each model says which source holds it.
model Account in identity {
  id         Uuid   @id @default(uuid())
  email      Text   @unique
  customerId Int    @map("customer_id")
}

model Order in store {
  id         Int    @id
  customerId Int    @map("customer_id")
  total      Int    @default(0)

  @@allow(all, staff)
}

// A Redis hash, gone after half an hour.
model SessionCache in tasks {
  token      Text   @id
  customerId Int

  @@ttl(1800)
}`,
  'logic.udb': `// Every stock change leaves a row in StockEvent.
@trigger(after, [update], on: Product, when: old.stock != new.stock)
fn auditStock(new: Product?, old: Product?) {
  insert(StockEvent, { productId: new.id, delta: new.stock - old.stock })
}

// An order's total follows its items.
@trigger(after, [insert, update, delete], on: OrderItem)
fn keepOrderTotal(new: OrderItem?, old: OrderItem?) {
  let orderId = coalesce(new.orderId, old.orderId)
  update(Order, { id: orderId }, { total: orderTotal(orderId) })
}

// One action, two sources: read from the store,
// then write the session to Redis once that commits.
@action
fn signIn(customerId: Int, token: Text): Customer {
  let customer = findOne(Customer, { id: customerId })
  if (customer == null) {
    raise("no such customer")
  }
  afterCommit(() => set(SessionCache, { token: token, customerId: customer.id }))
  return customer
}`,
};
type File = keyof typeof files;

// ponytail: colours only what these excerpts use; take the tree-sitter grammar if more .udb is shown.
const token = /(\/\/.*)|("[^"]*")|(@{1,2}\w+)|\b(datasource|model|in|fn|let|on|when|after|before|if|return)\b|\b([A-Z]\w*)/g;
const kinds = ['comment', 'string', 'attribute', 'keyword', 'type'];

function highlight(line: string) {
  const parts: React.ReactNode[] = [];
  let end = 0;
  for (const match of line.matchAll(token)) {
    const kind = kinds[match.slice(1).findIndex(group => group !== undefined)];
    parts.push(line.slice(end, match.index), <span key={match.index} data-token={kind}>{match[0]}</span>);
    end = match.index + match[0].length;
  }
  parts.push(line.slice(end));
  return parts;
}

export function UdbSource() {
  const fileSignal = useDeltaSignal<File>('sources.udb');
  const file = useDeltaValue(fileSignal);
  return <figure className="term">
    <figcaption className="term-bar">
      <div className="term-tabs">{(Object.keys(files) as File[]).map(name =>
        <button key={name} type="button" aria-pressed={name === file} onClick={() => fileSignal.set(name)}>{name}</button>)}</div>
      <span>Store example</span>
    </figcaption>
    <ol className="term-screen term-code" tabIndex={0} aria-label={file}>
      {files[file].split('\n').map((line, i) => <li key={file + i}><code>{highlight(line)}</code></li>)}
    </ol>
  </figure>;
}
