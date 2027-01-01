import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import "./styles.css";

const starterTasks=[
 {id:"one",title:"Choose your project name",done:true},
 {id:"two",title:"Customize this starter",done:false},
 {id:"three",title:"Build and test your site",done:false},
 {id:"four",title:"Deploy your first version",done:false}
];
function readTasks(){
 try{const raw=JSON.parse(localStorage.getItem("launchpad-tasks")||"null");if(Array.isArray(raw)&&raw.length<=100&&raw.every(x=>x&&typeof x.id==="string"&&typeof x.title==="string"&&typeof x.done==="boolean"))return raw;}
 catch{}return starterTasks;
}
function readTheme(){
 try{const saved=localStorage.getItem("launchpad-theme");if(saved==="dark"||saved==="light")return saved;}catch{}
 return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
}
function App(){
 const [tasks,setTasks]=useState(readTasks),[theme,setTheme]=useState(readTheme),[draft,setDraft]=useState(""),[notice,setNotice]=useState("");
 const done=tasks.filter(t=>t.done).length,percent=tasks.length?Math.round(done/tasks.length*100):0;
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem("launchpad-theme",theme);}catch{}},[theme]);
 useEffect(()=>{try{localStorage.setItem("launchpad-tasks",JSON.stringify(tasks));}catch{}},[tasks]);
 function addTask(e){e.preventDefault();const title=draft.trim();if(!title)return;if(tasks.length>=100){setNotice("Please remove a task before adding another.");return;}setTasks(prev=>[...prev,{id:globalThis.crypto?.randomUUID?.()||String(Date.now()),title,done:false}]);setDraft("");setNotice("Task added.");}
 function toggle(id){setTasks(prev=>prev.map(t=>t.id===id?{...t,done:!t.done}:t));setNotice("Task updated.");}
 function remove(id){setTasks(prev=>prev.filter(t=>t.id!==id));setNotice("Task removed.");}
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <div className="app"><aside className="sidebar"><a className="brand" href="#main"><span className="brand-mark" aria-hidden="true">✦</span><span>Launchpad<small>REACT STARTER</small></span></a><div className="nav-caption">WORKSPACE</div><nav aria-label="Workspace navigation"><a className="active" href="#main"><span>◈</span>Overview</a><a href="#checklist"><span>☑</span>Checklist</a><a href="#ship"><span>↗</span>Deploy</a></nav><div className="sidebar-note"><span className="status-dot"></span><b>Local demo</b><p>Your checklist is saved in your browser. No backend required.</p></div><a className="sidebar-link" href="https://genzcloud.site/">GENZCLOUD ↗</a></aside>
 <main id="main" className="main"><header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> Overview</div><button className="theme-toggle" type="button" onClick={()=>setTheme(t=>t==="dark"?"light":"dark")} aria-label="Toggle color theme" aria-pressed={theme==="dark"}>{theme==="dark"?"☀ Light":"◐ Dark"}</button></header>
 <section className="welcome"><div><div className="eyebrow"><span className="status-dot"></span> READY TO BUILD</div><h1>Your idea starts here.</h1><p>A lightweight React starter with a real interactive checklist. Make it your own, then deploy it.</p><a className="primary" href="#checklist">Get moving <span>↘</span></a></div><div className="welcome-art" aria-hidden="true"><div className="orbit"></div><div className="cube">✦</div><span>START SMALL<br/>SHIP FAST</span></div></section>
 <div className="stats" aria-label="Checklist summary"><article><span className="stat-icon">☑</span><div><p>Total tasks</p><strong>{tasks.length}</strong></div></article><article><span className="stat-icon green">✓</span><div><p>Completed</p><strong>{done}</strong></div></article><article><span className="stat-icon">◎</span><div><p>Progress</p><strong>{percent}%</strong></div></article></div>
 <section className="columns"><article className="panel" id="checklist"><div className="panel-head"><div><div className="eyebrow muted">MAKE IT YOURS</div><h2>Launch checklist</h2></div><span className="counter">{done} of {tasks.length}</span></div><div className="progress-track" role="progressbar" aria-label="Checklist completion" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><span style={{width:percent+"%"}}/></div><form className="add-task" onSubmit={addTask}><label className="sr-only" htmlFor="task">New task</label><input id="task" value={draft} maxLength={100} onChange={e=>setDraft(e.target.value)} placeholder="Add your next task..." required/><button type="submit">+ Add</button></form><ul className="tasks">{tasks.map(task=><li key={task.id}><label className={task.done?"done":""}><input type="checkbox" checked={task.done} onChange={()=>toggle(task.id)} /><span>{task.title}</span></label><button type="button" className="remove" aria-label={"Remove "+task.title} onClick={()=>remove(task.id)}>×</button></li>)}</ul>{tasks.length===0&&<p className="empty">No tasks yet. Add your first step.</p>}<div className="task-foot"><span aria-live="polite">{notice}</span><button type="button" className="reset" onClick={()=>{setTasks(starterTasks.map(t=>({...t})));setNotice("Sample checklist restored.");}}>Reset demo</button></div></article>
 <aside className="right-column"><article className="panel compact" id="ship"><div className="eyebrow muted">NEXT STEP</div><h2>Ship your project</h2><p>Build the project with Vite and deploy the static output, or use the supported React/Vite source workflow.</p><div className="terminal"><small>TERMINAL</small><code>npm ci<br/>npm run build</code></div><a href="https://genzcloud.site/" className="primary full">Open GENZCLOUD ↗</a></article><article className="panel compact about-panel"><b>Built with React + Vite</b><p>Responsive layout, accessible controls and browser-only state. Everything is ready to edit.</p></article></aside></section>
 <footer>Launchpad · A GENZCLOUD starter template <span>Sample data only.</span></footer></main></div>
 </>;
}
createRoot(document.getElementById("root")).render(<App/>);
