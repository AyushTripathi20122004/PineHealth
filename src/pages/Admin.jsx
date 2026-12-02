import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Check, ClipboardList, House, ImagePlus, LayoutDashboard, Menu, Plus, Search, ShieldCheck, Trash2, Video, X } from 'lucide-react'
import { money } from '../data/siteData'
import './Admin.css'

const BOOKING_KEY = 'pine-hearth-admin-bookings'
const COTTAGE_KEY = 'pine-hearth-admin-cottages'
const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] } }
const sampleBookings = [
 {id:'PH-1048',guest:'Aarav Sharma',email:'aarav@example.com',cottage:'The Cedar Nest',checkIn:'2026-12-08',checkOut:'2026-12-11',guests:2,total:23400,status:'Confirmed',payment:'Paid'},
 {id:'PH-1047',guest:'Meera Kapoor',email:'meera@example.com',cottage:'Pine & Peaks',checkIn:'2026-12-12',checkOut:'2026-12-14',guests:4,total:25000,status:'Confirmed',payment:'Pay at hotel'},
 {id:'PH-1046',guest:'Kabir Verma',email:'kabir@example.com',cottage:'The A-Frame',checkIn:'2026-12-04',checkOut:'2026-12-06',guests:2,total:19600,status:'Cancelled',payment:'Refunded'}
]
const sampleCottages = [
 {id:'cedar',name:'The Cedar Nest',rooms:1,price:7800,facilities:['Bedroom','Living room'],images:[],video:''},
 {id:'peaks',name:'Pine & Peaks',rooms:2,price:12500,facilities:['Bedrooms','Hall','Balcony'],images:[],video:''},
 {id:'aframe',name:'The A-Frame',rooms:1,price:9800,facilities:['Bedroom','Garden'],images:[],video:''}
]
const facilityOptions = ['Bedroom','Living room','Hall','Kitchen','Garden','Balcony','Dining area','Private pool','Parking','Bonfire']

