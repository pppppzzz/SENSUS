(() => {
  'use strict';
  const dashboard=document.documentElement.hasAttribute('data-sensus-stats');
  if(!dashboard&&location.hostname!=='pppppzzz.github.io')return;
  const endpoint='https://busuanzi.9420.ltd/api';
  const canonical='https://pppppzzz.github.io/SENSUS/';
  const identityKey='sensus-analytics-identity';
  async function request(record){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),6000);
    try {
      const headers={'x-bsz-referer':canonical};
      if(record){
        try {const identity=localStorage.getItem(identityKey);if(identity)headers.Authorization='Bearer '+identity;} catch {}
      }
      const response=await fetch(endpoint,{method:record?'PUT':'GET',headers,credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,cache:'no-store'});
      if(!response.ok)throw new Error('Statistics unavailable');
      if(record){
        const identity=response.headers.get('Set-Bsz-Identity');
        if(identity){try {localStorage.setItem(identityKey,identity);} catch {}}
        return;
      }
      const result=await response.json();
      if(!result.success||!Number.isFinite(result.data?.page_pv)||!Number.isFinite(result.data?.page_uv))throw new Error('Invalid statistics');
      return result.data;
    } finally {clearTimeout(timer);}
  }
  if(dashboard){
    const button=document.getElementById('refresh-stats');
    const status=document.getElementById('stats-status');
    async function refresh(){
      button.disabled=true;status.textContent='正在读取统计…';
      try {
        const data=await request(false);
        document.getElementById('page-views').textContent=data.page_pv.toLocaleString('zh-CN');
        document.getElementById('visitors').textContent=data.page_uv.toLocaleString('zh-CN');
        status.textContent='更新时间：'+new Date().toLocaleString('zh-CN');
      } catch {status.textContent='统计服务暂时不可用，稍后点击刷新重试。';}
      finally {button.disabled=false;}
    }
    button.addEventListener('click',refresh);refresh();
    return;
  }
  const record=()=>request(true).catch(()=>{});
  const schedule=()=>{
    if('requestIdleCallback' in window)requestIdleCallback(record,{timeout:2000});
    else setTimeout(record,1000);
  };
  if(document.readyState==='complete')schedule();
  else window.addEventListener('load',schedule,{once:true});
})();
