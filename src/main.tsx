'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { NutritionPlate } from './components/nutrition-plate'
import { BackgroundBotanicals } from './components/background-botanicals'
import { FoodArtwork } from './components/food-artwork'
import {
  Activity, ArrowLeft, ArrowRight, BarChart3, BookOpen, CalendarDays, Check, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, Coffee, Database, Edit3, Flame, Leaf, Minus,
  Plus, Search, Settings, Trash2, Utensils, X, Zap
} from 'lucide-react'

const foods = [
  {id:'pho',name:'Beef pho',alternative:'Phở bò',category:'Vietnamese',kcal:215,protein:13,carbs:24,fat:7,serving:'1 bowl',grams:450},
  {id:'banh-mi',name:'Pork banh mi',alternative:'Bánh mì thịt',category:'Vietnamese',kcal:265,protein:12,carbs:34,fat:9,serving:'1 sandwich',grams:160},
  {id:'com-tam',name:'Broken rice with pork chop',alternative:'Cơm tấm sườn',category:'Vietnamese',kcal:189,protein:11,carbs:25,fat:6,serving:'1 plate',grams:380},
  {id:'bun-bo',name:'Spicy beef noodle soup',alternative:'Bún bò Huế',category:'Vietnamese',kcal:145,protein:9,carbs:18,fat:4,serving:'1 bowl',grams:450},
  {id:'com-ga',name:'Vietnamese chicken rice',alternative:'Cơm gà',category:'Vietnamese',kcal:178,protein:14,carbs:24,fat:4,serving:'1 plate',grams:350},
  {id:'rice',name:'Steamed white rice',alternative:'Cơm trắng',category:'Grains',kcal:130,protein:2.7,carbs:28,fat:.3,serving:'1 cup',grams:158},
  {id:'egg',name:'Boiled egg',alternative:'Trứng luộc',category:'Protein',kcal:155,protein:13,carbs:1.1,fat:11,serving:'1 large egg',grams:50},
  {id:'chicken',name:'Grilled chicken breast',alternative:'Ức gà nướng',category:'Protein',kcal:165,protein:31,carbs:0,fat:3.6,serving:'100 g',grams:100},
  {id:'greens',name:'Garlic stir-fried morning glory',alternative:'Rau muống xào tỏi',category:'Vegetables',kcal:74,protein:3,carbs:7,fat:4,serving:'1 serving',grams:150},
  {id:'yogurt',name:'Greek yogurt',alternative:'Sữa chua Hy Lạp',category:'Dairy',kcal:97,protein:9,carbs:4,fat:5,serving:'1 cup',grams:170},
  {id:'coffee',name:'Vietnamese iced coffee',alternative:'Cà phê sữa đá',category:'Drinks',kcal:95,protein:2,carbs:14,fat:3,serving:'1 glass',grams:200},
  {id:'banana',name:'Banana',alternative:'Chuối',category:'Fruit',kcal:89,protein:1.1,carbs:23,fat:.3,serving:'1 medium',grams:118}
]
const initialEntries=[
  {id:1,meal:'Breakfast',foodId:'coffee',grams:200},{id:2,meal:'Breakfast',foodId:'egg',grams:100},
  {id:3,meal:'Lunch',foodId:'pho',grams:450},{id:4,meal:'Lunch',foodId:'greens',grams:150},{id:5,meal:'Snacks',foodId:'banana',grams:118}
]
const DEFAULT_GOALS={kcal:2000,protein:120,carbs:250,fat:67}
const meals=['Breakfast','Lunch','Dinner','Snacks']
const mealIcons={Breakfast:Coffee,Lunch:Utensils,Dinner:Flame,Snacks:Leaf}
const numberFormat=new Intl.NumberFormat('en-US',{maximumFractionDigits:0})
const fmt=n=>numberFormat.format(Math.round(n))
const nutrition=(entry)=>{const food=foods.find(item=>item.id===entry.foodId);const factor=entry.grams/100;return {kcal:food.kcal*factor,protein:food.protein*factor,carbs:food.carbs*factor,fat:food.fat*factor}}
const todayKey=()=>new Date().toISOString().slice(0,10)

