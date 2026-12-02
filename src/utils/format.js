export const inr=n=>'₹'+Number(n).toLocaleString('en-IN');
export const nightsBetween=(a,b)=>a&&b?Math.max(0,Math.round((new Date(b)-new Date(a))/864e5)):0;
export const ref=()=>'GA-'+Math.random().toString(36).slice(2,8).toUpperCase();
export const today=(d=0)=>{const x=new Date();x.setDate(x.getDate()+d);return x.toISOString().slice(0,10)};
