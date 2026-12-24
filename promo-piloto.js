/* Christian Robes - promocao de fim de ano (ate 31/12/2026) + lote piloto + compartilhamento.
   Aprovado por Lucas em 24/12/2026. Estoque enxuto da contagem de 23/12: 1 unidade por variacao.
   Nao altera o Gestao/Supabase: precos promocionais vivem neste mapa no codigo do site.
   Pecas sem foto real cadastrada aparecem sem foto (nada inventado). */
(function(){
'use strict';
var WA='5511915124211';
var A='assets/products/';
function brl(v){return 'R$ '+v;}
var ITEMS=[
 {slug:'terno-americano-azul-marinho',nome:'Terno americano azul-marinho',cat:'Ternos americanos',de:450,por:319,tamanhos:['46','50'],img:A+'americano-azul-marinho-2.webp'},
 {slug:'terno-americano-preto',nome:'Terno americano preto',cat:'Ternos americanos',de:450,por:319,tamanhos:['46'],img:A+'americano-preto-2.webp'},
 {slug:'terno-americano-marrom-caramelo',nome:'Terno americano marrom/caramelo',cat:'Ternos americanos',de:450,por:319,tamanhos:['48','54','56'],img:A+'americano-marrom-2.webp'},
 {slug:'terno-americano-off-white',nome:'Terno americano off-white',cat:'Ternos americanos',de:450,por:319,tamanhos:['54'],img:null},
 {slug:'terno-americano-vermelho',nome:'Terno americano vermelho',cat:'Ternos americanos',de:450,por:319,tamanhos:['56'],img:A+'americano-vermelho-2.webp'},
 {slug:'terno-americano-bege',nome:'Terno americano bege',cat:'Ternos americanos',de:450,por:319,tamanhos:['56'],img:A+'americano-caqui-2.webp'},
 {slug:'terno-italiano-bege-caqui',nome:'Terno italiano bege/cáqui',cat:'Ternos italianos',de:650,por:499,tamanhos:['48'],img:null},
 {slug:'terno-italiano-cinza-claro',nome:'Terno italiano cinza-claro',cat:'Ternos italianos',de:650,por:499,tamanhos:['50'],img:A+'italiano-xadrez-cinza-1.webp'},
 {slug:'terno-transpassado-cinza-xadrez',nome:'Terno transpassado cinza xadrez',cat:'Terno transpassado',de:850,por:649,tamanhos:['54'],img:null},
 {slug:'camisas-sociais',nome:'Camisas sociais',cat:'Camisas',de:null,por:120,tamanhos:['2','3','4','5','6'],img:null,nota:'17 unidades, 1 de cada variação. Cores: branca, azul-marinho, azul-claro/bebê, vinho/marsala, cinza, preta, mostarda/caramelo, verde e bege/mostarda. Confirmar cor e tamanho no WhatsApp.'},
 {slug:'camisas-com-abotoadura',nome:'Camisas sociais com abotoadura',cat:'Camisas',de:null,por:140,tamanhos:['3','6'],img:null,nota:'3 unidades: azul-claro tamanho 6, branca tamanho 6 e branca tamanho 3. Confirmar disponibilidade no WhatsApp.'},
 {slug:'gravatas',nome:'Gravatas',cat:'Gravatas',de:null,por:35,tamanhos:[],img:null,precoTxt:'R$ 35 ou 3 por R$ 100',nota:'54 unidades. Cores variadas: confirmar a cor no WhatsApp.'}
];
var ALIAS={'terno-americano-marrom':'terno-americano-marrom-caramelo','terno-azul-marinho':'terno-americano-azul-marinho','terno-americano-vermelho-56':'terno-americano-vermelho'};
function precoTxt(it){return it.precoTxt||(it.de?('de '+brl(it.de)+' por '+brl(it.por)+' até 31/12'):brl(it.por));}
function linkPeca(it){return location.origin+location.pathname+'?peca='+it.slug;}
function waLink(it,tamanho){
 var p=it.precoTxt||(it.de?(brl(it.por)+' (promoção até 31/12, de '+brl(it.de)+')'):brl(it.por));
 var msg='Olá! Vim pelo site e tenho interesse em: '+it.nome+(tamanho?(', tamanho '+tamanho):'')+', por '+p+'. Pode confirmar a disponibilidade'+(tamanho?'':' e o tamanho')+'? Obrigado!';
 return 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
}
function compartilhar(it,btn){
 var dados={title:it.nome+' — Christian Robes',text:it.nome+' — '+precoTxt(it)+' — Christian Robes',url:linkPeca(it)};
 function ok(){if(btn){var t=btn.textContent;btn.textContent='Link copiado!';setTimeout(function(){btn.textContent=t;},2000);}}
 if(navigator.share){navigator.share(dados).catch(function(){});}
 else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(dados.text+' '+dados.url).then(ok).catch(function(){prompt('Copie o link:',dados.url);});}
 else{prompt('Copie o link:',dados.url);}
}
var css=document.createElement('style');
css.textContent='.crp-sec{margin:2.2rem 0}.crp-sec h3{font-size:1.35rem;margin:0 0 .3rem}.crp-sec .crp-sub{color:#5c646e;margin:0 0 1rem;max-width:42rem}'
+'.crp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:1rem}'
+'.crp-card{border:1px solid #e2e5e9;border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column}'
+'.crp-card img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}'
+'.crp-semfoto{aspect-ratio:4/5;display:flex;align-items:center;justify-content:center;text-align:center;padding:1rem;background:#f4f5f7;color:#5c646e;font-size:.9rem}'
+'.crp-body{padding:.8rem;display:flex;flex-direction:column;gap:.35rem;flex:1}.crp-cat{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:#9aa3ae}'
+'.crp-nome{font-weight:600;line-height:1.25}.crp-preco{font-size:1.05rem}.crp-preco s{color:#9aa3ae;font-size:.9rem}'
+'.crp-tam{color:#5c646e;font-size:.88rem}.crp-acoes{margin-top:auto;display:flex;gap:.5rem;flex-wrap:wrap;padding-top:.5rem}'
+'.crp-btn{border:1px solid #16181c;background:#16181c;color:#fff;border-radius:99px;padding:.45rem .9rem;font-size:.88rem;cursor:pointer;text-decoration:none;display:inline-block}'
+'.crp-btn.sec{background:#fff;color:#16181c}.crp-promo-hero{font-weight:700;margin:.4rem 0}'
+'.crp-overlay{position:fixed;inset:0;background:rgba(10,10,11,.62);z-index:80;display:flex;align-items:flex-end;justify-content:center;padding:0}'
+'.crp-modal{background:#fff;width:100%;max-width:560px;max-height:92vh;overflow:auto;border-radius:18px 18px 0 0;padding:1rem 1rem 1.4rem}'
+'@media(min-width:640px){.crp-overlay{align-items:center;padding:1rem}.crp-modal{border-radius:18px}}'
+'.crp-modal img{width:100%;max-height:52vh;object-fit:cover;border-radius:12px}.crp-modal .crp-semfoto{border-radius:12px;aspect-ratio:16/9}'
+'.crp-tams{display:flex;gap:.5rem;flex-wrap:wrap;margin:.6rem 0}.crp-tam-btn{border:1px solid #c7ccd4;background:#fff;border-radius:99px;padding:.4rem .95rem;cursor:pointer}'
+'.crp-tam-btn[aria-pressed="true"]{background:#16181c;color:#fff;border-color:#16181c}.crp-fechar{float:right;border:0;background:none;font-size:1.5rem;cursor:pointer;line-height:1}'
+'.crp-share{margin-top:.6rem}';
document.head.appendChild(css);
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function precoHTML(it){return it.precoTxt?it.precoTxt:(it.de?('<s>'+brl(it.de)+'</s> '+brl(it.por)+' <small>até 31/12</small>'):brl(it.por));}
var modal=null;
function fechar(){
 if(modal){modal.remove();modal=null;}
 if(new URLSearchParams(location.search).get('peca')){history.replaceState(null,'',location.pathname);}
}
function abrir(it){
 fechar();
 var ov=el('div','crp-overlay');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',it.nome);
 var m=el('div','crp-modal');
 var x=el('button','crp-fechar','×');x.setAttribute('aria-label','Fechar');x.onclick=fechar;m.appendChild(x);
 if(it.img){var im=el('img');im.src=it.img;im.alt=it.nome;m.appendChild(im);}
 else{m.appendChild(el('div','crp-semfoto',it.nome+' — peça sem foto cadastrada; peça a foto e confirme no WhatsApp.'));}
 m.appendChild(el('p','crp-cat',it.cat));
 var h=el('h3',null,it.nome);h.style.margin='.2rem 0';m.appendChild(h);
 var pr=el('p','crp-preco');pr.innerHTML=precoHTML(it);m.appendChild(pr);
 var escolhido=it.tamanhos.length===1?it.tamanhos[0]:null;
 if(it.tamanhos.length){
  m.appendChild(el('p','crp-tam','Tamanhos (1 unidade por variação):'));
  var tw=el('div','crp-tams');
  it.tamanhos.forEach(function(t){
   var b=el('button','crp-tam-btn',t);b.setAttribute('aria-pressed',t===escolhido?'true':'false');
   b.onclick=function(){escolhido=t;tw.querySelectorAll('button').forEach(function(o){o.setAttribute('aria-pressed',o===b?'true':'false');});wa.href=waLink(it,escolhido);};
   tw.appendChild(b);
  });
  m.appendChild(tw);
 }
 m.appendChild(el('p','crp-tam',it.nota||'Estoque enxuto: confirmar disponibilidade no WhatsApp.'));
 var acoes=el('div','crp-acoes');
 var wa=el('a','crp-btn','Consultar no WhatsApp');wa.href=waLink(it,escolhido);wa.target='_blank';wa.rel='noopener';acoes.appendChild(wa);
 var sh=el('button','crp-btn sec','Compartilhar');sh.onclick=function(){compartilhar(it,sh);};acoes.appendChild(sh);
 m.appendChild(acoes);
 ov.appendChild(m);
 ov.addEventListener('click',function(e){if(e.target===ov)fechar();});
 document.body.appendChild(ov);modal=ov;
 history.replaceState(null,'',location.pathname+'?peca='+it.slug);
 x.focus();
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')fechar();});
function montarVitrine(){
 if(document.getElementById('lote-piloto'))return true;
 var grid=document.getElementById('grid');if(!grid||!grid.parentNode)return false;
 var sec=el('section','crp-sec');sec.id='lote-piloto';
 sec.appendChild(el('h3',null,'Lote piloto — promoção de fim de ano até 31/12'));
 sec.appendChild(el('p','crp-sub','Peças da contagem de 23/12, com estoque enxuto: 1 unidade por variação. Toque numa peça para ver tamanhos, compartilhar o link ou confirmar disponibilidade no WhatsApp.'));
 var g=el('div','crp-grid');
 ITEMS.forEach(function(it){
  var c=el('article','crp-card');
  if(it.img){var im=el('img');im.src=it.img;im.alt=it.nome;im.loading='lazy';c.appendChild(im);}
  else{c.appendChild(el('div','crp-semfoto',it.nome+' — sem foto cadastrada; confirme no WhatsApp.'));}
  var b=el('div','crp-body');
  b.appendChild(el('span','crp-cat',it.cat));
  b.appendChild(el('span','crp-nome',it.nome));
  var pr=el('span','crp-preco');pr.innerHTML=precoHTML(it);b.appendChild(pr);
  b.appendChild(el('span','crp-tam',it.tamanhos.length?('Tamanhos: '+it.tamanhos.join(', ')+' · 1 un. por variação · confirmar disponibilidade no WhatsApp'):'Confirmar cor e disponibilidade no WhatsApp'));
  var ac=el('div','crp-acoes');
  var ver=el('button','crp-btn','Ver peça');ver.onclick=function(){abrir(it);};ac.appendChild(ver);
  var sh=el('button','crp-btn sec','Compartilhar');sh.onclick=function(){compartilhar(it,sh);};ac.appendChild(sh);
  b.appendChild(ac);c.appendChild(b);g.appendChild(c);
 });
 sec.appendChild(g);
 grid.parentNode.insertBefore(sec,grid);
 return true;
}
function hero(){
 var nome=document.getElementById('heroName'),preco=document.getElementById('heroPrice'),cta=document.getElementById('heroWhats');
 if(!nome||!preco)return;
 var marrom=/marrom/i.test(nome.textContent||'');
 var linha=document.getElementById('heroPromo');
 if(marrom){
  if(!linha){linha=el('p','crp-promo-hero');linha.id='heroPromo';cta.parentNode.parentNode.insertBefore(linha,cta.parentNode);}
  var lt='Promoção de fim de ano até 31/12: terno americano de R$ 450 por R$ 319';if(linha.textContent!==lt)linha.textContent=lt;
  if(linha.style.display)linha.style.display='';
  var novo='<s>R$ 450</s> R$ 319';
  if(preco.innerHTML!==novo)preco.innerHTML=novo;
  if(cta){var wh=waLink(ITEMS[2],null);if(cta.href!==wh)cta.href=wh;var ct='Consultar no WhatsApp — R$ 319';if(cta.textContent!==ct)cta.textContent=ct;}
 }else if(linha&&linha.style.display!=='none'){linha.style.display='none';}
}
function ajustarCatalogo(){
 document.querySelectorAll('#grid *').forEach(function(elx){
  if(elx.children.length===0 && /R\$\s*399/.test(elx.textContent||'')) elx.innerHTML='<s>R$ 450</s> R$ 319 até 31/12';
 });
 document.querySelectorAll('#grid .card').forEach(function(card){
  if(card.dataset.crp)return;
  var nm=card.querySelector('.nm');if(!nm)return;
  var nome=nm.textContent||'';
  var it=null;
  if(/americano marrom/i.test(nome))it=ITEMS[2];
  else if(/azul-marinho|azul marinho/i.test(nome))it=ITEMS[0];
  else if(/vermelho/i.test(nome))it=ITEMS[4];
  if(!it)return;
  card.dataset.crp='1';
  var pr=card.querySelector('.cprice')||card.querySelector('.pr');if(pr)pr.innerHTML=precoHTML(it);
  var sh=el('button','crp-btn sec crp-share','Compartilhar');
  sh.addEventListener('click',function(e){e.stopPropagation();compartilhar(it,sh);});
  card.appendChild(sh);
 });
}
function iniciar(){
 hero();montarVitrine();ajustarCatalogo();
 var slug=new URLSearchParams(location.search).get('peca');
 if(slug){
  var alvo=ALIAS[slug]||slug;
  var it=ITEMS.filter(function(i){return i.slug===alvo;})[0];
  if(it)abrir(it);
 }
 new MutationObserver(function(){hero();ajustarCatalogo();}).observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