function App(){
  const [page,setPage]=useState('Dashboard'); const [modal,setModal]=useState(false); const [meal,setMeal]=useState('Breakfast');
  const [selectedFood,setSelectedFood]=useState(null); const [editing,setEditing]=useState(null); const [toast,setToast]=useState('');
  const [entries,setEntries]=useState(initialEntries); const [goals,setGoals]=useState(DEFAULT_GOALS); const [storageReady,setStorageReady]=useState(false)
  useEffect(()=>{try{const saved=localStorage.getItem('track-my-diet:entries');if(saved)setEntries(JSON.parse(saved));const savedGoals=localStorage.getItem('track-my-diet:goals');if(savedGoals){const parsed=JSON.parse(savedGoals);const kcal=Number(parsed?.kcal);if(Number.isFinite(kcal))setGoals({...DEFAULT_GOALS,kcal:Math.min(10000,Math.max(500,Math.round(kcal)))})}}catch{}finally{setStorageReady(true)}},[])
  useEffect(()=>{if(storageReady)localStorage.setItem('track-my-diet:entries',JSON.stringify(entries))},[entries,storageReady])
  useEffect(()=>{if(storageReady)localStorage.setItem('track-my-diet:goals',JSON.stringify(goals))},[goals,storageReady])
  useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(''),2400);return()=>clearTimeout(timer)},[toast])
  const totals=useMemo(()=>entries.reduce((sum,entry)=>{const value=nutrition(entry);Object.keys(value).forEach(key=>sum[key]+=value[key]);return sum},{kcal:0,protein:0,carbs:0,fat:0}),[entries])
  const openAdd=(mealName='Breakfast')=>{setMeal(mealName);setSelectedFood(null);setEditing(null);setModal(true)}
  const openEdit=entry=>{setMeal(entry.meal);setEditing(entry);setSelectedFood(foods.find(food=>food.id===entry.foodId));setModal(true)}
  const closeModal=()=>{setModal(false);setSelectedFood(null);setEditing(null)}
  const saveFood=(food,grams)=>{if(editing){setEntries(entries.map(entry=>entry.id===editing.id?{...entry,meal,foodId:food.id,grams}:entry));setToast('Food entry updated')}else{setEntries([...entries,{id:Date.now(),meal,foodId:food.id,grams}]);setToast(`${food.name} added to ${meal.toLowerCase()}`)}closeModal()}
  const removeFood=id=>{setEntries(entries.filter(entry=>entry.id!==id));setToast('Food removed')}
  return <div className="shell"><Sidebar page={page} setPage={setPage}/><main className="main"><BackgroundBotanicals/><Header page={page} setPage={setPage} onAdd={()=>openAdd()} /><div className="content">
    {page==='Dashboard'&&<Dashboard totals={totals} entries={entries} goals={goals} onAdd={openAdd} onEdit={openEdit} onDelete={removeFood} setPage={setPage}/>}
    {page==='Food Diary'&&<Diary entries={entries} onAdd={openAdd} onEdit={openEdit} onDelete={removeFood}/>}
    {page==='Food Database'&&<FoodDatabase onLog={food=>{setSelectedFood(food);setEditing(null);setMeal('Breakfast');setModal(true)}}/>}
    {page==='Nutrition Insights'&&<Insights totals={totals} goals={goals}/>} {page==='Settings'&&<SettingsPage goals={goals} onSaveGoal={kcal=>setGoals(current=>({...current,kcal}))}/>}
  </div></main>{modal&&<FoodModal meal={meal} setMeal={setMeal} food={selectedFood} setFood={setSelectedFood} editing={editing} onClose={closeModal} onSave={saveFood}/>} {toast&&<div className="toast"><span><Check size={14}/></span>{toast}</div>}</div>
}

