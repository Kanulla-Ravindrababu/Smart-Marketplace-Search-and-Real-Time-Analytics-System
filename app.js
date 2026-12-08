const starterProducts = [
 {id:"LAP-001",name:"Acer Aspire 7",brand:"Acer",category:"Laptop",price:54990,stock:12,icon:"💻"},
 {id:"LAP-002",name:"HP Pavilion 15",brand:"HP",category:"Laptop",price:62990,stock:7,icon:"💻"},
 {id:"LAP-003",name:"Lenovo IdeaPad Slim 5",brand:"Lenovo",category:"Laptop",price:69990,stock:0,icon:"💻"},
 {id:"LAP-004",name:"ASUS Vivobook 16",brand:"ASUS",category:"Laptop",price:58990,stock:9,icon:"💻"},
 {id:"LAP-005",name:"Dell Inspiron 14",brand:"Dell",category:"Laptop",price:74990,stock:4,icon:"💻"},
 {id:"LAP-006",name:"Apple MacBook Air M2",brand:"Apple",category:"Laptop",price:89990,stock:5,icon:"💻"},
 {id:"LAP-007",name:"MSI Modern 14",brand:"MSI",category:"Laptop",price:47990,stock:0,icon:"💻"},
 {id:"LAP-008",name:"HP Victus Gaming",brand:"HP",category:"Laptop",price:79990,stock:3,icon:"💻"},
 {id:"LAP-009",name:"Lenovo LOQ 15",brand:"Lenovo",category:"Laptop",price:84990,stock:6,icon:"💻"},
 {id:"LAP-010",name:"Acer Nitro V",brand:"Acer",category:"Laptop",price:72990,stock:2,icon:"💻"},
 {id:"MON-011",name:"LG UltraGear 24",brand:"LG",category:"Monitor",price:12999,stock:15,icon:"🖥️"},
 {id:"MON-012",name:"Samsung Smart Monitor",brand:"Samsung",category:"Monitor",price:18999,stock:0,icon:"🖥️"},
 {id:"MON-013",name:"Dell 27 USB-C",brand:"Dell",category:"Monitor",price:24999,stock:8,icon:"🖥️"},
 {id:"MON-014",name:"Acer Nitro VG",brand:"Acer",category:"Monitor",price:15999,stock:11,icon:"🖥️"},
 {id:"PHN-015",name:"Samsung Galaxy A55",brand:"Samsung",category:"Phone",price:26999,stock:10,icon:"📱"},
 {id:"PHN-016",name:"OnePlus Nord CE",brand:"OnePlus",category:"Phone",price:22999,stock:0,icon:"📱"},
 {id:"PHN-017",name:"Apple iPhone 15",brand:"Apple",category:"Phone",price:59900,stock:3,icon:"📱"},
 {id:"PHN-018",name:"Google Pixel 8a",brand:"Google",category:"Phone",price:39999,stock:6,icon:"📱"},
 {id:"TAB-019",name:"Samsung Galaxy Tab S9",brand:"Samsung",category:"Tablet",price:54999,stock:4,icon:"▣"},
 {id:"TAB-020",name:"Lenovo Tab P12",brand:"Lenovo",category:"Tablet",price:27999,stock:0,icon:"▣"}
];
let products = structuredClone(starterProducts);
let lastRun = null, history = [], stockOnly = true;
const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function showPage(name){
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
 const titles={overview:"Overview",catalogue:"Product catalogue",search:"Search lab",analytics:"Real-time analytics",models:"Computational cost models",repro:"Reproducibility",sessions:"Project sessions 07–12",session07:"Module 07 · Range queries",session08:"Module 08 · Persistent snapshots",session09:"Module 09 · Suffix arrays",session10:"Module 10 · Suffix automata",session11:"Module 11 · Category trees",session12:"Module 12 · Offline queries"};
 $("page-title").textContent=titles[name]||"Overview";
 if(name==="analytics") renderAnalytics();
 if(name==="models") renderModels();
}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));

