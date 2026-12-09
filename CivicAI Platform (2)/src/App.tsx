import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { assess, dateLabel, departments, event, languages, load, roles, stages, zones, type Department, type Issue, type Role, type Staff, type Status, type Store } from './civic'

const icons = {
  logo: 'M3 10h18M5 10v8m5-8v8m4-8v8m5-8v8M3 21h18M2 8l10-5 10 5',
  arrow: 'M4 12h15m-6-6 6 6-6 6', up: 'M6 18 18 6M8 6h10v10',
  search: 'M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  report: 'M14 3H6v18h12V7l-4-4Zm0 0v5h4M9 12h6m-6 4h6',
  spark: 'm12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z',
  check: 'm5 12 4 4L19 6', pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Zm-4 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a19 19 0 0 1 0 20 19 19 0 0 1 0-20Z',
  chart: 'M4 3v17h17M9 15v-3m5 3V8m5 7V5', team: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-4M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8',
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Zm-8 12a2 2 0 0 0 4 0', plus: 'M12 5v14M5 12h14',
} as const
function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>
}
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-9 lg:px-12'
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors'
const primary = `${button} bg-mint text-night hover:bg-[#95f5e4]`
const light = `${button} border border-line bg-white text-ink hover:bg-[#edf6f5]`
const dark = `${button} border border-[#415062] text-white hover:bg-white/10`
const field = 'min-h-11 w-full rounded-lg border border-[#b6c6d2] bg-white px-3 py-2 text-sm text-ink'
const card = 'rounded-2xl border border-line bg-white p-5 sm:p-6'
const overline = 'text-sm font-bold uppercase tracking-[0.15em]'
const roleIcons = ['report', 'shield', 'team', 'chart'] as const
const roleCopy = ['Report local problems and follow their resolution.', 'Review triage suggestions and resolve assigned cases.', 'Manage officer workloads and dispatch complaints.', 'Monitor operations and review the audit trail.']