function Sidebar({page,setPage}){const navigation:Array<[string,typeof BarChart3]>=[['Dashboard',BarChart3],['Food Diary',BookOpen],['Food Database',Database],['Nutrition Insights',Activity]];return <aside className="sidebar"><button className="wordmark" onClick={()=>setPage('Dashboard')}><span className="mark"><Leaf size={16}/></span><span>TRACK <em>MY</em> DIET</span></button><div className="nav-label">WORKSPACE</div><nav className="side-nav">{navigation.map(([name,Icon])=><button key={name} className={page===name?'active':''} onClick={()=>setPage(name)}><Icon size={17}/>{name}</button>)}</nav><div className="sidebar-bottom"><button className={page==='Settings'?'active':''} onClick={()=>setPage('Settings')}><Settings size={17}/>Settings</button><div className="user"><span>LN</span><div><strong>Lan Nguyen</strong><small>Personal plan</small></div></div></div></aside>}
function Header({page,setPage,onAdd}){return <header className="header workspace-header"><button className="header-brand" onClick={()=>setPage('Dashboard')}><span className="mark"><Leaf size={15}/></span><span>TRACK <em>MY</em> DIET</span></button><div className="header-center"><p>Eat mindfully. Live balanced.</p><nav><button className={page==='Dashboard'?'active':''} onClick={()=>setPage('Dashboard')}>Today</button><button className={page==='Food Diary'?'active':''} onClick={()=>setPage('Food Diary')}>Diary</button><button className={page==='Food Database'?'active':''} onClick={()=>setPage('Food Database')}>Foods</button><button className={page==='Nutrition Insights'?'active':''} onClick={()=>setPage('Nutrition Insights')}>Insights</button></nav></div><div className="header-actions"><button className="header-settings" onClick={()=>setPage('Settings')} aria-label="Settings"><Settings size={17}/><span>Settings</span></button><span className="user-avatar">LN</span><button className="button primary" onClick={onAdd}><Plus size={16}/> Add food</button></div></header>}

function MiniPlate({progress}){const fill=Math.max(0,Math.min(1,progress/100));const overflow=Math.max(0,Math.min(.5,progress/100-1));const portions=[{x:14,y:18,kind:'greens',color:'#7ca85f'},{x:21,y:17,kind:'rice',color:'#efd5a0'},{x:28,y:17,kind:'protein',color:'#c96f55'},{x:34,y:18,kind:'vegetable',color:'#accb76'}];return <svg className="mini-plate-svg" viewBox="0 0 48 30" aria-hidden="true" focusable="false"><ellipse cx="24" cy="22" rx="18" ry="5" fill="#bdcfa7"/><ellipse cx="24" cy="19" rx="18" ry="7" fill="#f4f6e9" stroke="#cbd9bb" strokeWidth="1.4"/><ellipse cx="24" cy="19" rx={fill*15} ry={fill*5.5} fill="#dce9ce" opacity={fill*.75}/>{portions.map((piece,index)=>{const opacity=Math.max(0,Math.min(1,fill*portions.length-index));if(!opacity)return null;return <g key={piece.x} opacity={opacity}>{piece.kind==='greens'?<path d={`M${piece.x-4} ${piece.y}q2 -6 8 -2q-1 5 -8 2Z`} fill={piece.color}/>:piece.kind==='rice'?<path d={`M${piece.x-4} ${piece.y+1}q0 -5 4 -5q4 1 4 5q-4 2 -8 0Z`} fill={piece.color}/>:piece.kind==='protein'?<><ellipse cx={piece.x} cy={piece.y} rx="4" ry="3" fill={piece.color}/><path d={`m${piece.x-1} ${piece.y-1} 2 2`} stroke="#e9a28a" strokeWidth="1" strokeLinecap="round"/></>:<circle cx={piece.x} cy={piece.y} r="3.2" fill={piece.color}/>}</g>})}{overflow>.02&&<g opacity={Math.min(1,overflow*2)}><ellipse cx="22" cy={12-overflow*5} rx="4" ry="2.5" fill="#efd5a0"/><path d={`M${25} ${12-overflow*5}q3 -5 6 -1q-2 4 -6 1Z`} fill="#83ad6f"/></g>}</svg>}

