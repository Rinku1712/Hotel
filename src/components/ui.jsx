import {Link,NavLink} from 'react-router-dom';
import {useState,useEffect} from 'react';
import {motion} from 'framer-motion';
import {Menu,X,Users,Maximize2,BedDouble,Instagram,Facebook,Twitter} from 'lucide-react';
import {NAV} from '../data/data';import {inr} from '../utils/format';
export const Reveal=({children,className=''})=><motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.7}}>{children}</motion.div>;
export const Btn=({to,children,v='gold',className='',...p})=>{const c=`inline-block px-7 py-3 text-xs tracking-widest uppercase transition-colors ${{gold:'bg-gold text-white hover:bg-charcoal',dark:'bg-charcoal text-white hover:bg-gold',line:'border border-white text-white hover:bg-white hover:text-charcoal',out:'border border-charcoal hover:bg-charcoal hover:text-white'}[v]} ${className}`;return to?<Link to={to} className={c} {...p}>{children}</Link>:<button className={c} {...p}>{children}</button>};
export const Title=({t,sub,center})=><div className={`mb-12 max-w-2xl ${center?'text-center mx-auto':''}`}><h2 className="text-4xl md:text-5xl">{t}</h2>{sub&&<p className="mt-4 text-charcoal/70 leading-relaxed">{sub}</p>}</div>;
export const Sec=({children,className=''})=><section className={`max-w-7xl mx-auto px-5 md:px-10 py-20 ${className}`}>{children}</section>;
export function PageHead({title,sub,img}){useEffect(()=>{document.title=`${title} | The Grand Aurelia`;window.scrollTo(0,0)},[title]);
 return <header className="relative h-[55vh] min-h-[340px] flex items-end"><img src={img} alt="" className="absolute inset-0 w-full h-full object-cover"/><div className="absolute inset-0 bg-black/45"/><div className="relative max-w-7xl mx-auto w-full px-5 md:px-10 pb-14 text-white"><h1 className="text-5xl md:text-6xl">{title}</h1>{sub&&<p className="mt-3 max-w-xl text-white/85">{sub}</p>}</div></header>}
export function Navbar(){const [o,setO]=useState(false);const [s,setS]=useState(false);
 useEffect(()=>{const f=()=>setS(scrollY>40);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
 return <nav className={`fixed top-0 inset-x-0 z-40 transition-colors ${s||o?'bg-ivory shadow-sm text-charcoal':'bg-transparent text-white'}`}><div className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
 <Link to="/" onClick={()=>setO(false)} className="font-serif text-2xl tracking-wide">The Grand <span className="text-gold">Aurelia</span></Link>
 <div className="hidden lg:flex gap-7 text-[13px] tracking-wider">{NAV.map(([p,l])=><NavLink key={p} to={p} className={({isActive})=>`hover:text-gold transition ${isActive?'text-gold':''}`}>{l}</NavLink>)}</div>
 <div className="flex items-center gap-3"><Btn to="/booking" className="hidden sm:inline-block !py-2.5">Book</Btn><button className="lg:hidden" aria-label="Menu" onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></div></div>
 {o&&<div className="lg:hidden bg-ivory text-charcoal px-5 pb-6 flex flex-col gap-4 border-t border-beige">{NAV.map(([p,l])=><Link key={p} to={p} onClick={()=>setO(false)} className="pt-3">{l}</Link>)}<Btn to="/booking" onClick={()=>setO(false)}>Book your stay</Btn></div>}</nav>}
export const Footer=()=><footer className="bg-charcoal text-white/75"><div className="max-w-7xl mx-auto px-5 md:px-10 py-16 grid gap-10 md:grid-cols-4">
 <div><p className="font-serif text-2xl text-white">The Grand Aurelia</p><p className="mt-3 text-sm">Luxury hotel & resort. Timeless hospitality since 1998.</p><div className="flex gap-4 mt-5"><Instagram size={18}/><Facebook size={18}/><Twitter size={18}/></div></div>
 <div><p className="text-white mb-3">Explore</p>{NAV.slice(1,5).map(([p,l])=><Link key={p} to={p} className="block text-sm py-1 hover:text-gold">{l}</Link>)}</div>
 <div><p className="text-white mb-3">Hotel</p>{[['/gallery','Gallery'],['/about','About'],['/contact','Contact'],['/admin','Admin demo']].map(([p,l])=><Link key={p} to={p} className="block text-sm py-1 hover:text-gold">{l}</Link>)}</div>
 <div className="text-sm"><p className="text-white mb-3">Contact</p><p>1 Aurelia Marg, Connaught Place, New Delhi 110001</p><p className="mt-2">+91 11 4000 1000</p><p>stay@grandaurelia.example</p></div></div>
 <p className="border-t border-white/10 text-center text-xs py-5">© 2026 The Grand Aurelia. Demo website – no real reservations are made.</p></footer>;
export const RoomCard=({r,i=0})=><Reveal><article className="grid md:grid-cols-2 bg-white"><img src={r.img} alt={r.name} loading="lazy" className={`w-full h-72 md:h-full min-h-[300px] object-cover ${i%2?'md:order-2':''}`}/>
 <div className="p-8 md:p-10 flex flex-col"><h3 className="text-3xl">{r.name}</h3><p className="mt-3 text-charcoal/70 leading-relaxed">{r.desc}</p>
 <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm"><span className="flex gap-1.5 items-center"><Maximize2 size={14} className="text-gold"/>{r.size}</span><span className="flex gap-1.5 items-center"><Users size={14} className="text-gold"/>{r.guests} guests</span><span className="flex gap-1.5 items-center"><BedDouble size={14} className="text-gold"/>{r.bed}</span></div>
 <p className="mt-4 text-sm text-charcoal/60">{r.amenities.slice(0,4).join(' · ')}</p>
 <div className="mt-auto pt-6 flex flex-wrap items-center gap-4"><p><span className="font-serif text-3xl">{inr(r.price)}</span> <span className="text-sm text-charcoal/60">/ night</span></p><Btn to={`/rooms/${r.id}`} v="out">View details</Btn><Btn to={`/booking?room=${r.id}`}>Book now</Btn></div></div></article></Reveal>;
