const BASE=import.meta.env.VITE_API_URL||'http://localhost:5000/api';
export async function api(path, options={}) {
 const token=localStorage.getItem('kt_token');
 const res=await fetch(`${BASE}${path}`,{...options,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`} : {}),...(options.headers||{})}});
 const data=await res.json().catch(()=>({message:'Unexpected server response'}));
 if(!res.ok) throw new Error(data.message||'Request failed'); return data;
}
export const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n||0);
