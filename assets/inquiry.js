document.addEventListener('DOMContentLoaded',()=>{
 'use strict';
 const items=window.SG_PRODUCTS||[], list=document.getElementById('selectedProducts'), form=document.getElementById('inquiryForm'), state=window.SG_INQUIRY, status=document.getElementById('formStatus'), preview=document.getElementById('messagePreview');if(!form||!state)return;
 const params=new URLSearchParams(location.search);const prod=items.find(p=>p.id===params.get('product'));if(prod)state.add(prod.id);
 if(params.get('custom')==='1'){form.elements.type.value='OEM / ODM customization'}
 function render(){
  list.replaceChildren();const selected=state.get().map(id=>items.find(p=>p.id===id)).filter(Boolean);
  if(!selected.length){const empty=document.createElement('div');empty.className='empty-list';empty.textContent='No products selected. Browse the catalog or describe your custom project below.';list.append(empty)}
  for(const p of selected){
   const row=document.createElement('div');row.className='selected-product';
   if(p.image){const im=document.createElement('img');im.src=p.image;im.alt='';row.append(im)}else{const span=document.createElement('span');span.textContent=p.id;row.append(span)}
   const body=document.createElement('div'), title=document.createElement('a');title.href=p.path;title.textContent=p.title;const small=document.createElement('small');small.textContent=p.id;body.append(title,small);row.append(body);
   const rm=document.createElement('button');rm.type='button';rm.textContent='Remove';rm.setAttribute('aria-label','Remove '+p.id);rm.addEventListener('click',()=>state.remove(p.id));row.append(rm);list.append(row)
  }
 }
 function compose(){
  const selected=state.get().map(id=>items.find(p=>p.id===id)).filter(Boolean);
  const val=k=>form.elements[k].value.trim()||'Not specified';
  return ['Hello Starlink Galaxy Sales Team,','','I would like to request a quotation / product review.','','Name: '+val('name'),'Business email: '+val('email'),'Company: '+val('company'),'Market: '+val('market'),'Website: '+val('website'),'Inquiry type: '+val('type'),'Equipment model: '+val('model'),'Expected quantity: '+val('quantity'),'','Product families:',...(selected.length?selected.map(p=>'- '+p.id+' | '+p.title):['- No catalog families selected']), 'Other product or project: '+val('other'),'','Additional requirements:',val('requirements'),'','Please confirm exact product compatibility, specification, MOQ, price, sample availability and lead time.','','Thank you,',val('name')].join('\n');
 }
 function show(text){status.hidden=false;status.textContent=text}
 form.addEventListener('submit',e=>{e.preventDefault();const body=compose();preview.value=body;preview.hidden=false;const subject='Starlink Galaxy B2B inquiry — '+(form.elements.company.value.trim()||'Product quotation');location.href='mailto:sales@starlinkgalaxy.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);show('Your email application should open with a draft. Review and send the message there. If it does not open, copy the inquiry text and email it directly.');});
 document.getElementById('copyInquiry').addEventListener('click',async()=>{const body=compose();preview.value=body;preview.hidden=false;try{await navigator.clipboard.writeText(body);show('Inquiry text copied. Paste it into your email and send it to sales@starlinkgalaxy.com.')}catch(e){preview.focus();preview.select();show('The inquiry text is ready below. Copy it manually and email sales@starlinkgalaxy.com.')}});
 render();document.addEventListener('sg:inquiry-change',render);window.addEventListener('storage',render);
});