export default function Admin(){
 const [tab,setTab]=useState('Overview')
 const [mobile,setMobile]=useState(false)
 const [bookings,setBookings]=useState(()=>read(BOOKING_KEY).length?read(BOOKING_KEY):sampleBookings)
 const [cottages,setCottages]=useState(()=>read(COTTAGE_KEY).length?read(COTTAGE_KEY):sampleCottages)
 const [query,setQuery]=useState('')
 const [status,setStatus]=useState('All')
 const [adding,setAdding]=useState(false)
 const [notice,setNotice]=useState('')
 const [form,setForm]=useState({name:'',description:'',rooms:'1',price:'',facilities:[],images:[],video:''})
 const saveBookings=(next)=>{setBookings(next);localStorage.setItem(BOOKING_KEY,JSON.stringify(next))}
 const saveCottages=(next)=>{setCottages(next);localStorage.setItem(COTTAGE_KEY,JSON.stringify(next))}
 const active=bookings.filter(b=>b.status!=='Cancelled')
 const revenue=bookings.filter(b=>b.payment==='Paid'&&b.status!=='Cancelled').reduce((n,b)=>n+Number(b.total||0),0)
 const visible=useMemo(()=>bookings.filter(b=>[b.id,b.guest,b.email,b.cottage].join(' ').toLowerCase().includes(query.toLowerCase())&&(status==='All'||b.status===status)),[bookings,query,status])
 const cancel=(id)=>{const item=bookings.find(b=>b.id===id);if(!item||item.status==='Cancelled')return;if(!window.confirm('Cancel booking '+id+' for '+item.guest+'?'))return;saveBookings(bookings.map(b=>b.id===id?{...b,status:'Cancelled'}:b));setNotice('Booking '+id+' cancelled.')}
 const uploadImages=async(files)=>{const selected=Array.from(files||[]);if(selected.reduce((sum,file)=>sum+file.size,0)>2*1024*1024){setNotice('Please keep the total image size under 2 MB in this preview.');return;}try{const images=await Promise.all(selected.map(file=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)})));setForm(current=>({...current,images}));}catch{setNotice('Unable to read one of the selected images.')}};
 const addCottage=(e)=>{e.preventDefault();const item={id:'cottage-'+Date.now(),...form,rooms:Number(form.rooms),price:Number(form.price),images:form.images.split('\n').map(x=>x.trim()).filter(Boolean)};saveCottages([item,...cottages]);setForm({name:'',description:'',rooms:'1',price:'',facilities:[],images:'',video:''});setAdding(false);setTab('Cottages');setNotice(item.name+' added to cottage inventory.')}
 const toggle=(name)=>setForm(f=>({...f,facilities:f.facilities.includes(name)?f.facilities.filter(x=>x!==name):[...f.facilities,name]}))
 const tabs=[['Overview',LayoutDashboard],['Bookings',ClipboardList],['Cottages',House]]
 return <div className="admin-shell">
  <aside className={'admin-sidebar '+(mobile?'open':'')}>
   <Link to="/" className="admin-brand"><span className="admin-mark"><House size={19}/></span><span>PINE <i>&</i> HEARTH<small>ADMINISTRATION</small></span></Link>
   <div className="admin-workspace"><span className="admin-avatar">PH</span><span><b>Property workspace</b><small>Mashobra · Himachal</small></span></div>
   <label className="admin-nav-label">WORKSPACE</label>
   <nav>{tabs.map(([name,Icon])=><button key={name} className={tab===name?'selected':''} onClick={()=>{setTab(name);setAdding(false);setMobile(false)}}><Icon size={17}/>{name}{name==='Bookings'&&<small>{active.length}</small>}</button>)}</nav>
   <div className="admin-sidebar-bottom"><Link to="/">↙ Back to website</Link><div><span className="admin-avatar">AD</span><span><b>Administrator</b><small>Property manager</small></span></div></div>
  </aside>
  <main className="admin-main">
   <header className="admin-topbar"><button className="admin-menu" onClick={()=>setMobile(!mobile)}><Menu/></button><div><small>PINE & HEARTH / {tab.toUpperCase()}</small><h1>{tab==='Overview'?'Good afternoon.':tab==='Bookings'?'Booking orders':adding?'Add a cottage':'Your cottages'}</h1></div><span className="admin-top-profile">AD</span></header>
   <div className="admin-content">
    <div className="admin-preview-note"><ShieldCheck size={15}/> Preview workspace · Changes are saved in this browser until the backend is connected.</div>
    {notice&&<div className="admin-notice"><Check size={15}/>{notice}<button onClick={()=>setNotice('')}><X size={15}/></button></div>}
    {tab==='Overview'&&<>
     <div className="admin-intro-row"><div><small>PROPERTY AT A GLANCE</small><p>A quiet overview of how your stay business is doing.</p></div><button className="admin-primary" onClick={()=>{setTab('Cottages');setAdding(true)}}><Plus size={16}/> Add cottage</button></div>
     <div className="admin-stats"><Stat icon={ClipboardList} label="Total bookings" value={bookings.length} note={active.length+' active reservations'}/><Stat icon={CalendarDays} label="Confirmed stays" value={active.filter(b=>b.status==='Confirmed').length} note="Across all cottages"/><Stat icon={House} label="Cottages listed" value={cottages.length} note="In your inventory"/><Stat icon={CalendarDays} label="Collected revenue" value={money(revenue)} note="Paid bookings only"/></div>
     <section className="admin-panel"><div className="admin-panel-head"><div><small>THE LATEST</small><h2>Recent booking orders</h2></div><button onClick={()=>setTab('Bookings')}>View all <ArrowUpRight size={15}/></button></div><Orders rows={bookings.slice(0,4)} cancel={cancel}/></section>
     <section className="admin-panel"><div className="admin-panel-head"><div><small>YOUR COLLECTION</small><h2>Cottage inventory</h2></div><button onClick={()=>setTab('Cottages')}>Manage cottages <ArrowUpRight size={15}/></button></div>{cottages.slice(0,4).map(c=><div className="admin-inventory" key={c.id}><House size={18}/><span><b>{c.name}</b><small>{c.rooms} rooms · {c.facilities?.length||0} facilities</small></span><strong>{money(c.price)} <small>/ night</small></strong></div>)}</section>
    </>}
    {tab==='Bookings'&&<><div className="admin-intro-row"><div><small>RESERVATION MANAGEMENT</small><p>Review guest details, stay dates and payment status.</p></div><span>{bookings.length} orders</span></div><section className="admin-panel"><div className="admin-toolbar"><label><Search size={17}/><input placeholder="Search guest, cottage or order ID" value={query} onChange={e=>setQuery(e.target.value)}/></label><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Confirmed</option><option>Cancelled</option><option>Pending</option></select></div><Orders rows={visible} cancel={cancel}/>{!visible.length&&<div className="admin-empty">No booking orders found.</div>}</section></>}
    {tab==='Cottages'&&!adding&&<><div className="admin-intro-row"><div><small>STAY COLLECTION</small><p>Keep accommodation details and pricing up to date.</p></div><button className="admin-primary" onClick={()=>setAdding(true)}><Plus size={16}/> Add new cottage</button></div><section className="admin-panel"><div className="admin-panel-head"><div><small>INVENTORY</small><h2>All cottages · {cottages.length}</h2></div></div><div className="admin-cottage-grid">{cottages.map(c=><article key={c.id}><div className="admin-cottage-image">{c.images?.[0]?<img src={c.images[0]} alt={c.name}/>:<House size={28}/>}</div><div className="admin-cottage-details"><small>{c.rooms} ROOMS · {c.facilities?.length||0} FACILITIES</small><h3>{c.name}</h3><p>{c.description||'No description added.'}</p><b>{money(c.price)} <small>/ night</small></b>{c.video&&<a href={c.video} target="_blank" rel="noreferrer">View cottage video ↗</a>}</div></article>)}</div></section></>}
    {tab==='Cottages'&&adding&&<><div className="admin-intro-row"><div><small>NEW LISTING</small><p>Add the details guests need before choosing their stay.</p></div><button className="admin-back" onClick={()=>setAdding(false)}>Back to cottages</button></div><form className="admin-form" onSubmit={addCottage}>
     <section className="admin-panel"><small>01 · THE ESSENTIALS</small><h2>Tell us about the cottage</h2><label>Cottage name<input required maxLength="80" placeholder="e.g. The Orchard Retreat" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Description<textarea required rows="4" placeholder="Describe the cottage, its atmosphere and what makes it special..." value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label></section>
     <section className="admin-panel"><small>02 · SPACE & COMFORT</small><h2>What does it include?</h2><div className="admin-form-two"><label>Number of rooms<input type="number" min="1" required value={form.rooms} onChange={e=>setForm({...form,rooms:e.target.value})}/></label><label>Price per night (INR)<input type="number" min="1" required placeholder="7800" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label></div><label className="admin-facility-title">Facilities & areas</label><p className="admin-help">Select the spaces and amenities available in this cottage.</p><div className="admin-facilities">{facilityOptions.map(f=><label key={f} className={form.facilities.includes(f)?'chosen':''}><input type="checkbox" checked={form.facilities.includes(f)} onChange={()=>toggle(f)}/>{form.facilities.includes(f)?<Check size={13}/>:<Plus size={13}/>} {f}</label>)}</div></section>
     <section className="admin-panel"><small>03 · VISUAL STORY</small><h2>Photos & video</h2><label><span><ImagePlus size={15}/> Upload cottage images</span><input type="file" accept="image/*" multiple onChange={e=>uploadImages(e.target.files)}/><small>Choose multiple images. Preview storage limit: 2 MB total.</small></label><div className="admin-image-previews">{form.images.map((image,index)=><img key={index} src={image} alt={'Selected cottage '+(index+1)}/>)}</div><label><span><Video size={15}/> Cottage video URL · optional</span><input type="url" placeholder="https://... (YouTube, Vimeo or hosted video)" value={form.video} onChange={e=>setForm({...form,video:e.target.value})}/></label></section>
     <div className="admin-form-actions"><button type="button" className="admin-back" onClick={()=>setAdding(false)}>Discard</button><button type="submit" className="admin-primary"><Plus size={16}/> Save cottage</button></div>
    </form></>}
    <footer className="admin-footer">© 2026 PINE & HEARTH <span>MADE FOR SLOWER MOUNTAIN DAYS</span></footer>
   </div>
  </main>
 </div>
}
function Stat({icon:Icon,label,value,note}){return <article className="admin-stat"><span><Icon size={18}/></span><small>{label}</small><strong>{value}</strong><em>{note}</em></article>}
function Orders({rows,cancel}){return <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>ORDER</th><th>GUEST</th><th>COTTAGE & DATES</th><th>AMOUNT</th><th>PAYMENT</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{rows.map(b=><tr key={b.id}><td><b>{b.id}</b></td><td><b>{b.guest}</b><small>{b.email}</small></td><td><b>{b.cottage}</b><small>{b.checkIn} → {b.checkOut} · {b.guests} guests</small></td><td><b>{money(Number(b.total||0))}</b></td><td>{b.payment}</td><td><span className={'admin-status '+b.status.toLowerCase()}>{b.status}</span></td><td>{b.status!=='Cancelled'?<button className="admin-cancel" title="Cancel booking" onClick={()=>cancel(b.id)}><Trash2 size={15}/></button>:'—'}</td></tr>)}</tbody></table></div>}
