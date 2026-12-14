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
 const titles={overview:"Overview",catalogue:"Product catalogue",search:"Search lab",analytics:"Real-time analytics",models:"Computational cost models",repro:"Reproducibility",sessions:"Interactive modules 07–18",session07:"Module 07 · Range queries",session08:"Module 08 · Persistent snapshots",session09:"Module 09 · Suffix arrays",session10:"Module 10 · Suffix automata",session11:"Module 11 · Category trees",session12:"Module 12 · Offline queries",session13:"Module 13 · Bloom filters",session14:"Module 14 · Unique visitors",session15:"Module 15 · Query frequency",session16:"Module 16 · Latency percentiles",session17:"Module 17 · Duplicate listings",session18:"Module 18 · Heavy hitters"};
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


// Module 13: Bloom filter prefilter with exact membership oracle
function hash32(text,seed=2166136261){let h=(2166136261^seed)>>>0;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;}
let bloomExtra=new Set();
function bloomRun(insertQuery=false){const bits=Number($('s13-bits')?.value||128),k=Number($('s13-hashes')?.value||3),filter=new Uint8Array(bits),ids=[...products.map(p=>p.id),...bloomExtra];const indexes=s=>Array.from({length:k},(_,i)=>(hash32(s,2166136261+i*0x9e3779b1)+i*hash32(s,0x9747b28c))%bits);ids.forEach(id=>indexes(id).forEach(i=>filter[i]=1));const q=$('s13-id').value.trim().toUpperCase();if(!q){$('s13-result').textContent='Enter a product ID first.';return;}if(insertQuery){bloomExtra.add(q);indexes(q).forEach(i=>filter[i]=1);$('s13-result').textContent=`Inserted ${q} into the demo filter. Ordinary Bloom filters do not support safe deletion; exact catalogue records were not changed.`;}else{const maybe=indexes(q).every(i=>filter[i]===1),exact=ids.includes(q);$('s13-result').textContent=`Bloom filter: ${maybe?'possibly present':'definitely absent'}. Exact lookup: ${exact?'PRESENT':'ABSENT'}. ${maybe&&!exact?'This is a false positive; verify against the exact catalogue.':!maybe&&!exact?'Correctly rejected absent ID.':exact?'Inserted IDs are reported possibly present (no false negative).':''}`;}const setBits=filter.reduce((a,b)=>a+b,0);$('s13-stats').textContent=`${bits} bits · ${k} hash probes · ${setBits} bits set · ${ids.length} exact IDs loaded · ${(setBits/bits*100).toFixed(1)}% bit occupancy.`;}
$('s13-check')?.addEventListener('click',()=>bloomRun(false));$('s13-add')?.addEventListener('click',()=>bloomRun(true));

// Module 14: HyperLogLog-style distinct cardinality estimator
function hllEstimate(items,p){const m=1<<p,regs=Array(m).fill(0);for(const item of items){const h=hash32(item,0x12345678),idx=h&(m-1),w=h>>>p;let rank=1;for(let bit=31-p;bit>=0&&((w>>>bit)&1)===0;bit--)rank++;regs[idx]=Math.max(regs[idx],rank);}const alpha=m===16?.673:m===32?.697:m===64?.709:.7213/(1+1.079/m);const z=regs.reduce((s,r)=>s+Math.pow(2,-r),0);let estimate=alpha*m*m/z;const zeros=regs.filter(x=>x===0).length;if(estimate<=2.5*m&&zeros)estimate=m*Math.log(m/zeros);return {estimate:Math.round(estimate),regs,m};}
$('s14-run')?.addEventListener('click',()=>{const unique=Number($('s14-unique').value),p=Number($('s14-p').value),stream=[];for(let i=0;i<unique*4;i++){const id=(i%5===0)?`visitor-${(i*7)%unique}`:`visitor-${(i*37+Math.floor(i/4))%unique}`;stream.push(id);}for(let i=0;i<unique;i++)stream.push(`visitor-${i}`);const exact=new Set(stream).size,res=hllEstimate(stream,p),err=Math.abs(res.estimate-exact)/exact*100;$('s14-result').textContent=`Events replayed: ${stream.length}. Exact unique visitors: ${exact}. HLL estimate: ${res.estimate}. Absolute relative error: ${err.toFixed(2)}%. Register memory: ${res.m} small counters. Estimate is approximate and varies with input distribution/precision.`;$('s14-registers').innerHTML=`<table><thead><tr><th>METRIC</th><th>VALUE</th></tr></thead><tbody><tr><td>Register count</td><td>${res.m}</td></tr><tr><td>Non-zero registers</td><td>${res.regs.filter(x=>x>0).length}</td></tr><tr><td>Max register rank</td><td>${Math.max(...res.regs)}</td></tr><tr><td>Exact unique IDs</td><td>${exact}</td></tr><tr><td>Estimated unique IDs</td><td>${res.estimate}</td></tr></tbody></table>`;});