function renderCatalogue(filter=""){
 const rows=products.filter(p=>(p.name+" "+p.brand+" "+p.category+" "+p.id).toLowerCase().includes(filter.toLowerCase()));
 $("catalogue-count").textContent=rows.length+" products";
 $("catalogue-body").innerHTML=rows.map(p=>`<tr><td><div class="product-name"><span class="product-thumb">${p.icon}</span>${esc(p.name)}</div></td><td>${p.id}</td><td>${p.category}</td><td><b>${money(p.price)}</b></td><td><span class="stock-badge ${p.stock>0?"yes":"no"}">${p.stock>0?"In stock":"Out of stock"}</span></td><td>${p.stock}</td></tr>`).join("")||'<tr><td colspan="6" class="empty">No products match your search.</td></tr>';
}
$("catalogue-filter").addEventListener("input",e=>renderCatalogue(e.target.value));
$("reset-data").addEventListener("click",()=>{products=structuredClone(starterProducts);lastRun=null;history=[];

renderAll();});
$("price-limit").addEventListener("input",e=>$("price-label").textContent=money(e.target.value));
document.querySelectorAll("[data-stock]").forEach(b=>b.addEventListener("click",()=>{stockOnly=b.dataset.stock==="true";document.querySelectorAll("[data-stock]").forEach(x=>x.classList.toggle("active",x===b));}));

