export const roles = ['Citizen', 'Municipal Officer', 'Department Administrator', 'System Administrator'] as const
export type Role = typeof roles[number]
export const departments = ['Roads', 'Water Supply', 'Sanitation'] as const
export type Department = typeof departments[number]
export const stages = ['Submitted', 'Assigned', 'In progress', 'Resolved'] as const
export type Status = typeof stages[number]
export const zones = ['Anna Nagar', 'T. Nagar', 'Adyar', 'Velachery', 'Royapuram', 'Other'] as const
export const languages = ['English', 'Tamil', 'Tanglish', 'Hindi'] as const
export type Event = { label: string; date: string }
export type Issue = {
  id: string; text: string; address: string; zone: string; language: string; status: Status;
  department?: Department; officer?: string; photo?: string; evidence?: string;
  decision: 'Pending review' | 'Accepted' | 'Corrected' | 'Rejected';
  prediction: Department; confidence: number; duplicate?: string; events: Event[];
}
export type Staff = { id: string; name: string; department: Department }
export type Store = { issues: Issue[]; staff: Staff[]; leads: Record<Department, string>; audit: Event[] }
export const event = (label: string): Event => ({ label, date: new Date().toISOString() })
export const dateLabel = (date: string) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date))

const dictionary = [
  [/\b(potholes?|ku[z]hi|gaddh?a)\b|குழி|गड्ढ/iu, ' pothole '],
  [/\b(roads?|salai|saalai|sadak|street)\b|சாலை|सड़क/iu, ' road '],
  [/\b(water|thanni|tanni|kudineer|paani)\b|தண்ணீர்|குடிநீர்|पानी/iu, ' water '],
  [/\b(leak\w*|kasivu|pipe\w*)\b|கசிவு|குழாய்|रिसाव|पाइप/iu, ' pipe '],
  [/\b(garbage|trash|rubbish|kuppai|kachra|waste)\b|குப்பை|कचरा/iu, ' garbage '],
  [/\b(bin|dump|overflow\w*)\b|தொட்டி|कूड़ेदान/iu, ' bin '],
] as const
const tokens = (text: string) => new Set([...dictionary.flatMap(([regex, key]) => regex.test(text) ? [key] : []), ...(text.toLowerCase().match(/[\p{L}\p{M}]{4,}/gu) ?? [])])
export function assess(text: string, address: string, zone: string, issues: Issue[]) {
  const language = /[\u0B80-\u0BFF]/.test(text) ? 'Tamil' : /[\u0900-\u097F]/.test(text) ? 'Hindi' : /\b(thanni|tanni|kudineer|kuppai|irukku|salai|saalai|kuzhi|kasivu|illa|enga|vandhu|romba|pannunga)\b/i.test(text) ? 'Tanglish' : 'English'
  const scores = departments.map((prediction, i) => ({ prediction, hits: Number(dictionary[i * 2][0].test(text)) + Number(dictionary[i * 2 + 1][0].test(text)) })).sort((a, b) => b.hits - a.hits)
  const { prediction, hits } = scores[0]
  const words = tokens(text)
  const place = tokens(address)
  const duplicates = issues.filter(issue => issue.zone === zone && issue.status !== 'Resolved').map(issue => {
    const other = tokens(issue.text)
    const nearby = issue.address.toLowerCase().trim() === address.toLowerCase().trim() || [...tokens(issue.address)].some(word => place.has(word))
    const shared = [...words].filter(word => other.has(word))
    return { id: issue.id, score: (shared.filter(word => word.startsWith(' ')).length * .24) + shared.length / Math.max(1, words.size, other.size) * .5 + (nearby ? .24 : 0) }
  }).filter(match => match.score >= .5).sort((a, b) => b.score - a.score)
  return { language, prediction, confidence: !hits ? 38 : scores[1].hits === hits ? 56 : hits === 2 ? 96 : 79, duplicate: duplicates[0]?.id }
}
export function seed(): Store {
  const staff: Staff[] = [
    { id: 'ananya', name: 'Ananya Raman', department: 'Roads' },
    { id: 'arjun', name: 'Arjun Kumar', department: 'Water Supply' },
    { id: 'meera', name: 'Meera Senthil', department: 'Sanitation' },
    { id: 'vikram', name: 'Vikram Iyer', department: 'Roads' },
  ]
  const rows = [
    ['Large pothole near the 2nd Avenue bus stop', '2nd Avenue bus stop', 'Anna Nagar', 0, 2],
    ['குடிநீர் குழாயில் கசிவு உள்ளது', 'South Boag Road', 'T. Nagar', 1, 1],
    ['Kuppai bin romba full ah irukku', 'LB Road Market', 'Adyar', 2, 0],
    ['सड़क पर बड़ा गड्ढा है', 'Vijayanagar Junction', 'Velachery', 0, 3],
    ['Water pipe leaking near the school entrance', 'North Mada Street', 'Royapuram', 1, 3],
    ['Pothole is getting worse at the 2nd Avenue bus stop', '2nd Avenue bus stop', 'Anna Nagar', 0, 0],
  ] as const
  const issues: Issue[] = []
  rows.forEach(([text, address, zone, dep, step], i) => {
    const events = stages.slice(0, step + 1).map((label, j) => ({ label, date: new Date(Date.now() - (i + 4 - j) * 86400000).toISOString() }))
    issues.push({ id: `CIV-104${i + 1}`, text, address, zone, ...assess(text, address, zone, issues), status: stages[step], department: step ? departments[dep] : undefined, officer: step ? staff[dep].id : undefined, decision: step ? 'Accepted' : 'Pending review', events })
  })
  return { issues, staff, leads: { Roads: 'Vikram Iyer', 'Water Supply': 'Arjun Kumar', Sanitation: 'Meera Senthil' }, audit: [event('Demo workspace initialized')] }
}

export function load(): Store {
  try {
    const data = localStorage.getItem('civicai-demo-v1')
    if (data) return JSON.parse(data) as Store
  } catch { /* storage might be unavailable */ }
  return seed()
}
