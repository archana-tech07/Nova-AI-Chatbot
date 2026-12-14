const form=document.getElementById("chatForm"),input=document.getElementById("messageInput");
const messages=document.getElementById("messages"),welcome=document.getElementById("welcome");
const sendButton=document.getElementById("sendButton"),historyList=document.getElementById("historyList");
const chatArea=document.getElementById("chatArea"),sidebar=document.getElementById("sidebar");
const KEY="nova-ai-chat-history";let conversation=loadHistory(),busy=false;
function loadHistory(){try{const value=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(value)?value:[]}catch{return[]}}
function saveHistory(){localStorage.setItem(KEY,JSON.stringify(conversation));renderHistory()}
function renderHistory(){historyList.innerHTML="";if(!conversation.length){historyList.innerHTML='<div class="empty-history">Your recent chats will appear here.</div>';return}
const first=conversation.find(x=>x.role==="user");const title=first?first.text:"New conversation";const b=document.createElement("button");b.className="history-item";b.textContent="◦  "+title.slice(0,34);b.title=title;b.onclick=()=>sidebar.classList.remove("open");historyList.appendChild(b)}
function addMessage(role,text){const row=document.createElement("div");row.className="message "+(role==="user"?"user":"assistant");
const avatar=document.createElement("div");avatar.className="avatar";avatar.textContent=role==="user"?"Y":"✦";
const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.append(avatar,bubble);messages.appendChild(row);chatArea.scrollTop=chatArea.scrollHeight}
function renderConversation(){messages.innerHTML="";conversation.forEach(x=>addMessage(x.role,x.text));welcome.hidden=conversation.length>0;renderHistory()}
function typing(show){document.getElementById("typingIndicator")?.remove();if(show){const row=document.createElement("div");row.id="typingIndicator";row.className="message assistant";row.innerHTML='<div class="avatar">✦</div><div class="bubble"><div class="typing"><span></span><span></span><span></span></div></div>';messages.appendChild(row);chatArea.scrollTop=chatArea.scrollHeight}}
async function sendMessage(value){const text=value.trim();if(!text||busy)return;welcome.hidden=true;addMessage("user",text);
const history=conversation.slice(-20).map(x=>({role:x.role==="assistant"?"model":"user",text:x.text}));
conversation.push({role:"user",text});saveHistory();input.value="";input.style.height="auto";busy=true;sendButton.disabled=true;input.disabled=true;typing(true);
try{const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text,history})});
const data=await res.json();typing(false);if(!res.ok)throw new Error(data.error||"Request failed.");addMessage("assistant",data.reply);conversation.push({role:"assistant",text:data.reply});saveHistory()}
catch(err){typing(false);addMessage("assistant","Sorry, "+err.message)}
finally{typing(false);busy=false;sendButton.disabled=false;input.disabled=false;input.focus()}}
function clearChat(){conversation=[];localStorage.removeItem(KEY);messages.innerHTML="";welcome.hidden=false;renderHistory();input.focus()}
form.addEventListener("submit",e=>{e.preventDefault();sendMessage(input.value)});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,130)+"px"});
input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
document.getElementById("clearButton").addEventListener("click",clearChat);
document.getElementById("newChatButton").addEventListener("click",()=>{clearChat();sidebar.classList.remove("open")});
document.getElementById("mobileMenu").addEventListener("click",()=>sidebar.classList.toggle("open"));
document.querySelectorAll(".suggestion").forEach(b=>b.addEventListener("click",()=>sendMessage(b.dataset.prompt)));
renderConversation();
