const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export function setToken(token: string | null) { token ? sessionStorage.setItem('hk_access', token) : sessionStorage.removeItem('hk_access'); }
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers); const token = sessionStorage.getItem('hk_access');
  if (token) headers.set('Authorization', 'Bearer ' + token);
  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const response = await fetch(API + path, {...options, headers});
  const body = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.error || 'Request failed (' + response.status + ')');
  return body as T;
}
export type Overview = { counts: {projects:number;vendors:number;items:number;purchaseOrders:number;deliveries:number;invoices:number;payments:number}; recentPurchaseOrders:any[]; deliveredByItem:{itemId:string;item:string;unit:string;quantity:number}[] };
export const money = (n:any) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n||0));
export const date = (v?:string) => v ? new Date(v).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}) : '—';
export const label = (v='') => v.toLowerCase().replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());