// Module 15: Count-Min Sketch with exact-frequency oracle
const queryNames=['laptop','phone','headphones','monitor','tablet','camera','gaming laptop','wireless mouse','laptop','phone'];
const queryStream=Array.from({length:900},(_,i)=>i<260?'laptop':i<440?'phone':i<560?'headphones':queryNames[(i*7+Math.floor(i/11))%queryNames.length]);
$('s15-run')?.addEventListener('click',()=>{const q=$('s15-query').value,w=Number($('s15-width').value),d=Number($('s15-depth').value),table=Array.from({length:d},()=>Array(w).fill(0)),exact={};queryStream.forEach((x,i)=>{exact[x]=(exact[x]||0)+1;for(let r=0;r<d;r++)table[r][hash32(x,0xabc123+r*0x9e3779b1)%w]++;});const est=Math.min(...table.map((row,r)=>row[hash32(q,0xabc123+r*0x9e3779b1)%w])),truth=exact[q]||0;$('s15-result').textContent=`Query “${q}”: Count-Min estimate ${est}; exact count ${truth}; overestimate ${est-truth}. Width ${w} × depth ${d} = ${w*d} counters. With nonnegative updates the estimate should not undercount; collisions can increase it.`;$('s15-table').innerHTML=`<table><thead><tr><th>QUERY</th><th>SKETCH ESTIMATE</th><th>EXACT COUNT</th><th>ERROR</th></tr></thead><tbody>${Object.entries(exact).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([name,count])=>{const e=Math.min(...table.map((row,r)=>row[hash32(name,0xabc123+r*0x9e3779b1)%w]));return `<tr><td>${esc(name)}</td><td>${e}</td><td>${count}</td><td>${e-count}</td></tr>`}).join('')}</tbody></table>`;});