function Brand({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} className="inline-flex min-h-11 items-center gap-2.5 text-xl font-extrabold tracking-tight text-white font-display"><span className="grid size-9 place-items-center rounded-[10px] bg-mint text-night"><Icon name="logo" size={21} /></span>Civic<span className="-ml-2.5 text-mint">AI</span></button>
}
function Landing({ go, enter, store }: { go: (page: Page) => void; enter: (role: Role) => void; store: Store }) {
  const [image, setImage] = useState(true)
  const metrics = [['report', store.issues.length, 'Complaints registered'], ['check', store.issues.filter(i => i.status === 'Resolved').length, 'Issues resolved'], ['globe', '4', 'Supported languages'], ['team', '3', 'Service departments']] as const
  return <>
    <section className="relative overflow-hidden bg-night text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_40%,#193535_0%,transparent_58%)]" />
      <div className={`${wrap} relative grid items-center gap-10 pt-13 pb-12 md:grid-cols-[1fr_0.98fr] md:pt-[65px] md:pb-[62px] lg:gap-14`}>
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#345557] bg-[#142b36] px-3 py-1.5 text-sm font-semibold text-mint"><span className="size-2 rounded-full bg-mint shadow-[0_0_10px_#62ead2]"/> AI-POWERED CIVIC OPERATIONS</div>
          <h1 className="font-display text-[clamp(2.8rem,5.1vw,5rem)] leading-[1.05] font-extrabold tracking-[-0.065em]">Better cities.<br/><span className="text-mint">Stronger communities.</span></h1>
          <p className="mt-6 max-w-[460px] text-base leading-7 text-[#bdcbd9] sm:text-lg">Report local issues in your language and follow them to resolution. CivicAI helps municipal teams turn citizen reports into coordinated action.</p>
          <div className="mt-8 flex flex-wrap gap-3"><button className={`${primary} min-h-12 px-5`} onClick={() => go('submit')}>Submit a complaint <Icon name="arrow" size={18}/></button><button className={`${dark} min-h-12 px-5`} onClick={() => go('track')}><Icon name="search" size={18}/> Track complaint</button></div>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#bdcbd9]"><Icon name="globe" size={17}/> English <span>·</span> தமிழ் <span>·</span> Tanglish <span>·</span> हिन्दी</div>
        </div>
        <div className="relative isolate h-[350px] overflow-hidden rounded-2xl border border-[#365359] bg-[#17353c] sm:h-[405px] lg:h-[438px]">
          {image ? <img className="absolute inset-0 h-full w-full object-cover object-[center_55%]" src={`${import.meta.env.BASE_URL}chennai.png`} alt="An elevated metro line above a tree-lined Chennai street at dusk" onError={() => setImage(false)}/> : <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-[#23636b] to-night text-white">Chennai, Tamil Nadu</div>}
          <div className="absolute inset-0 bg-linear-to-t from-[#080f1c]/90 via-transparent to-[#0a1525]/25"/>
          <p className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-night/90 px-3 py-2 text-sm font-semibold"><Icon name="pin" size={16}/> Chennai, Tamil Nadu</p>
          <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center gap-3 rounded-xl border border-white/20 bg-[#101f31]/95 p-3.5 text-white sm:right-auto sm:min-w-[290px]"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#234941] text-mint"><Icon name="check" /></span><div><p className="text-sm font-bold">Complaint resolved</p><p className="mt-0.5 text-sm text-[#c0ceda]">CIV-1044 · Road maintenance</p></div></div>
        </div>
      </div>
      <div className="relative border-y border-[#28394d] bg-[#101d2c]"><div className={`${wrap} grid grid-cols-2 gap-y-5 py-6 md:grid-cols-4`}>{metrics.map(([icon, value, label], index) => <div key={label} className={`flex items-center gap-3 ${index ? 'md:border-l md:border-[#334154] md:pl-5 lg:pl-8' : ''}`}><span className="hidden size-10 shrink-0 place-items-center rounded-lg border border-[#325252] bg-[#183236] text-mint sm:grid"><Icon name={icon}/></span><div><p className="font-display text-2xl leading-tight font-extrabold">{value}</p><p className="text-sm text-[#bdcbd9]">{label}</p></div></div>)}</div></div>
    </section>
    <section id="how-it-works" className={`${wrap} py-14 sm:py-[66px]`}>
      <div className="mb-8 text-center"><p className={`${overline} text-[#12695c]`}>How it works</p><h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.045em] sm:text-[40px]">From report to resolution</h2><p className="mt-2.5 text-muted">A clear path to getting local issues fixed, with people in control.</p></div>
      <div className="grid gap-4 md:grid-cols-3">{([
        ['report', 'Report an issue', 'Describe the problem in your language, add the location, and attach a photo if you have one.'],
        ['spark', 'AI triage, human review', 'CivicAI suggests a department and flags possible duplicates. An officer reviews the recommendation.'],
        ['check', 'Track the resolution', 'Use your complaint ID to see progress, status updates, and resolution evidence.'],
      ] as const).map(([icon, title, copy], i) => <article key={title} className={card}><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-xl bg-[#e0f6f1] text-[#176858]"><Icon name={icon}/></span><span className="font-display text-sm font-bold text-muted">0{i + 1}</span></div><h3 className="mt-5 font-display text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{copy}</p></article>)}</div>
    </section>
    <section id="portals" className="border-t border-line bg-[#ebf2f5]"><div className={`${wrap} py-14`}><p className={`${overline} text-[#12695c]`}>Demo workspaces</p><h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">One platform, four portals</h2><p className="mt-2 text-muted">Explore each role with the same set of demo complaints.</p><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{roles.map((role, index) => <button key={role} onClick={() => enter(role)} className={`${card} text-left transition-colors hover:border-[#368f80]`}><span className="flex items-center justify-between text-[#12695c]"><Icon name={roleIcons[index]}/><Icon name="up" size={18}/></span><span className="mt-4 block font-display font-extrabold">{role}</span><span className="mt-2 block text-sm leading-6 text-muted">{roleCopy[index]}</span></button>)}</div></div></section>
  </>
}

type Page = 'home' | 'login' | 'submit' | 'track' | 'workspace' | 'detail'
type Tab = 'Complaints' | 'Notifications' | 'Officers' | 'Analytics' | 'Departments' | 'Audit log'
const badge = 'inline-flex rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap'
function StatusBadge({ status }: { status: Status }) {
  return <span className={`${badge} ${status === 'Resolved' ? 'bg-[#dcf5eb] text-[#155d48]' : status === 'In progress' ? 'bg-[#fff1d6] text-[#774b00]' : 'bg-[#e9eefb] text-[#304f86]'}`}>{status}</span>
}
function Label({ title, children }: { title: string; children: ReactNode }) {
  return <label className="block space-y-1.5 text-sm font-bold"><span>{title}</span>{children}</label>
}
async function readPhoto(file?: File) {
  if (!file || !file.size) return undefined
  if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 500_000) throw Error('Choose a JPG, PNG or WebP image smaller than 500 KB.')
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(Error('The image could not be read.'))
    reader.readAsDataURL(file)
  })
}
function Photo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <p className="rounded-lg bg-[#e9f0f4] p-3 text-sm">{alt} unavailable</p> : <img src={src} alt={alt} onError={() => setFailed(true)} className="max-h-60 rounded-lg object-contain"/>
}
function Submit({ onSubmit }: { onSubmit: (issue: Issue) => void }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const text = String(data.get('text')), address = String(data.get('address')).trim(), zone = String(data.get('zone'))
    if (text.trim().length < 5 || !address) return setError('Enter a description of at least five characters and a location.')
    setBusy(true); setError('')
    try {
      const photo = await readPhoto(data.get('photo') as File)
      onSubmit({ id: `CIV-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, text, address, zone, photo, ...assess(text, address, zone, []), status: 'Submitted', decision: 'Pending review', events: [event('Submitted')] })
    } catch (err) { setError(err instanceof Error ? err.message : 'The complaint could not be saved.') }
    finally { setBusy(false) }
  }
  return <form onSubmit={submit} className={`${card} grid max-w-2xl gap-5`}>
    <Label title="Complaint description"><textarea name="text" className={field} rows={5} required maxLength={2000} placeholder="Describe what happened in English, Tamil, Tanglish or Hindi."/></Label>
    <div className="grid gap-4 sm:grid-cols-2"><Label title="Neighborhood"><select name="zone" className={field} required defaultValue=""><option value="" disabled>Select neighborhood</option>{zones.map(z => <option key={z}>{z}</option>)}</select></Label><Label title="Street address or landmark"><input name="address" className={field} required maxLength={150} placeholder="e.g. 2nd Avenue bus stop"/></Label></div>
    <Label title="Photo (optional, up to 500 KB)"><input className={field} type="file" name="photo" accept="image/jpeg,image/png,image/webp"/></Label>
    {error && <p role="alert" className="text-sm font-bold text-red-800">{error}</p>}
    <button disabled={busy} className={`${primary} justify-self-start`}>{busy ? 'Submitting…' : 'Submit complaint'} <Icon name="arrow" size={18}/></button>
  </form>
}

function Review({ issue, staff, save }: { issue: Issue; staff: Staff[]; save: (changes: Partial<Issue>, label: string) => void }) {
  const [department, setDepartment] = useState<Department>(issue.department ?? issue.prediction)
  const [officer, setOfficer] = useState(issue.officer ?? '')
  const [status, setStatus] = useState<Status>(issue.status)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function update(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const file = form.get('evidence') as File
    setError('')
    if (issue.decision === 'Pending review') return setError('Review the recommendation first.')
    if (!officer && status !== 'Submitted') return setError('Choose an officer before advancing the status.')
    const next = officer && status === 'Submitted' ? 'Assigned' : status
    if (next === issue.status && department === issue.department && officer === (issue.officer ?? '') && !file.size) return setError('Change a status, assignment or evidence file first.')
    setBusy(true)
    try {
      const evidence = await readPhoto(file) ?? issue.evidence
      save({ department, officer: officer || undefined, status: next, evidence }, next !== issue.status ? next : 'Assignment or evidence updated')
    } catch (err) { setError(err instanceof Error ? err.message : 'Update failed.') }
    finally { setBusy(false) }
  }
  return <div className="grid content-start gap-4">
    <section className={card}><div className="flex items-center gap-2 text-[#12695c]"><Icon name="spark"/><h2 className="font-display text-lg font-extrabold">Triage recommendation</h2></div>
      <p className="mt-3 text-sm text-muted">Rule-based demo · Human approval required</p>
      <dl className="mt-4 grid grid-cols-[1fr_auto] gap-2 text-sm"><dt>Detected language</dt><dd>{issue.language}</dd><dt>Suggested department</dt><dd>{issue.prediction}</dd><dt>Confidence estimate</dt><dd>{issue.confidence}%</dd><dt>Possible duplicate</dt><dd>{issue.duplicate ?? 'None found'}</dd><dt>Review decision</dt><dd>{issue.decision}</dd></dl>
      <div className="mt-5 flex flex-wrap gap-2">
        <button className={primary} onClick={() => { setDepartment(issue.prediction); if (department !== issue.prediction) setOfficer(''); save({ decision: 'Accepted', department: issue.prediction, ...(issue.department !== issue.prediction ? { officer: undefined, status: 'Submitted' } : {}) }, 'Recommendation accepted') }}>Accept</button>
        <button className={light} onClick={() => { if (department === issue.prediction) return setError('Choose a different department below to correct the recommendation.'); setError(''); save({ decision: 'Corrected', department, ...(issue.department !== department ? { officer: undefined, status: 'Submitted' } : {}) }, `Recommendation corrected to ${department}`) }}>Correct</button>
        <button className={light} onClick={() => save({ decision: 'Rejected' }, 'Recommendation rejected')}>Reject</button>
      </div>
    </section>
    <form className={`${card} grid gap-3`} onSubmit={update}>
      <h2 className="font-display text-lg font-extrabold">Assignment & resolution</h2>
      <Label title="Department"><select className={field} value={department} onChange={e => { setDepartment(e.target.value as Department); setOfficer(''); setStatus('Assigned') }}>{departments.map(d => <option key={d}>{d}</option>)}</select></Label>
      <Label title="Assigned officer"><select className={field} value={officer} onChange={e => { setOfficer(e.target.value); if (!e.target.value) setStatus('Submitted') }}><option value="">Unassigned</option>{staff.filter(s => s.department === department).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Label>
      <Label title="Status"><select className={field} value={status} onChange={e => setStatus(e.target.value as Status)}>{stages.map(s => <option key={s}>{s}</option>)}</select></Label>
      <Label title="Resolution evidence (optional, up to 500 KB)"><input name="evidence" type="file" accept="image/jpeg,image/png,image/webp" className={field}/></Label>
      {error && <p role="alert" className="text-sm font-bold text-red-800">{error}</p>}
      <button disabled={busy} className={`${primary} justify-self-start`}>Save update</button>
    </form>
  </div>
}

function IssueDetails({ issue, role, store, save }: { issue: Issue; role: Role | null; store: Store; save: (changes: Partial<Issue>, label: string) => void }) {
  return <div className="grid items-start gap-5 lg:grid-cols-[1.2fr_1fr]">
    <div className="grid gap-4">
      <section className={card}><div className="flex flex-wrap items-center gap-3"><StatusBadge status={issue.status}/><span className="text-sm text-muted">{issue.language} · Original report</span></div><h2 className="mt-4 font-display text-xl leading-relaxed font-extrabold break-words whitespace-pre-wrap">{issue.text}</h2><p className="mt-3 flex items-center gap-2 text-sm text-muted"><span className="shrink-0"><Icon name="pin" size={17}/></span><span className="break-all">{issue.address}, {issue.zone}</span></p><p className="mt-2 text-sm text-muted">{issue.department ?? 'Awaiting department review'}{issue.officer && ` · ${store.staff.find(s => s.id === issue.officer)?.name ?? 'Unassigned'}`}</p>
        {(issue.photo || issue.evidence) && <div className="mt-5 grid gap-3">{issue.photo && <Photo key={issue.photo} src={issue.photo} alt="Complaint attachment"/>}{issue.evidence && <div><p className="mb-2 text-sm font-bold">Resolution evidence</p><Photo key={issue.evidence} src={issue.evidence} alt="Resolution evidence"/></div>}</div>}
      </section>
      <section className={card}><h2 className="font-display text-lg font-extrabold">Status timeline</h2><ol className="mt-4 space-y-4">{issue.events.map((item, i) => <li key={i} className="flex items-start gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#def4ee] text-[#12695c]"><Icon name="check" size={14}/></span><div><p className="text-sm font-bold">{item.label}</p><time className="text-sm text-muted" dateTime={item.date}>{dateLabel(item.date)}</time></div></li>)}</ol></section>
    </div>
    {role && role !== 'Citizen' && <Review key={issue.id} issue={issue} staff={store.staff} save={save}/>}
  </div>
}

function IssueTable({ issues, open, staff, officerView }: { issues: Issue[]; open: (id: string) => void; staff: Staff[]; officerView: boolean }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [department, setDepartment] = useState('')
  const [assignee, setAssignee] = useState('')
  const results = issues.filter(i => `${i.id} ${i.text} ${i.address} ${i.zone}`.toLowerCase().includes(query.trim().toLowerCase()) && (!status || i.status === status) && (!department || i.department === department) && (!assignee || (assignee === 'unassigned' ? !i.officer : i.officer === assignee)))
  return <section className={card}>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Label title="Search complaints"><input value={query} onChange={e => setQuery(e.target.value)} className={field} placeholder="ID, description or location"/></Label>
      <Label title="Status"><select className={field} value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{stages.map(s => <option key={s}>{s}</option>)}</select></Label>
      <Label title="Department"><select className={field} value={department} onChange={e => setDepartment(e.target.value)}><option value="">All departments</option>{departments.map(d => <option key={d}>{d}</option>)}</select></Label>
      {officerView && <Label title="Assignment"><select className={field} value={assignee} onChange={e => setAssignee(e.target.value)}><option value="">All assignments</option><option value="unassigned">Unassigned</option>{staff.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Label>}
    </div>
    <p className="mt-5 text-sm text-muted" aria-live="polite">{results.length} {results.length === 1 ? 'complaint' : 'complaints'}</p>
    <ul className="mt-2 divide-y divide-line">{results.map(i => <li key={i.id}><button onClick={() => open(i.id)} className="grid min-h-16 w-full gap-2 rounded-lg px-2 py-3 text-left hover:bg-[#f0f7f6] sm:grid-cols-[1fr_135px_110px_auto] sm:items-center"><span className="min-w-0"><span className="block text-sm font-bold text-[#12695c]">{i.id}</span><span className="mt-1 block break-words text-sm font-semibold">{i.text}</span><span className="block break-words text-sm text-muted">{i.address}, {i.zone}</span></span><span className="text-sm text-muted">{i.department ?? (officerView ? `${i.prediction} (suggested)` : 'Awaiting review')}</span><span><StatusBadge status={i.status}/></span><span className="hidden text-muted sm:block"><Icon name="arrow" size={16}/></span></button></li>)}</ul>
    {!results.length && <p className="mt-4 rounded-lg bg-[#eef4f7] p-4 text-sm text-muted">No complaints match these filters.</p>}
  </section>
}

function Analytics({ issues }: { issues: Issue[] }) {
  const [filter, setFilter] = useState('')
  const [area, setArea] = useState('')
  const filtered = issues.filter(i => (!filter || (i.department ?? i.prediction) === filter) && (!area || i.zone === area))
  const counts = stages.map(s => filtered.filter(i => i.status === s).length)
  const points = [[110,110],[172,168],[223,226],[181,271],[232,69],[78,233]]
  return <div className="grid gap-4 lg:grid-cols-2">
    <section className={card}><h2 className="font-display text-lg font-extrabold">Complaints by status</h2><div className="mt-4"><Label title="Department"><select value={filter} onChange={e => setFilter(e.target.value)} className={field}><option value="">All departments</option>{departments.map(d => <option key={d}>{d}</option>)}</select></Label></div>
      <p className="mt-4 text-sm text-muted">{area || 'All neighborhoods'} · {filtered.length} complaints</p>
      <div className="mt-6 grid gap-4">{stages.map((s, index) => <div key={s}><div className="mb-1 flex justify-between text-sm"><span>{s}</span><strong>{counts[index]}</strong></div><div className="h-3 rounded-full bg-[#e6eff1]"><div className="h-full rounded-full bg-[#278d7c]" style={{ width: `${counts[index] / Math.max(1, filtered.length) * 100}%` }}/></div></div>)}</div>
    </section>
    <section className={card}><h2 className="font-display text-lg font-extrabold">Neighborhood hotspots</h2><p className="mt-2 text-sm text-muted">Schematic map of Chennai. Select an area to filter the chart.</p>
      <svg className="mt-3 h-52 w-full rounded-lg bg-[#e8f3ef]" viewBox="0 0 320 300" aria-label="Schematic Chennai hotspot map" role="img"><path d="M280 0q-40 72-13 144t-17 156h70V0Z" fill="#b8dfe6"/><path d="M5 134q113-40 170 28t98 12M5 83 246 36M22 267 244 115M53 4l155 290M131 0l97 296M7 210l236 51" fill="none" stroke="#fff" strokeWidth="6"/>{zones.map((z, i) => { const total = issues.filter(issue => issue.zone === z && (!filter || (issue.department ?? issue.prediction) === filter)).length; return <g key={z}><title>{z}: {total}</title><circle cx={points[i][0]} cy={points[i][1]} r={total ? 10 + Math.min(total, 8) * 2 : 7} fill={area === z ? '#0e283a' : '#12695c'}/><text x={points[i][0]} y={points[i][1] + 4} textAnchor="middle" fill="white" fontSize="12">{total}</text></g> })}</svg>
      <div className="mt-3 flex flex-wrap gap-2">{['', ...zones].map(z => <button key={z} aria-pressed={area === z} className={area === z ? primary : light} onClick={() => setArea(z)}>{z || 'All areas'}</button>)}</div>
    </section>
  </div>
}

function Officers({ store, add }: { store: Store; add: (staff: Staff) => void }) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name')).trim()
    if (!name) return
    add({ id: crypto.randomUUID(), name, department: data.get('department') as Department }); form.reset()
  }
  return <div className="grid gap-4 lg:grid-cols-[1fr_320px]"><section className={card}><h2 className="font-display text-lg font-extrabold">Officer workloads</h2><ul className="mt-3 divide-y divide-line">{store.staff.map(s => {const jobs = store.issues.filter(i => i.officer === s.id); const resolved = jobs.filter(i => i.status === 'Resolved').length; return <li className="flex flex-wrap justify-between gap-2 py-3 text-sm" key={s.id}><div><strong>{s.name}</strong><p className="text-muted">{s.department}</p></div><span>{jobs.length - resolved} active · {resolved} resolved</span></li>})}</ul></section><form onSubmit={submit} className={`${card} grid self-start gap-3`}><h2 className="font-display text-lg font-extrabold">Add demo officer</h2><Label title="Name"><input name="name" className={field} maxLength={80} required/></Label><Label title="Department"><select name="department" className={field}>{departments.map(d => <option key={d}>{d}</option>)}</select></Label><button className={primary}>Add officer</button></form></div>
}

export default function App() {
  const [store, setStore] = useState(load)
  const [page, setPage] = useState<Page>('home')
  const [role, setRole] = useState<Role | null>(null)
  const [tab, setTab] = useState<Tab>('Complaints')
  const [selected, setSelected] = useState('')
  const [track, setTrack] = useState('')
  const [notFound, setNotFound] = useState(false)
  const [notice, setNotice] = useState('')
  const [storageError, setStorageError] = useState(false)
  useEffect(() => {
    try { localStorage.setItem('civicai-demo-v1', JSON.stringify(store)); setStorageError(false) }
    catch { setStorageError(true) }
  }, [store])
  useEffect(() => {
    document.title = 'CivicAI — Civic Operations & Issue Intelligence'
  }, [])
  useEffect(() => {
    window.scrollTo(0, 0)
    if (page !== 'home') document.getElementById('page-title')?.focus({ preventScroll: true })
  }, [page])
  function go(next: Page) { setNotice(''); setNotFound(false); setPage(next) }
  function enter(next: Role) { setRole(next); setTab(next === 'System Administrator' ? 'Analytics' : 'Complaints'); go('workspace') }
  function open(id: string) { setSelected(id); go('detail') }
  function updateIssue(changes: Partial<Issue>, label: string) {
    if (!role || role === 'Citizen') return
    setStore(s => ({ ...s, issues: s.issues.map(i => i.id !== selected ? i : { ...i, ...changes, events: [...i.events, event(label)] }), audit: [event(`${role} · ${selected} · ${label}`), ...s.audit] }))
    setNotice(`${label} · Saved to this browser`)
  }
  const issue = store.issues.find(i => i.id === selected)
  const nav: Tab[] = role === 'System Administrator' ? ['Analytics', 'Complaints', 'Officers', 'Departments', 'Audit log'] : role === 'Department Administrator' ? ['Complaints', 'Officers', 'Notifications'] : ['Complaints', 'Notifications']
  const overview = [
    ['Total complaints', store.issues.length],
    ['Pending review', store.issues.filter(i => i.decision === 'Pending review').length],
    ['In progress', store.issues.filter(i => i.status === 'In progress').length],
    ['Resolved', store.issues.filter(i => i.status === 'Resolved').length],
  ] as const
  const title = page === 'login' ? 'Choose your demo portal' : page === 'submit' ? 'Submit a complaint' : page === 'track' ? 'Track a complaint' : page === 'detail' ? issue?.id ?? 'Complaint not found' : role ?? 'Choose your demo portal'
  return <div className="flex min-h-screen flex-col">
    <header className="border-b border-[#25364a] bg-night text-white">
      <div className={`${wrap} flex min-h-[72px] flex-wrap items-center justify-between gap-2 py-2 md:gap-8`}><Brand onClick={() => go('home')}/>
        <nav aria-label="Main navigation" className="order-3 flex w-full flex-wrap items-center justify-center gap-x-5 md:order-none md:w-auto lg:gap-x-8">
          {page === 'home' ? <><a className="inline-flex min-h-11 items-center text-sm font-semibold text-[#c8d5e1] hover:text-mint" href="#how-it-works">How it works</a><a className="inline-flex min-h-11 items-center text-sm font-semibold text-[#c8d5e1] hover:text-mint" href="#portals">Portals</a></> : <button className="min-h-11 text-sm font-semibold text-[#c8d5e1] hover:text-mint" onClick={() => go('home')}>Home</button>}
          <button className="min-h-11 text-sm font-semibold text-[#c8d5e1] hover:text-mint" onClick={() => go('track')}>Track complaint</button>
        </nav>
        <div className="flex gap-2">{role && <button className={`${dark} hidden sm:inline-flex`} onClick={() => { setRole(null); go('home') }}>Exit demo</button>}<button className={dark} onClick={() => go(role ? 'workspace' : 'login')}>{role ? 'Workspace' : 'Portal login'}<Icon name="up" size={15}/></button></div>
      </div>
    </header>
    <main className="flex-1">
      {page === 'home' ? <Landing go={go} enter={enter} store={store}/> : <div className={`${wrap} py-9 sm:py-12`}>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className={`${overline} text-[#12695c]`}>{page === 'workspace' ? 'Demo workspace' : 'CivicAI · Citizen services'}</p><h1 tabIndex={-1} id="page-title" className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1><p className="mt-3 max-w-2xl text-muted">{page === 'login' ? 'Try any role without credentials. The demo does not provide secure authentication or server-side access control.' : page === 'track' ? 'Enter a complaint ID to see the latest status and timeline.' : page === 'submit' ? 'Tell us what needs attention. Your original text is preserved, and this report stays in this browser.' : page === 'workspace' ? 'Explore connected workflows using data saved in this browser.' : 'View the original complaint and progress updates.'}</p></div>
          {page === 'workspace' && <div className="flex flex-wrap gap-2"><button className={light} onClick={() => go('login')}>Switch role</button><button className={`${light} sm:hidden`} onClick={() => { setRole(null); go('home') }}>Exit demo</button>{role === 'Citizen' && <button className={primary} onClick={() => go('submit')}><Icon name="plus" size={17}/> New complaint</button>}</div>}
          {page === 'detail' && <button className={light} onClick={() => go(role ? 'workspace' : 'track')}>{role ? 'Back to workspace' : 'Track another complaint'}</button>}
        </div>
        {storageError && <p role="alert" className="mb-4 rounded-lg bg-[#fff1d6] p-3 text-sm text-[#774b00]">Browser storage is full or unavailable. New changes are only kept until you reload.</p>}
        {notice && <p role="status" className="mb-4 rounded-lg bg-[#dcf5eb] p-3 text-sm font-bold text-[#155d48]">{notice}</p>}
        {page === 'login' && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{roles.map((r, i) => <button className={`${card} text-left hover:border-[#368f80]`} onClick={() => enter(r)} key={r}><span className="text-[#12695c]"><Icon name={roleIcons[i]}/></span><strong className="mt-3 block">{r}</strong><span className="mt-2 block text-sm text-muted">{roleCopy[i]}</span></button>)}</div>}
        {page === 'submit' && <Submit onSubmit={draft => { setStore(s => ({ ...s, issues: [{ ...draft, ...assess(draft.text, draft.address, draft.zone, s.issues) }, ...s.issues], audit: [event(`Citizen · ${draft.id} · Submitted`), ...s.audit] })); open(draft.id); setNotice(`Complaint submitted. Your tracking ID is ${draft.id}.`) }}/>}
        {page === 'track' && <form className={`${card} max-w-xl`} onSubmit={e => { e.preventDefault(); const id = track.trim().toUpperCase(); if (store.issues.some(i => i.id === id)) open(id); else setNotFound(true) }}><Label title="Complaint ID"><input className={field} value={track} onChange={e => { setTrack(e.target.value); setNotFound(false) }} required placeholder="e.g. CIV-1041"/></Label><div className="mt-4 flex flex-wrap gap-2"><button className={primary}><Icon name="search" size={17}/> Find complaint</button><button type="button" className={light} onClick={() => open('CIV-1041')}>View sample</button></div>{notFound && <p role="alert" className="mt-3 text-sm font-bold text-red-800">No complaint found. Check the ID and try again.</p>}</form>}
        {page === 'detail' && issue && <IssueDetails issue={issue} role={role} store={store} save={updateIssue}/>}
        {page === 'workspace' && role && <>
          <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{overview.map(([label, value]) => <div className={card} key={label}><p className="text-sm font-semibold text-muted">{label}</p><p className="mt-1 font-display text-3xl font-extrabold">{value}</p></div>)}</div>
          <nav aria-label="Workspace sections" className="mb-5 flex flex-wrap gap-2">{nav.map(t => <button key={t} className={tab === t ? primary : light} aria-pressed={tab === t} onClick={() => { setTab(t); setNotice('') }}>{t === 'Notifications' && <Icon name="bell" size={16}/>} {t}</button>)}</nav>
          {tab === 'Complaints' && <IssueTable issues={store.issues} staff={store.staff} open={open} officerView={role !== 'Citizen'}/>}
          {tab === 'Analytics' && <Analytics issues={store.issues}/>}
          {tab === 'Officers' && <Officers store={store} add={staff => { setStore(s => ({ ...s, staff: [...s.staff, staff], audit: [event(`${role} · Added officer ${staff.name}`), ...s.audit] })); setNotice(`${staff.name} added`) }}/>}
          {tab === 'Departments' && <div className="grid gap-4 md:grid-cols-3">{departments.map(d => <form key={d} className={card} onSubmit={e => { e.preventDefault(); const lead = String(new FormData(e.currentTarget).get('lead')); setStore(s => ({ ...s, leads: { ...s.leads, [d]: lead }, audit: [event(`${role} · Updated ${d} department lead`), ...s.audit] })); setNotice(`${d} department saved`) }}><h2 className="font-display text-lg font-extrabold">{d}</h2><p className="my-3 text-sm text-muted">{store.issues.filter(i => i.department === d).length} assigned complaints</p><Label title="Department lead"><select name="lead" className={field} defaultValue={store.leads[d]}>{store.staff.filter(s => s.department === d).map(s => <option key={s.id}>{s.name}</option>)}</select></Label><button className={`${primary} mt-4`}>Save department</button></form>)}</div>}
          {tab === 'Audit log' && <section className={card}><h2 className="font-display text-lg font-extrabold">Audit history</h2><ul className="mt-3 divide-y divide-line">{store.audit.map((entry, i) => <li className="py-3 text-sm" key={i}><strong>{entry.label}</strong><p className="text-muted">{dateLabel(entry.date)}</p></li>)}</ul></section>}
          {tab === 'Notifications' && <section className={card}><h2 className="font-display text-lg font-extrabold">Recent complaint updates</h2><ul className="mt-3 divide-y divide-line">{store.issues.flatMap(i => i.events.map(e => ({ ...e, id: i.id }))).sort((a, b) => b.date.localeCompare(a.date)).map((entry, i) => <li key={i}><button className="flex min-h-11 w-full flex-wrap justify-between gap-2 rounded-lg px-2 py-3 text-left text-sm hover:bg-[#f0f7f6]" onClick={() => open(entry.id)}><strong>{entry.id} · {entry.label}</strong><span className="text-muted">{dateLabel(entry.date)}</span></button></li>)}</ul></section>}
        </>}
      </div>}
    </main>
    <footer className="bg-night text-[#c8d5e1]"><div className={`${wrap} flex flex-wrap items-center justify-between gap-3 py-5`}><Brand onClick={() => go('home')}/><p className="text-sm">Frontend demo · Data stays in this browser</p></div></footer>
  </div>
}
