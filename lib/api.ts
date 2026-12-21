import {API_ROOT} from "./config";
export class ApiError extends Error { code:string; status:number; details:any; constructor(message:string,code:string,status:number,details:any){super(message);this.code=code;this.status=status;this.details=details;} }
export async function api<T=any>(path:string, init:RequestInit={}):Promise<T>{
 const headers=new Headers(init.headers); if(init.body)headers.set("Content-Type","application/json");
 let res:Response; try{res=await fetch(`${API_ROOT}${path}`,{...init,headers,cache:"no-store"});}catch{throw new ApiError("You're offline. Check your connection and try again.","NETWORK_ERROR",0,null);}
 let json:any; try{json=await res.json()}catch{throw new ApiError("Something went wrong. Please try again.","BAD_RESPONSE",res.status,null);}
 if(!res.ok||json?.ok===false){const e=json?.error||{};throw new ApiError(e.message||"Something went wrong. Please try again.",e.code||"UNKNOWN",res.status,e.details);}
 return json?.data??json;
}
export const money=(p?:number|null)=>p==null?"":new Intl.NumberFormat("en-PK",{style:"currency",currency:"PKR",maximumFractionDigits:0}).format(p/100).replace("PKR","Rs.");
export const imageUrl = (u?: string | null) => {
  if (!u) return "";
  if (u.startsWith("http://") || u.startsWith("https://")) return u;
  return `${API_ROOT}${u.startsWith("/") ? u : `/${u}`}`;
};
