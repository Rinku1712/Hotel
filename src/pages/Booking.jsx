import {useState,useMemo} from 'react';import {useSearchParams,Link} from 'react-router-dom';import {CheckCircle2} from 'lucide-react';
import {PageHead,Sec,Btn} from '../components/ui';import {ROOMS,I,SEED_BOOKINGS} from '../data/data';import useLocal from '../hooks/useLocal';import {inr,nightsBetween,ref,today} from '../utils/format';
export default function Booking(){const [p]=useSearchParams();const [bookings,setBookings]=useLocal('ga_bookings',SEED_BOOKINGS);
 const [f,setF]=useState({in:p.get('in')||today(1),out:p.get('out')||today(3),a:+p.get('a')||2,c:+p.get('c')||0,r:+p.get('r')||1,room:p.get('room')||'deluxe',name:'',email:'',phone:'',note:''});
 const [err,setErr]=useState({});const [done,setDone]=useState(null);const [busy,setBusy]=useState(false);
 const room=ROOMS.find(r=>r.id===f.room);const nights=nightsBetween(f.in,f.out);
 const calc=useMemo(()=>{const sub=nights*room.price*f.r;const tax=Math.round(sub*.18);return {sub,tax,total:sub+tax}},[nights,room,f.r]);
 const set=k=>e=>setF({...f,[k]:e.target.value});
 const submit=e=>{e.preventDefault();const x={};
  if(nights<1)x.out='Check-out must be after check-in.';if(f.name.trim().length<2)x.name='Enter your full name.';
  if(!/\S+@\S+\.\S+/.test(f.email))x.email='Enter a valid email.';if(!/^[+\d\s-]{8,15}$/.test(f.phone))x.phone='Enter a valid phone number.';
  if(+f.a+ +f.c>room.guests*f.r)x.a=`${room.name} fits ${room.guests} guests per room. Add rooms or pick a larger room.`;
  setErr(x);if(Object.keys(x).length)return;setBusy(true);
  setTimeout(()=>{const b={ref:ref(),name:f.name,email:f.email,phone:f.phone,room:room.name,checkIn:f.in,checkOut:f.out,guests:+f.a+ +f.c,total:calc.total,status:'Pending'};setBookings([b,...bookings]);setDone(b);setBusy(false);window.scrollTo(0,0)},900)};
 if(done)return <main><PageHead title="Booking received" img={I.lobby}/><Sec className="max-w-2xl text-center"><CheckCircle2 size={56} className="mx-auto text-gold" strokeWidth={1.2}/><h2 className="text-4xl mt-4">Thank you, {done.name}</h2><p className="mt-3 text-charcoal/70">Your demo booking reference is</p><p className="font-serif text-5xl text-gold my-3">{done.ref}</p>
 <p className="text-sm text-charcoal/70">{done.room} · {done.checkIn} to {done.checkOut} · {inr(done.total)}</p><p className="mt-6 text-xs bg-beige p-3">This is a demonstration. No reservation has been made and no payment was taken. The booking is saved in your browser only.</p><div className="mt-8 flex gap-4 justify-center"><Btn to="/" v="out">Back home</Btn><Btn to="/admin">View in admin demo</Btn></div></Sec></main>;
 const Fld=({k,l,t='text',...r})=><label className="block text-sm">{l}<input type={t} value={f[k]} onChange={set(k)} className="field mt-1" {...r}/>{err[k]&&<span className="text-red-700 text-xs">{err[k]}</span>}</label>;
 return <main><PageHead title="Book your stay" sub="Demo booking – no payment is taken." img={I.r3}/><Sec><form onSubmit={submit} className="grid lg:grid-cols-3 gap-6 sm:gap-10"><div className="lg:col-span-2 space-y-6 sm:space-y-8">
 <div className="bg-white p-4 sm:p-6 grid sm:grid-cols-2 gap-4"><Fld k="in" l="Check-in" t="date" min={today()}/><Fld k="out" l="Check-out" t="date" min={f.in}/>
 {[['a','Adults',[1,2,3,4,5,6]],['c','Children',[0,1,2,3,4]],['r','Rooms',[1,2,3,4]]].map(([k,l,o])=><label key={k} className="block text-sm">{l}<select value={f[k]} onChange={set(k)} className="field mt-1">{o.map(n=><option key={n}>{n}</option>)}</select>{k==='a'&&err.a&&<span className="text-red-700 text-xs">{err.a}</span>}</label>)}
 <label className="block text-sm">Room<select value={f.room} onChange={set('room')} className="field mt-1">{ROOMS.map(r=><option key={r.id} value={r.id}>{r.name} – {inr(r.price)}</option>)}</select></label></div>
 <div className="bg-white p-4 sm:p-6 grid sm:grid-cols-2 gap-4"><Fld k="name" l="Full name"/><Fld k="email" l="Email" t="email"/><Fld k="phone" l="Phone"/><Fld k="note" l="Special requests (optional)"/></div></div>
 <aside className="bg-charcoal text-white p-5 sm:p-8 h-fit lg:sticky top-28"><img src={room.img} alt="" className="aspect-[16/10] object-cover w-full mb-5"/><h3 className="text-3xl">{room.name}</h3><dl className="mt-4 text-sm space-y-2 text-white/80">
 {[['Nights',nights],['Guests',`${+f.a+ +f.c} · ${f.r} room(s)`],['Room charge',inr(calc.sub)],['GST (18%)',inr(calc.tax)]].map(([a,b])=><div key={a} className="flex justify-between"><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
 <p className="flex justify-between border-t border-white/20 mt-4 pt-4 font-serif text-3xl"><span>Total</span><span>{inr(calc.total)}</span></p><button disabled={busy} className="w-full mt-6 bg-gold py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-charcoal transition disabled:opacity-60">{busy?'Confirming…':'Confirm booking'}</button></aside></form></Sec></main>}
