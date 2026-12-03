const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const links={instagram:"https://www.instagram.com/",youtube:"https://www.youtube.com/",tiktok:"https://www.tiktok.com/",safari:"https://www.google.com/"};
function tick(){const d=new Date();$("#clock").textContent=d.toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"});}tick();setInterval(tick,30000);
const notes=$("#notes");notes.value=localStorage.getItem("qw_notes")||"";notes.addEventListener("input",()=>localStorage.setItem("qw_notes",notes.value));
let tasks=JSON.parse(localStorage.getItem("qw_tasks")||"[]");
function saveTasks(){localStorage.setItem("qw_tasks",JSON.stringify(tasks));renderTasks();}
function renderTasks(){const html=tasks.length?tasks.map((t,i)=>'<div class="task-item"><span>'+escapeHtml(t)+'</span><button data-delete="'+i+'" aria-label="Eliminar tarea">×</button></div>').join():'<p class="empty">Todavía no hay tareas.</p>';$("#taskList").innerHTML=html;$("#managerTasks").innerHTML=html;$$("[data-delete]").forEach(b=>b.onclick=()=>{tasks.splice(+b.dataset.delete,1);saveTasks();});}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
renderTasks();$("#taskForm").addEventListener("submit",e=>{e.preventDefault();const v=$("#taskName").value.trim();if(v){tasks.push(v);$("#taskName").value="";saveTasks();}});
$$(".url-form").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();const v=f.querySelector("input").value.trim();if(v)window.open(v,"_blank","noopener");}));
$$("[data-url]").forEach(b=>b.onclick=()=>window.open(b.dataset.url,"_blank","noopener"));
$$("[data-open]").forEach(b=>b.onclick=()=>window.open(links[b.dataset.open],"_blank","noopener"));
$$(".window-menu").forEach(b=>b.onclick=()=>{const w=b.closest(".window");w.classList.toggle("collapsed");const body=w.querySelector(".window-body");body.hidden=!body.hidden;b.textContent=body.hidden?"+":"×";});
$$("[data-layout]").forEach(b=>b.onclick=()=>{$$(".tool[data-layout]").forEach(x=>x.classList.toggle("active",x===b));$("#workspace").classList.toggle("focus",b.dataset.layout==="focus");});
$("#addWindow").onclick=()=>{const hidden=$$(".window").find(w=>w.classList.contains("collapsed"));if(hidden){hidden.classList.remove("collapsed");hidden.querySelector(".window-body").hidden=false;hidden.querySelector(".window-menu").textContent="×";}else alert("Los cuatro paneles ya están en uso. Cierra o minimiza uno para reorganizar el espacio.");};
$("#manageBtn").onclick=()=>$("#taskManager").classList.toggle("hidden");$("#closeManager").onclick=()=>$("#taskManager").classList.add("hidden");
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});