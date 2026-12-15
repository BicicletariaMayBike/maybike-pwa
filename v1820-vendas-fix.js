/* May Bike ERP V18.2.0 - sequência segura de venda, histórico e impressão */
(function(){
 'use strict';
 let lastSave=Promise.resolve(true),savingSale=false;
 const originalSave=window.save;
 if(typeof originalSave==='function'){
  window.save=function(){
   try{
    lastSave=Promise.resolve(originalSave.apply(this,arguments));
    window.__mbLastSavePromise=lastSave;
   }catch(e){lastSave=Promise.reject(e);window.__mbLastSavePromise=lastSave}
   return lastSave;
  };
 }
 const originalPrint=window.printDocumentoVenda;
 if(typeof originalPrint==='function'){
  window.printDocumentoVenda=async function(id){
   try{await lastSave}catch(e){console.error('May Bike: falha antes de imprimir documento',e)}
   const venda=(Array.isArray(st.vendas)?st.vendas:[]).find(v=>String(v.id)===String(id));
   if(!venda){alert('Esta venda não foi localizada no histórico deste computador. Verifique a sincronização antes de tentar imprimir.');return}
   return originalPrint.apply(this,arguments);
  };
 }
 const originalRec=window.printRec;
 if(typeof originalRec==='function'){
  window.printRec=async function(id){
   try{await lastSave}catch(e){}
   return window.printDocumentoVenda?window.printDocumentoVenda(id):originalRec.apply(this,arguments);
  };
 }
 const originalVenda=window.saveVendaRapida;
 if(typeof originalVenda==='function'){
  window.saveVendaRapida=async function(){
   if(savingSale)return;
   savingSale=true;
   const before=new Set((Array.isArray(st.vendas)?st.vendas:[]).map(v=>String(v.id)));
   try{
    const result=originalVenda.apply(this,arguments);
    try{await lastSave}catch(e){console.error('May Bike: erro ao aguardar salvamento da venda',e)}
    const added=(Array.isArray(st.vendas)?st.vendas:[]).find(v=>!before.has(String(v.id)));
    if(added){
     if(typeof render==='function'&&typeof current!=='undefined'&&current==='vendas')render('vendas');
     const cloud=document.getElementById('cloud');
     if(cloud && /pendente|local|falha/i.test(cloud.textContent||'')){
      cloud.title='Venda preservada neste computador. A sincronização com a nuvem ainda precisa ser concluída.';
     }
    }
    return result;
   }catch(e){
    console.error('May Bike: falha ao concluir venda',e);
    alert('Não foi possível concluir a rotina de venda: '+(e.message||e)+'. Confira o histórico antes de repetir para evitar venda duplicada.');
   }finally{savingSale=false}
  };
 }
 const originalVendas=window.vendas;
 if(typeof originalVendas==='function'){
  window.vendas=function(){
   if(!Array.isArray(st.vendas))st.vendas=[];
   if(!Array.isArray(st.os))st.os=[];
   try{return originalVendas.apply(this,arguments)}
   catch(e){
    console.error('May Bike: erro ao carregar histórico de vendas',e);
    const page=document.getElementById('p-vendas');
    if(page)page.innerHTML='<div class="card"><h3>Não foi possível carregar o histórico de vendas</h3><p>Os dados não foram apagados. O sistema encontrou um erro ao montar a tela. Abra o diagnóstico e envie a mensagem do console para corrigirmos.</p><button class="btn" onclick="v1802SyncNow(true)">Tentar sincronizar novamente</button></div>';
   }
  };
 }
})();