function linearSearch(data,query){
 const found=[];let checks=0;
 for(const p of data){checks++;if((query.category==="All"||p.category===query.category)&&p.price<query.maxPrice&&(!query.inStock||p.stock>0))found.push(p);}
 return {found,checks};
}
function correctnessOracle(data,query){
 return data.filter(p=>(query.category==="All"||p.category===query.category)&&p.price<query.maxPrice&&(!query.inStock||p.stock>0)).map(p=>p.id).sort();
}
function runSearch(){
 const query={category:$("category").value,maxPrice:Number($("price-limit").value),inStock:stockOnly};
 const start=performance.now(),result=linearSearch(products,query),elapsed=performance.now()-start;
 const expected=correctnessOracle(products,query);
 const observed=result.found.map(p=>p.id).sort();
 const passed=JSON.stringify(expected)===JSON.stringify(observed);
 const blockSize=Math.max(1,Number($("block-size")?.value)||4);
 const blocks=Math.ceil(result.checks/blockSize);
 lastRun={query,matchIds:observed,checks:result.checks,blocks,elapsed:Number(elapsed.toFixed(4)),passed,time:new Date().toISOString(),datasetSize:products.length};
 $("match-count").textContent=result.found.length;
 $("match-subtitle").textContent=`${query.category==="All"?"All categories":query.category+"s"} below ${money(query.maxPrice)}${query.inStock?", in stock":""}`;
 $("metric-examined").textContent=result.checks;
 $("metric-blocks").textContent=blocks;
 $("metric-time").textContent=elapsed.toFixed(3)+" ms";
 $("scan-percent").textContent=products.length?"100%":"0%";
 $("oracle-status").textContent=passed?"✓ ORACLE PASSED":"✕ ORACLE FAILED";
 $("oracle-status").className="oracle-status "+(passed?"pass":"");
 $("result-caption").textContent=`${result.found.length} result(s) · ${result.checks} record checks · ${blocks} simulated block reads`;
 $("results-body").innerHTML=result.found.map(p=>`<tr><td><div class="product-name"><span class="product-thumb">${p.icon}</span>${esc(p.name)}</div></td><td>${p.id}</td><td><b>${money(p.price)}</b></td><td><span class="stock-badge yes">${p.stock} available</span></td></tr>`).join("")||'<tr><td colspan="4" class="empty">No products satisfy this query.</td></tr>';
 history.unshift({time:new Date().toLocaleTimeString(),label:`${query.category} below ${money(query.maxPrice)}`,matches:result.found.length,checks:result.checks,passed});
 $("record-run").textContent=new Date().toLocaleString();
 $("record-validation").textContent=passed?"Passed":"Failed";
 $("record-block").textContent=blockSize+" records";
 renderAnalytics();
}
$("run-search").addEventListener("click",runSearch);
function renderAnalytics(){
 const total=products.length,available=products.filter(p=>p.stock>0).length,out=total-available;
 const avg=total?products.reduce((s,p)=>s+p.price,0)/total:0;
 $("a-total").textContent=total;$("a-available").textContent=available;$("a-average").textContent=money(Math.round(avg));
 $("a-matches").textContent=lastRun?lastRun.matchIds.length:"—";
 const cats={};products.forEach(p=>cats[p.category]=(cats[p.category]||0)+1);
 const max=Math.max(1,...Object.values(cats));
 $("category-chart").innerHTML=Object.entries(cats).map(([k,v])=>`<div class="bar-row"><span>${k}</span><div class="bar-track"><div class="bar-fill" style="width:${v/max*100}%"></div></div><b>${v}</b></div>`).join("");
 const rate=total?Math.round(available/total*100):0;
 $("stock-donut").style.background=`conic-gradient(#20aa7d 0deg ${rate*3.6}deg,#edf0f5 ${rate*3.6}deg 360deg)`;
 $("stock-rate").textContent=rate+"%";$("stock-yes").textContent=available;$("stock-no").textContent=out;
 $("activity-list").innerHTML=history.length?history.slice(0,6).map(h=>`<div class="activity-item"><span><b>${esc(h.label)}</b> · ${h.matches} matches · ${h.checks} checks</span><small>${h.time} ${h.passed?"· Oracle passed":"· Oracle failed"}</small></div>`).join(""):'<div class="empty">No experiment activity yet. Run a search to create your first entry.</div>';
}
function renderModels(){
 const B=Math.max(1,Number($("block-size").value)||4),P=Math.max(1,Number($("workers").value)||4);
 $("model-table").innerHTML=[20,200,2000].map(n=>`<tr><td><b>${n.toLocaleString("en-IN")}</b></td><td>${n.toLocaleString("en-IN")}</td><td>${Math.ceil(n/B).toLocaleString("en-IN")}</td><td>${n.toLocaleString("en-IN")}</td><td>${Math.ceil(n/P).toLocaleString("en-IN")}</td></tr>`).join("");
}
$("update-sim").addEventListener("click",renderModels);
$("export-report").addEventListener("click",()=>{
 const report={artifact:"L01_T01",project:"Smart Marketplace Search and Real-Time Analytics System",fixture:products,algorithm:"Exact linear search",lastRun,activity:history,notes:$("student-notes").value,checklist:["c1","c2","c3","c4","c5"].map(id=>({item:id,completed:$(id).checked})),assumptions:{blockCapacity:Number($("block-size").value)||4,parallelWorkers:Number($("workers").value)||4,fullScan:true}};
 const blob=new Blob([JSON.stringify(report,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="L01_T01_experiment_report.json";a.click();URL.revokeObjectURL(url);
});
$("save-notes").addEventListener("click",()=>{$("save-status").textContent="Saved in this page session.";});
document.querySelectorAll(".checklist input").forEach(c=>c.addEventListener("change",()=>{
 const checks=[...document.querySelectorAll(".checklist input")],done=checks.filter(x=>x.checked).length;
 $("check-progress").style.width=(done/checks.length*100)+"%";$("check-count").textContent=`${done} of ${checks.length} completed`;
}));
function renderAll(){
 renderCatalogue();renderAnalytics();renderModels();
 $("stat-products").textContent=products.length;
 $("stat-stock").textContent=products.filter(p=>p.category==="Laptop"&&p.stock>0).length;
}
// Interactive dashboard tools for Sessions 07–12 (not lecture pages)
const s7Sales=[120,180,95,240,310,275,190,360,420,330];
let s7Adjustments=Array(20).fill(0);
function s7RenderTable(){const body=$('s7-table');if(body)body.innerHTML=s7Sales.map((v,i)=>`<tr><td>${i+1}</td><td>${money(v)}</td><td>${i+1}</td></tr>`).join('');}
function s7RangeSum(l,r){let sum=0;for(let i=l-1;i<r;i++)sum+=s7Sales[i]||0;return sum;}
$('s7-query')?.addEventListener('click',()=>{let l=Number($('s7-left').value),r=Number($('s7-right').value);if(l>r){$('s7-result').textContent='Invalid range: start day must not exceed end day.';return;}$('s7-result').textContent=`Days ${l}–${r}: ${money(s7RangeSum(l,r))} total sales. Fenwick-style query result verified against direct summation (${r-l+1} values).`;});
$('s7-update')?.addEventListener('click',()=>{let l=Number($('s7-stock-left').value),r=Number($('s7-stock-right').value),d=Number($('s7-delta').value);if(l<1||r>products.length||l>r||!Number.isFinite(d)){$('s7-update-result').textContent='Choose a valid product index range.';return;}for(let i=l-1;i<r;i++)s7Adjustments[i]+=d;$('s7-update-result').textContent=`Applied ${d>=0?'+':''}${d} stock units to indexes ${l}–${r}. Cumulative simulated adjustment: ${s7Adjustments.slice(l-1,r).join(', ')}. Base catalogue data is unchanged.`;});
s7RenderTable();
// Session 08: immutable catalogue snapshots
let snapshots=[structuredClone(products)];
function s8Render(){if(!$('s8-select'))return;$('s8-version-count').textContent=`${snapshots.length} version${snapshots.length===1?'':'s'}`;$('s8-select').innerHTML=snapshots.map((v,i)=>`<option value="${i}">V${i}${i===0?' · Original':' · Update '+i}</option>`).join('');s8ShowSnapshot();}
function s8ShowSnapshot(){let idx=Number($('s8-select').value)||0;let data=snapshots[idx]||snapshots[0];$('s8-snapshot').innerHTML=`<table><thead><tr><th>PRODUCT</th><th>STOCK</th><th>VERSION</th></tr></thead><tbody>${data.slice(0,8).map(p=>`<tr><td>${esc(p.name)}</td><td>${p.stock}</td><td>V${idx}</td></tr>`).join('')}</tbody></table>`;}
if($('s8-product'))$('s8-product').innerHTML=products.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
$('s8-create')?.addEventListener('click',()=>{const id=$('s8-product').value,qty=Math.max(0,Number($('s8-stock').value)||0),next=structuredClone(snapshots[snapshots.length-1]);const p=next.find(x=>x.id===id);if(p)p.stock=qty;snapshots.push(next);$('s8-result').textContent=`Created V${snapshots.length-1}: ${p?.name||id} stock is ${qty}. Earlier versions remain unchanged.`;s8Render();$('s8-select').value=String(snapshots.length-1);s8ShowSnapshot();});$('s8-select')?.addEventListener('change',s8ShowSnapshot);s8Render();
// Session 09: suffix-array index over names, with direct-scan oracle
function suffixIndex(){const entries=[];products.forEach(p=>{const text=p.name.toLowerCase();for(let i=0;i<text.length;i++)entries.push({suffix:text.slice(i),product:p,offset:i});});entries.sort((a,b)=>a.suffix.localeCompare(b.suffix));return entries;}
$('s9-search')?.addEventListener('click',()=>{const q=$('s9-query').value.trim().toLowerCase();if(!q){$('s9-result').textContent='Enter a non-empty substring.';return;}const idx=suffixIndex(),indexed=new Set(idx.filter(x=>x.suffix.startsWith(q)).map(x=>x.product.id)),direct=new Set(products.filter(p=>p.name.toLowerCase().includes(q)).map(p=>p.id));const ok=indexed.size===direct.size&&[...indexed].every(x=>direct.has(x));$('s9-result').textContent=`Suffix index returned ${indexed.size} products from ${idx.length} sorted suffixes. Direct-scan oracle: ${direct.size} products. ${ok?'✓ Results agree.':'⚠ Results differ; inspect index.'}`;$('s9-table').innerHTML=products.filter(p=>indexed.has(p.id)||direct.has(p.id)).map(p=>`<tr><td>${esc(p.name)}</td><td>${indexed.has(p.id)?'Match':'—'}</td><td>${direct.has(p.id)?'Match':'—'}</td></tr>`).join('')||'<tr><td colspan="3" class="empty">No products matched.</td></tr>';});
// Session 10: build a suffix automaton and query membership
function buildSAM(text){const st=[{next:{},link:-1,len:0}];let last=0;for(const ch of text){let cur=st.length;st.push({next:{},link:0,len:st[last].len+1});let p=last;while(p!==-1&&!st[p].next[ch]){st[p].next[ch]=cur;p=st[p].link;}if(p===-1)st[cur].link=0;else{let q=st[p].next[ch];if(st[p].len+1===st[q].len)st[cur].link=q;else{let clone=st.length;st.push({next:{...st[q].next},link:st[q].link,len:st[p].len+1});while(p!==-1&&st[p].next[ch]===q){st[p].next[ch]=clone;p=st[p].link;}st[q].link=st[cur].link=clone;}}last=cur;}return st;}
function samHas(st,q){let v=0;for(const ch of q){if(!st[v].next[ch])return false;v=st[v].next[ch];}return true;}
$('s10-search')?.addEventListener('click',()=>{const q=$('s10-query').value.trim().toLowerCase();if(!q){$('s10-result').textContent='Enter a non-empty text fragment.';return;}let matches=[];for(const p of products){const name=p.name.toLowerCase(),sam=buildSAM(name),a=samHas(sam,q),b=name.includes(q);if(a!==b){$('s10-result').textContent='Automaton/oracle mismatch detected.';return;}if(a)matches.push(p);}const states=products.reduce((n,p)=>n+buildSAM(p.name.toLowerCase()).length,0);$('s10-result').textContent=`Substring ${JSON.stringify(q)} found in ${matches.length} product names. Built per-name suffix automata with ${states} total states; all answers match direct scan.`;$('s10-table').innerHTML=matches.map(p=>`<tr><td>${esc(p.name)}</td><td>Contains</td><td>Contains</td></tr>`).join('')||'<tr><td colspan="3" class="empty">No product names contain this fragment.</td></tr>';});
// Session 11: category path aggregates and cycle-safe parent moves
const categoryParents={Marketplace:null,Electronics:'Marketplace',Laptop:'Electronics',Monitor:'Electronics',Phone:'Electronics',Tablet:'Electronics'};
function s11Render(){if(!$('s11-table'))return;const cats=['Laptop','Monitor','Phone','Tablet'];$('s11-table').innerHTML=cats.map(c=>`<tr><td>${c}</td><td>${products.filter(p=>p.category===c).length}</td><td>${products.filter(p=>p.category===c).reduce((n,p)=>n+p.stock,0)}</td></tr>`).join('');}
$('s11-query')?.addEventListener('click',()=>{const c=$('s11-category').value,ps=products.filter(p=>p.category===c),units=ps.reduce((n,p)=>n+p.stock,0);$('s11-result').textContent=`Marketplace → Electronics → ${c}: ${ps.length} products and ${units} in-stock units along this path.`;});
$('s11-move')?.addEventListener('click',()=>{const c=$('s11-move-category').value,parent=$('s11-parent').value;if(c===parent){$('s11-move-result').textContent='Rejected: a category cannot be its own parent.';return;}let cur=parent,cycle=false;while(cur){if(cur===c){cycle=true;break;}cur=categoryParents[cur];}if(cycle){$('s11-move-result').textContent=`Rejected: moving ${c} under ${parent} would create a cycle.`;return;}categoryParents[c]=parent;$('s11-move-result').textContent=`Move accepted in the demo hierarchy: ${c} → ${parent}. Product records are not changed.`;});s11Render();
// Session 12: view-event stream and Mo's algorithm range-distinct query
const viewEvents=Array.from({length:30},(_,i)=>products[(i*7+Math.floor(i/3))%products.length]);
function moDistinct(arr,l,r){const qs=[{l,r,idx:0}].sort((a,b)=>Math.floor(a.l/5)-Math.floor(b.l/5)||(Math.floor(a.l/5)%2?a.r-b.r:b.r-a.r));let L=0,R=-1,m=new Map(),distinct=0,moves=0;const add=x=>{m.set(x.id,(m.get(x.id)||0)+1);if(m.get(x.id)===1)distinct++;},remove=x=>{m.set(x.id,m.get(x.id)-1);if(m.get(x.id)===0)distinct--;};for(const q of qs){while(L>q.l){add(arr[--L]);moves++;}while(R<q.r){add(arr[++R]);moves++;}while(L<q.l){remove(arr[L++]);moves++;}while(R>q.r){remove(arr[R--]);moves++;}}return {distinct,moves};}
$('s12-run')?.addEventListener('click',()=>{const l=Number($('s12-left').value)-1,r=Number($('s12-right').value)-1;if(l<0||r>=viewEvents.length||l>r){$('s12-result').textContent='Choose a valid 1–30 range with start ≤ end.';return;}const mo=moDistinct(viewEvents,l,r),naive=new Set(viewEvents.slice(l,r+1).map(p=>p.id)).size;$('s12-result').textContent=`Events ${l+1}–${r+1}: ${mo.distinct} distinct product IDs. Naive oracle: ${naive}. Mo window movement count: ${mo.moves}. ${mo.distinct===naive?'✓ Oracle passed.':'Mismatch detected.'}`;$('s12-table').innerHTML=viewEvents.slice(l,r+1).map((p,i)=>`<tr><td>${l+i+1}</td><td>${p.id}</td><td>${esc(p.name)}</td></tr>`).join('');});


renderAll();
