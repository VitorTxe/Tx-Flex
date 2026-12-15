import {readFile} from 'node:fs/promises';
import {parseEnv} from 'node:util';
const env=parseEnv(await readFile('.env','utf8'));
const key=env.BREVO_API_KEY?.trim();
const redact=(s)=>String(s??'').replaceAll(key||'__none__','[secret]').replace(/[\w.+-]+@[\w.-]+/g,'[email]').replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g,'[IP]');
const targetEmail=process.argv[2]?.trim();
const endpoints=['account','senders'];
if(targetEmail) endpoints.push('smtp/statistics/events?limit=10&email='+encodeURIComponent(targetEmail));
for (const endpoint of endpoints) {
 try {
  const r=await fetch('https://api.brevo.com/v3/'+endpoint,{headers:{'api-key':key,accept:'application/json'},signal:AbortSignal.timeout(15000)});
  const d=await r.json().catch(()=>null);
  let detail;
  if(!r.ok) detail={code:d?.code,message:redact(d?.message)};
  else if(endpoint==='account') detail={relay:d?.relay,plans:d?.plan?.map(p=>({type:p.type,credits:p.credits,creditsType:p.creditsType}))};
  else if(endpoint==='senders') detail={configuredSender:d?.senders?.filter(s=>s.email?.toLowerCase()===env.BREVO_FROM_EMAIL?.trim().toLowerCase()).map(s=>({active:s.active,dkim:s.dkim,spf:s.spf})),senderCount:d?.senders?.length};
  else detail={events:d?.events?.map(e=>({date:e.date,event:e.event,reason:redact(e.reason)}))};
  console.log(JSON.stringify({endpoint:endpoint.split('?')[0],status:r.status,...detail}));
 }catch(e){console.log(JSON.stringify({endpoint:endpoint.split('?')[0],error:e.name,cause:e.cause?.code}));}
}