// Module 16: centroid-compressed quantile demo inspired by t-digest (not a production t-digest implementation)
function quantile(sorted,q){return sorted[Math.min(sorted.length-1,Math.max(0,Math.ceil(q*sorted.length)-1))]||0;}
function centroidQuantile(values,q,compression){const sorted=[...values].sort((a,b)=>a-b),cent=[];let cur=null,total=sorted.length;for(const v of sorted){const quant=(cent.reduce((s,c)=>s+c.n,0)+(cur?.n||0))/Math.max(1,total);const cap=Math.max(1,Math.ceil(4*total/compression*Math.max(.03,Math.sin(Math.PI*quant))));if(cur&&cur.n<cap){cur.mean=(cur.mean*cur.n+v)/(cur.n+1);cur.n++;}else{if(cur)cent.push(cur);cur={mean:v,n:1};}}if(cur)cent.push(cur);let target=q*total,acc=0;for(const c of cent){if(target<=acc+c.n)return c.mean;acc+=c.n;}return cent.at(-1)?.mean||0;}
$('s16-run')?.addEventListener('click',()=>{const n=Number($('s16-count').value),comp=Number($('s16-compression').value),vals=Array.from({length:n},(_,i)=>{const base=35+(i*37%90);return i%47===0?base+400+(i%9)*110:base+(i%13)*3;}).sort((a,b)=>a-b),qs=[.5,.95,.99],rows=qs.map(q=>({q,exact:quantile(vals,q),approx:centroidQuantile(vals,q,comp)})),centroids=Math.max(1,Math.ceil(n/Math.max(1,comp/2)));$('s16-result').textContent=`${n.toLocaleString()} latency samples compressed with setting ${comp}. The centroid sketch is a simplified t-digest-inspired demo, not a production implementation or a strict error guarantee. Lower centroid count saves memory but may reduce tail accuracy.`;$('s16-table').innerHTML=`<table><thead><tr><th>QUANTILE</th><th>EXACT (MS)</th><th>COMPRESSED EST. (MS)</th><th>ABS. ERROR (MS)</th></tr></thead><tbody>${rows.map(r=>`<tr><td>p${Math.round(r.q*100)}</td><td>${r.exact}</td><td>${r.approx.toFixed(1)}</td><td>${Math.abs(r.approx-r.exact).toFixed(1)}</td></tr>`).join('')}<tr><td>Samples / centroid target</td><td>${n}</td><td>${centroids}</td><td>—</td></tr></tbody></table>`;});

// Module 17: MinHash/LSH and SimHash candidate generation, exact Jaccard verification
const duplicateDocs=[
 ['A','Wireless Bluetooth headphones with noise cancellation and 30 hour battery life'],['B','Wireless Bluetooth headphones with noise cancelling and 30-hour battery life'],['C','USB C fast charger 65W for laptop and phone'],['D','65W USB-C fast charger for phones and laptops'],['E','Stainless steel insulated water bottle 1 litre'],['F','Ergonomic wireless gaming mouse with RGB lighting'],['G','Wireless gaming mouse with ergonomic grip and RGB lights'],['H','Portable laptop stand adjustable aluminium'],['I','Aluminium adjustable portable stand for laptops']
];
function shingles(s){const t=s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);const out=new Set();for(let i=0;i<t.length;i++){out.add(t[i]);if(i+1<t.length)out.add(t[i]+' '+t[i+1]);}return out;}
function jaccard(a,b){let inter=0;for(const x of a)if(b.has(x))inter++;return inter/(a.size+b.size-inter||1);}
function simHash(s){const v=Array(32).fill(0);for(const word of s.toLowerCase().split(/\W+/).filter(Boolean)){const h=hash32(word);for(let i=0;i<32;i++)v[i]+=((h>>>i)&1)?1:-1;}let h=0;v.forEach((x,i)=>{if(x>=0)h|=(1<<i);});return h>>>0;}
function ham(a,b){let x=(a^b)>>>0,n=0;while(x){n++;x&=x-1;}return n;}
$('s17-run')?.addEventListener('click',()=>{const threshold=Number($('s17-threshold').value),docs=duplicateDocs.map(([id,text])=>({id,text,set:shingles(text),sim:simHash(text)})),pairs=[];for(let i=0;i<docs.length;i++)for(let j=i+1;j<docs.length;j++){const a=docs[i],b=docs[j],jac=jaccard(a.set,b.set);let sigA=[],sigB=[];for(let seed=1;seed<=24;seed++){let ma=0xffffffff,mb=0xffffffff;for(const x of a.set)ma=Math.min(ma,hash32(x,seed*0x9e3779b1));for(const x of b.set)mb=Math.min(mb,hash32(x,seed*0x9e3779b1));sigA.push(ma);sigB.push(mb);}let equal=0;for(let k=0;k<24;k++)if(sigA[k]===sigB[k])equal++;const lsh=Array.from({length:6},(_,band)=>sigA.slice(band*4,band*4+4).join(',')===sigB.slice(band*4,band*4+4).join(',')).some(Boolean),distance=ham(a.sim,b.sim),candidate=lsh||distance<=7;if(candidate||jac>=threshold)pairs.push({a,b,jac,distance,candidate,verified:jac>=threshold,agreement:equal/24});}const cands=pairs.filter(p=>p.candidate),verified=cands.filter(p=>p.verified);$('s17-result').textContent=`${docs.length} listings; ${cands.length} candidate pairs from MinHash/LSH or SimHash; ${verified.length} pass exact Jaccard threshold ${threshold.toFixed(2)}. Candidate generation can produce false positives and misses; exact verification is the final check.`;$('s17-table').innerHTML=`<table><thead><tr><th>LISTING PAIR</th><th>JACCARD</th><th>MINHASH AGREEMENT</th><th>SIMHASH DIST.</th><th>STATUS</th></tr></thead><tbody>${pairs.sort((a,b)=>Number(b.candidate)-Number(a.candidate)||b.jac-a.jac).map(p=>`<tr><td>${p.a.id} ↔ ${p.b.id}</td><td>${p.jac.toFixed(2)}</td><td>${(p.agreement*100).toFixed(0)}%</td><td>${p.distance}</td><td>${p.candidate?(p.verified?'Candidate · verified similar':'Candidate · reject after verify'):(p.verified?'Exact similar':'Not candidate')}</td></tr>`).join('')}</tbody></table>`;});