function Dashboard({totals,entries,goals,onAdd,onEdit,onDelete,setPage}){const rawPct=totals.kcal/goals.kcal*100;const pct=Math.min(100,rawPct);const over=rawPct>100;const ringStyle={['--progress' as string]:`${pct*3.6}deg`};const [todayLabel,setTodayLabel]=useState('');useEffect(()=>setTodayLabel(new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric'}).format(new Date())),[]);return <div className="workspace-grid"><section className="nutrition-stage"><div className="stage-header"><div><span className="overline">DAILY NUTRITION</span><h2>Your daily balance</h2><p><CalendarDays size={13}/> {todayLabel||'Today'}</p></div><span className="goal"><Zap size={13}/>{fmt(goals.kcal)} kcal goal</span></div><div className="stage-main"><NutritionPlate calories={totals.kcal} goal={goals.kcal}/><div className="calorie-ring-wrap"><div className={over?'calorie-ring over':'calorie-ring'} style={ringStyle} role="progressbar" aria-label="Daily calorie goal progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100,Math.round(rawPct))}><span className="ring-marker"/><div><strong>{fmt(totals.kcal)}</strong><span>kcal eaten</span></div></div><p>{rawPct.toFixed(1)}% of daily goal</p><small className="ring-scale">{fmt(goals.kcal)} kcal daily target</small></div></div><div className="stage-footer"><div className="balance-copy"><span>{over?'Above target':'Remaining today'}</span><strong className={over?'danger-text':''}>{fmt(Math.abs(goals.kcal-totals.kcal))}<small> kcal</small></strong><p>{over?`${fmt(totals.kcal-goals.kcal)} kcal over your daily target.`:'A steady snapshot of your daily balance.'}</p></div><div className="stage-actions"><span className="layer-note"><MiniPlate progress={rawPct}/><span><strong>{Math.round(rawPct)}% of goal</strong><small>on your plate so far</small></span></span><button className="button primary" onClick={()=>onAdd('Breakfast')}><Plus size={16}/> Add food</button></div></div></section><div className="workspace-side"><DiaryPanel entries={entries} onAdd={onAdd} onEdit={onEdit} onDelete={onDelete} setPage={setPage}/><ProgressPanel totals={totals} goals={goals} completed={new Set(entries.map(entry=>entry.meal)).size}/></div></div>}
function DiaryPanel({entries,onAdd,onEdit,onDelete,setPage}){const count=entries.length;return <section className="workspace-panel diary-panel"><div className="panel-heading"><div><span className="overline">FOOD DIARY</span><h3>Today's meals</h3></div><span className="panel-count">{count} logged</span></div><div className="diary-scroll">{meals.map(name=><MealRow key={name} name={name} entries={entries.filter(entry=>entry.meal===name)} onAdd={onAdd} onEdit={onEdit} onDelete={onDelete}/>)}</div><button className="panel-link" onClick={()=>setPage('Food Diary')}>View full diary <ArrowRight size={14}/></button></section>}
function ProgressPanel({totals,completed,goals}){return <section className="workspace-panel progress-panel"><div className="panel-heading"><div><span className="overline">DAILY PROGRESS</span><h3>Nutrition balance</h3></div><span className="panel-count">{completed}/4 meals</span></div><Macro label="Protein" value={totals.protein} goal={goals.protein} color="protein"/><Macro label="Carbohydrates" value={totals.carbs} goal={goals.carbs} color="carbs"/><Macro label="Fat" value={totals.fat} goal={goals.fat} color="fat"/></section>}
function Plate({layers}){return <div className="plate-wrap" aria-label={`${layers} food layers on plate`}><div className="food-layers">{Array.from({length:layers}).map((_,i)=><i key={i} className={`layer l${i%4}`} style={{bottom:`${i*10+7}px`}}/>)}</div><div className="plate"><span/></div></div>}
function Macro({label,value,goal,color}){const pct=value/goal*100;const over=value>goal;return <div className="macro"><div className="macro-label"><span><i className={`indicator ${color}`}/>{label}</span><strong>{fmt(value)} <small>/ {goal}g</small></strong></div><div className={over?'macro-bar over':'macro-bar'}><i className={color} style={{width:`${Math.min(100,pct)}%`}}/></div><div className="macro-foot"><span>{Math.round(pct)}% of target</span><span>{over?`${fmt(value-goal)}g over`:`${fmt(goal-value)}g remaining`}</span></div></div>}
function MealRow({name,entries,onAdd,onEdit,onDelete}){const Icon=mealIcons[name];const calories=entries.reduce((sum,entry)=>sum+nutrition(entry).kcal,0);return <article className="meal-row"><div className="meal-title"><span className="meal-icon"><Icon size={17}/></span><div><h4>{name}</h4><small>{entries.length?`${entries.length} item${entries.length===1?'':'s'}`:'No food logged'}</small></div></div><div className="meal-foods">{entries.length?entries.slice(0,3).map(entry=>{const food=foods.find(item=>item.id===entry.foodId);return <span className="meal-food-item" key={entry.id}><span className="meal-food-name">{food.name}<b>{fmt(nutrition(entry).kcal)}</b></span><span className="meal-item-actions"><button onClick={()=>onEdit(entry)} aria-label={`Edit ${food.name}`} title={`Edit ${food.name}`}><Edit3 size={12}/></button><button onClick={()=>onDelete(entry.id)} aria-label={`Delete ${food.name}`} title={`Delete ${food.name}`}><Trash2 size={12}/></button></span></span>}):<span className="empty-line">Add something when you're ready.</span>}{entries.length>3&&<em>+{entries.length-3} more · open diary to edit</em>}</div><strong className="meal-total">{fmt(calories)} <small>kcal</small></strong><button className="row-add" onClick={()=>onAdd(name)} aria-label={`Add food to ${name}`}><Plus size={16}/></button></article>}

function FoodModal({meal,setMeal,food,setFood,editing,onClose,onSave}){const [query,setQuery]=useState(food?.name||'');const [grams,setGrams]=useState(editing?.grams||food?.grams||100);const filtered=foods.filter(item=>(item.name+' '+item.alternative+' '+item.category).toLowerCase().includes(query.toLowerCase()));const values=food?nutrition({foodId:food.id,grams}):null;useEffect(()=>{const handle=e=>e.key==='Escape'&&onClose();window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle)},[onClose]);return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-header"><div><span className="overline">{editing?'EDIT ENTRY':'QUICK LOG'}</span><h2 id="modal-title">{editing?'Edit food':'Add food'}</h2></div><button className="close" onClick={onClose} aria-label="Close"><X size={18}/></button></div><div className="meal-picker">{meals.map(item=><button className={meal===item?'selected':''} key={item} onClick={()=>setMeal(item)}>{item}</button>)}</div>{!food?<><label className="search"><Search size={17}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search foods or Vietnamese dishes"/><span>⌘ K</span></label><p className="search-note">Search results use estimated values per 100g.</p><div className="results">{filtered.map(item=><button className="result" key={item.id} onClick={()=>{setFood(item);setGrams(item.grams)}}><span className="result-icon"><Utensils size={16}/></span><span><strong>{item.name}</strong><small>{item.alternative} · {item.category}</small></span><b>{item.kcal}<small> kcal / 100g</small></b><ChevronRight size={15}/></button>)}{!filtered.length&&<div className="empty-result">No foods found. Try another search.</div>}</div></>:<div className="portion"><button className="back" onClick={()=>setFood(null)}><ArrowLeft size={14}/>Choose another food</button><div className="selected"><span className="result-icon"><Utensils size={18}/></span><div><strong>{food.name}</strong><small>{food.alternative} · estimated</small></div></div><label className="field-label">Portion size <small>{food.kcal} kcal per 100g</small></label><div className="quantity"><input type="number" min="1" value={grams} onChange={e=>setGrams(Math.max(1,Number(e.target.value)||1))}/><span>grams</span><div><button onClick={()=>setGrams(Math.max(1,grams-10))} aria-label="Decrease"><Minus size={14}/></button><button onClick={()=>setGrams(grams+10)} aria-label="Increase"><Plus size={14}/></button></div></div><div className="quick-portions">{[food.grams/2,food.grams,food.grams*1.5].map((value,i)=><button key={value} onClick={()=>setGrams(value)}>{['½ serving','1 serving','1½ servings'][i]} <small>{Math.round(value)}g</small></button>)}</div><div className="nutrition-preview">{[['Calories',values.kcal,'kcal'],['Protein',values.protein,'g'],['Carbs',values.carbs,'g'],['Fat',values.fat,'g']].map(([label,value,unit])=><div key={label}><span>{label}</span><strong>{fmt(value)}<small>{unit}</small></strong></div>)}</div><button className="button primary save" onClick={()=>onSave(food,grams)}><Check size={16}/>{editing?'Save changes':`Add to ${meal}`}</button></div>}<p className="modal-note">Nutrition values are estimates and may vary by recipe.</p></section></div>}

function Diary({entries,onAdd,onEdit,onDelete}){
  const [date,setDate]=useState(()=>new Date())
  const isToday=date.toDateString()===new Date().toDateString()
  const move=amount=>{const next=new Date(date);next.setDate(next.getDate()+amount);setDate(next)}
  const visible=isToday?entries:[]
  return <>
    <div className="page-intro diary-intro"><div><p className="overline">FOOD DIARY</p><h2>{isToday?'Today':'Past day'}</h2><p className="subtle">Review portions, totals and the small choices that make up your day.</p></div><button className="button primary" onClick={()=>onAdd('Breakfast')}><Plus size={16}/> Add food</button></div>
    <DiaryDatePicker date={date} onChange={setDate} onMove={move}/>
    <div className="diary-sections">{meals.map(name=><DiaryMeal key={name} name={name} entries={visible.filter(entry=>entry.meal===name)} onAdd={onAdd} onEdit={onEdit} onDelete={onDelete}/>)}</div>
  </>
}

function DiaryDatePicker({date,onChange,onMove}){
  const [open,setOpen]=useState(false)
  const [month,setMonth]=useState(()=>new Date(date.getFullYear(),date.getMonth(),1))
  const pickerRef=useRef(null)
  const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
  useEffect(()=>setMonth(new Date(date.getFullYear(),date.getMonth(),1)),[date])
  useEffect(()=>{
    if(!open)return
    const outside=(event)=>{if(!pickerRef.current?.contains(event.target))setOpen(false)}
    const escape=(event)=>{if(event.key==='Escape')setOpen(false)}
    document.addEventListener('pointerdown',outside)
    document.addEventListener('keydown',escape)
    return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}
  },[open])
  const year=month.getFullYear()
  const monthIndex=month.getMonth()
  const firstDay=new Date(year,monthIndex,1)
  const offset=(firstDay.getDay()+6)%7
  const dayCount=new Date(year,monthIndex+1,0).getDate()
  const cells=[...Array(offset).fill(null),...Array.from({length:dayCount},(_,index)=>index+1)]
  while(cells.length%7)cells.push(null)
  const monthLabel=new Intl.DateTimeFormat('en-US',{month:'long',year:'numeric'}).format(month)
  const dateLabel=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'}).format(date)
  const isSelected=(day)=>day===date.getDate()&&monthIndex===date.getMonth()&&year===date.getFullYear()
  const isCurrent=(day)=>{const today=new Date();return day===today.getDate()&&monthIndex===today.getMonth()&&year===today.getFullYear()}
  const selectDay=(day)=>{onChange(new Date(year,monthIndex,day,12));setOpen(false)}
  const setToday=()=>{const today=new Date();onChange(today);setMonth(new Date(today.getFullYear(),today.getMonth(),1));setOpen(false)}
  return <div className="date-toolbar">
    <button className="date-step" onClick={()=>onMove(-1)} aria-label="Previous day"><ChevronLeft size={16}/></button>
    <div className="calendar-select" ref={pickerRef}>
      <button className="date-current" onClick={()=>setOpen(!open)} aria-haspopup="dialog" aria-expanded={open} aria-label={`Choose date, selected ${dateLabel}`}>
        <CalendarDays size={16}/><span>{dateLabel}</span><ChevronDown className="date-caret" size={14}/>
      </button>
      {open&&<section className="calendar-popover" role="dialog" aria-label="Choose diary date">
        <div className="calendar-popover-head"><strong><Leaf size={13} aria-hidden="true"/>{monthLabel}</strong><div><button onClick={()=>setMonth(new Date(year,monthIndex-1,1))} aria-label="Previous month"><ChevronLeft size={15}/></button><button onClick={()=>setMonth(new Date(year,monthIndex+1,1))} aria-label="Next month"><ChevronRight size={15}/></button></div></div>
        <div className="calendar-grid" role="group" aria-label={monthLabel}>
          {weekdays.map((day)=><span className="calendar-weekday" key={day}>{day}</span>)}
          {cells.map((day,index)=>day===null?<span className="calendar-blank" key={`blank-${index}`} aria-hidden="true"/>:<button key={day} className={`calendar-day${isSelected(day)?' selected':''}${isCurrent(day)?' today':''}`} onClick={()=>selectDay(day)} aria-pressed={isSelected(day)} aria-label={new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}).format(new Date(year,monthIndex,day))}>{day}</button>)}
        </div>
        <div className="calendar-footer"><div className="calendar-key" aria-label="Calendar date markers"><span><i className="calendar-key-mark calendar-key-mark-current" aria-hidden="true"/>Today</span><span><i className="calendar-key-mark calendar-key-mark-picked" aria-hidden="true"/>Selected</span></div><button onClick={setToday}>Today</button></div>
      </section>}
    </div>
    <button className="date-step" onClick={()=>onMove(1)} aria-label="Next day"><ChevronRight size={16}/></button>
    {date.toDateString()!==new Date().toDateString()&&<button className="date-today-link" onClick={setToday}>Today</button>}
  </div>
}
function DiaryMeal({name,entries,onAdd,onEdit,onDelete}){const Icon=mealIcons[name];const total=entries.reduce((sum,entry)=>sum+nutrition(entry).kcal,0);return <section className="diary-meal"><header><div className="meal-title"><span className="meal-icon"><Icon size={17}/></span><div><h3>{name}</h3><small>{entries.length?`${entries.length} logged item${entries.length===1?'':'s'}`:'No food logged'}</small></div></div><strong>{fmt(total)} kcal</strong><button className="link-button" onClick={()=>onAdd(name)}><Plus size={14}/> Add</button></header>{entries.length?entries.map(entry=>{const food=foods.find(item=>item.id===entry.foodId);return <div className="diary-item" key={entry.id}><div><strong>{food.name}</strong><small>{Math.round(entry.grams)}g · {fmt(nutrition(entry).protein)}g protein</small></div><b>{fmt(nutrition(entry).kcal)} kcal</b><button onClick={()=>onEdit(entry)} aria-label={`Edit portion of ${food.name}`} title="Edit portion"><Edit3 size={15}/></button><button onClick={()=>onDelete(entry.id)} aria-label={`Remove ${food.name}`} title="Remove food"><Trash2 size={15}/></button></div>}):<div className="diary-empty">Nothing here yet. <button onClick={()=>onAdd(name)}>Add food</button></div>}</section>}

function FoodDatabase({onLog}){
  const [query,setQuery]=useState('')
  const filtered=foods.filter(food=>(food.name+' '+food.alternative+' '+food.category).toLowerCase().includes(query.toLowerCase()))
  return <>
    <div className="page-intro"><div><p className="overline">FOOD DATABASE</p><h2>Find a food</h2><p className="subtle">Browse everyday favorites with clear portion estimates.</p></div><label className="database-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search foods"/></label></div>
    <div className="food-table">{filtered.map(food=><div className="food-table-row" key={food.id}><FoodArtwork foodId={food.id}/><div className="food-table-name"><strong>{food.name}</strong><span><small>{food.alternative}</small><em>{food.category}</em></span></div><span className="table-kcal">{food.kcal}<small> kcal / 100g</small></span><span className="table-macros"><i>P {food.protein}g</i><i>C {food.carbs}g</i><i>F {food.fat}g</i></span><button className="button ghost small" onClick={()=>onLog(food)}><Plus size={14}/>Log</button></div>)}{!filtered.length&&<div className="empty-result">No foods found. Try another search.</div>}</div>
    <p className="data-note">English food names are shown first; Vietnamese names appear below. Nutrition values are estimates per 100g.</p>
  </>
}
function Insights({totals,goals}){
  const data=[{label:'Mon',value:1660},{label:'Tue',value:1920},{label:'Wed',value:1450},{label:'Thu',value:2100},{label:'Today',value:totals.kcal}]
  return <>
    <div className="page-intro"><div><p className="overline">NUTRITION INSIGHTS</p><h2>Your patterns</h2><p className="subtle">A clear view of the numbers behind your meals.</p></div></div>
    <section className="insight-grid">
      <article className="insight-panel">
        <div className="card-head"><div><span className="overline">CALORIES</span><h3 className="chart-title">Last 5 logged days<img src="/decorations/chart-sprig.svg" alt="" aria-hidden="true"/></h3></div><span className="target-note">Target {fmt(goals.kcal)} kcal</span></div>
        <div className="chart">{data.map(item=><div className="chart-col" key={item.label}><span className="chart-value">{item.value?fmt(item.value):'—'}</span><div><i style={{height:`${Math.max(4,Math.min(100,item.value/goals.kcal*70))}%`}}></i></div><small>{item.label}</small></div>)}</div>
      </article>
      <article className="insight-panel"><div className="card-head"><div><span className="overline">TODAY</span><h3>Macro totals</h3></div></div><Macro label="Protein" value={totals.protein} goal={goals.protein} color="protein"/><Macro label="Carbohydrates" value={totals.carbs} goal={goals.carbs} color="carbs"/><Macro label="Fat" value={totals.fat} goal={goals.fat} color="fat"/></article>
    </section>
  </>
}
function SettingsPage({goals,onSaveGoal}){
  const [draft,setDraft]=useState(String(goals.kcal))
  const [message,setMessage]=useState('')
  const [hasError,setHasError]=useState(false)
  useEffect(()=>setDraft(String(goals.kcal)),[goals.kcal])
  const saveGoal=event=>{
    event.preventDefault()
    const kcal=Number(draft)
    if(!Number.isFinite(kcal)||kcal<500||kcal>10000){setHasError(true);setMessage('Enter a goal between 500 and 10,000 kcal.');return}
    const rounded=Math.round(kcal)
    onSaveGoal(rounded)
    setDraft(String(rounded))
    setHasError(false)
    setMessage('Daily calorie goal saved.')
  }
  return <>
    <div className="page-intro"><div><p className="overline">SETTINGS</p><h2>Your plan</h2><p className="subtle">Set a daily target that works for you.</p></div></div>
    <section className="settings settings-goals">
      <form className="goal-setting" onSubmit={saveGoal} noValidate>
        <div className="goal-setting-label"><label htmlFor="daily-kcal-goal">Daily calorie goal</label><small>Choose a target from 500 to 10,000 kcal.</small></div>
        <div className="goal-setting-controls"><div className="goal-input"><input id="daily-kcal-goal" name="daily-kcal-goal" type="number" min="500" max="10000" step="50" inputMode="numeric" value={draft} onChange={event=>setDraft(event.target.value)} aria-describedby="goal-feedback"/><span>kcal / day</span></div><button className="button primary" type="submit">Save goal</button></div>
        <p className={`goal-feedback${hasError?' error':message?' success':''}`} id="goal-feedback" role="status" aria-live="polite">{message||'Your target updates across the dashboard and insights.'}</p>
      </form>
      <div className="setting-row"><div className="setting-row-copy"><strong>Nutrition data</strong><small>Curated sample values; estimates may vary.</small></div><span className="status"><Check size={13}/> Active</span></div>
      <div className="setting-row"><div className="setting-row-copy"><strong>Storage</strong><small>Your entries and calorie goal are saved in this browser.</small></div><span className="local-only">Local only</span></div>
    </section>
  </>
}

export default App
