export const STATUSES = ['Completed', 'Processing', 'Pending', 'Cancelled'];
export const CATEGORIES = ['Electronics', 'Fashion', 'Home & Living', 'Accessories'];
export const statusColors = { Completed: '#15966b', Processing: '#4076e8', Pending: '#d99a24', Cancelled: '#dc5663' };
export const statusBackgrounds = { Completed: '#e4f5ed', Processing: '#e9efff', Pending: '#fff4d9', Cancelled: '#fdebed' };
const products = [
 ['Wireless headphones','Electronics',2499], ['Mechanical keyboard','Electronics',3499], ['Smart watch','Electronics',4999], ['Cotton shirt','Fashion',1299], ['Running shoes','Fashion',2799], ['Classic hoodie','Fashion',1899], ['Desk lamp','Home & Living',1499], ['Ceramic planter','Home & Living',899], ['Cotton bedsheet','Home & Living',1699], ['Travel backpack','Accessories',2199], ['Leather wallet','Accessories',799], ['Sunglasses','Accessories',1199]
];
const names = ['Aarav Sharma','Ananya Das','Rohan Mehta','Isha Patel','Kabir Singh','Meera Rao','Arjun Gupta','Diya Sen','Vihaan Roy','Sara Khan','Aditya Jain','Nisha Bose','Reyansh Shah','Kiara Paul','Dev Verma','Tara Nair','Riya Saha','Neil Kapoor','Sana Ali','Ishaan Ghosh','Priya Dutta','Ayaan Joshi','Rudra Pal','Maya Iyer'];
export const dateKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export function daysAgo(n, base = new Date()) { const d = new Date(base); d.setHours(12,0,0,0); d.setDate(d.getDate()-n); return dateKey(d); }
export const TODAY = daysAgo(0);
export const DEFAULT_START = daysAgo(29);
export const EARLIEST = daysAgo(59);
let seed = 8128;
const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const pick = list => list[Math.floor(random()*list.length)];
const weightedStatus = () => { const r = random(); return r < .64 ? 'Completed' : r < .81 ? 'Processing' : r < .94 ? 'Pending' : 'Cancelled'; };
let id = 10480;
export const orders = [];
for (let day = 59; day >= 0; day--) {
  const count = 2 + Math.floor(random()*5) + (day < 15 ? 2 : 0);
  for (let i=0; i<count; i++) {
    const [product,category,price] = pick(products);
    const quantity = 1+Math.floor(random()*3);
    const customer = pick(names);
    orders.push({id: `ORD-${id++}`, date: daysAgo(day), customer, customerId: names.indexOf(customer)+1, product, category, quantity, amount: price*quantity, status: weightedStatus()});
  }
}
export const currency = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export const number = n => new Intl.NumberFormat('en-IN').format(n);
export const displayDate = key => new Date(`${key}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
export const shortDate = key => new Date(`${key}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
export function filterOrders(source, {start,end,category,status}) { return source.filter(o => (!start || o.date>=start) && (!end || o.date<=end) && (category==='All' || o.category===category) && (status==='All' || o.status===status)); }
export function summarize(source) {
  const completed = source.filter(o=>o.status==='Completed');
  return { revenue: completed.reduce((a,o)=>a+o.amount,0), sales: completed.reduce((a,o)=>a+o.quantity,0), orders:source.length, customers:new Set(source.map(o=>o.customerId)).size };
}
export function trendData(source,start,end) {
  if (!start || !end || start>end) return [];
  const first = new Date(`${start}T12:00:00`), last = new Date(`${end}T12:00:00`);
  const span = Math.round((last-first)/86400000)+1;
  // For long ranges, aggregate by week or month to keep the chart legible.
  const step = span>366 ? 30 : span>90 ? 7 : 1;
  const rows = new Map();
  for(let i=0;i<span;i+=step) { const d = new Date(first); d.setDate(d.getDate()+i); const key = dateKey(d); rows.set(key,{date:key,label:shortDate(key),revenue:0,sales:0}); }
  for(const o of source) { if(o.status!=='Completed') continue; const offset = Math.round((new Date(`${o.date}T12:00:00`)-first)/86400000); const d = new Date(first); d.setDate(d.getDate()+Math.floor(offset/step)*step); const row=rows.get(dateKey(d)); if(row){ row.revenue+=o.amount; row.sales+=o.quantity; } }
  return [...rows.values()];
}