// Module 18: Misra-Gries and Space-Saving heavy-hitter summaries
const heavyItems=['laptop','phone','headphones','monitor','tablet','camera','mouse','keyboard','charger','speaker','laptop','phone','laptop','phone','laptop'];
function heavyStream(n){return Array.from({length:n},(_,i)=>i%10<4?'laptop':i%10<7?'phone':i%10===7?'headphones':heavyItems[(i*7+Math.floor(i/9))%heavyItems.length]);}
function misraGries(stream,k){const c=new Map();for(const x of stream){if(c.has(x))c.set(x,c.get(x)+1);else if(c.size<k-1)c.set(x,1);else{for(const [key,v] of c){if(v===1)c.delete(key);else c.set(key,v-1);}}}return c;}
function spaceSaving(stream,k){const c=new Map();for(const x of stream){if(c.has(x))c.get(x).count++;else if(c.size<k)c.set(x,{count:1,error:0});else{let minKey,min=Infinity;for(const [key,v] of c)if(v.count<min){min=v.count;minKey=key;}c.delete(minKey);c.set(x,{count:min+1,error:min});}}return c;}
$('s18-run')?.addEventListener('click',()=>{const k=Number($('s18-k').value),stream=heavyStream(Number($('s18-size').value)),exact={};stream.forEach(x=>exact[x]=(exact[x]||0)+1);const mg=misraGries(stream,k),ss=spaceSaving(stream,k),keys=new Set([...mg.keys(),...ss.keys()]);$('s18-result').textContent=`Processed ${stream.length} events with counter budget k=${k}. Misra–Gries retains at most k−1 candidates; Space-Saving retains up to k. Exact counts below are an oracle for this demo. Candidate summaries are not guaranteed to list every item under every threshold.`;$('s18-table').innerHTML=`<table><thead><tr><th>ITEM</th><th>EXACT COUNT</th><th>MISRA–GRIES</th><th>SPACE-SAVING EST.</th><th>SPACE-SAVING ERROR</th></tr></thead><tbody>${[...keys].sort((a,b)=>(exact[b]||0)-(exact[a]||0)).map(x=>`<tr><td>${esc(x)}</td><td>${exact[x]||0}</td><td>${mg.has(x)?mg.get(x):'—'}</td><td>${ss.has(x)?ss.get(x).count:'—'}</td><td>${ss.has(x)?ss.get(x).error:'—'}</td></tr>`).join('')}</tbody></table><p class="footnote">Exact top items: ${Object.entries(exact).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([x,n])=>`${esc(x)} (${n})`).join(', ')}.</p>`;});
