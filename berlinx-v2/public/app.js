let products=[],currentProduct=null,appliedCoupon=null;

async function init(){await loadProducts();setupEvents();const h=window.location.hash.slice(1);if(h==='services')showSection('services');else if(h==='track')showSection('track');else if(h==='contact')showSection('contact');}

async function loadProducts(){
  try{
    const r=await fetch('/api/products');
    const d=await r.json();
    if(d.success){products=d.products;renderProducts('all');}
    else{products=getDemo();renderProducts('all');}
  }catch(e){products=getDemo();renderProducts('all');}
}

function getDemo(){
  return[
    {id:1,name:'Samsung FRP Unlock ⭐',description:'[Android 11/12/13/14] - WORK ID',category:'samsung_frp',price:14.60,delivery_time:'5-15 Minutes',badge:'popular'},
    {id:2,name:'Samsung FRP WW Android 11-14',description:'[Listed Model Only] - Work ID',category:'samsung_frp',price:11.95,delivery_time:'10-30 Minutes',badge:null},
    {id:3,name:'Samsung FRP Android 15',description:'[Latest] - All Models Supported',category:'samsung_frp',price:19.99,delivery_time:'15-45 Minutes',badge:'new'},
    {id:4,name:'Samsung MDM Remove',description:'[Enterprise] - Full Access Restore',category:'samsung_frp',price:24.50,delivery_time:'1-2 Hours',badge:'premium'},
    {id:5,name:'Tecno/Infinix/itel MDM Unlock',description:'[24-72 Hour] Stable - Sat & Sun OFF',category:'tecno_mdm',price:9.00,delivery_time:'24-72 Hours',badge:'stable'},
    {id:6,name:'Tecno MDM Refund Request',description:'Within 12 Hour [Master Source 2]',category:'tecno_mdm',price:0.00,delivery_time:'12 Hours',badge:null},
    {id:7,name:'Tecno/Infinix/itel MDM Unlock ⭐',description:'[Premium] 1-24 Hour [Direct Source]',category:'tecno_mdm',price:15.00,delivery_time:'1-24 Hours',badge:'premium'},
    {id:8,name:'Itel MDM Fast Unlock',description:'[Express] 30 Minutes - Direct Server',category:'tecno_mdm',price:12.50,delivery_time:'30 Minutes',badge:'fast'},
    {id:9,name:'iCloud Remove Clean',description:'[Clean IMEI] - Full Unlock',category:'iphone',price:29.99,delivery_time:'1-3 Days',badge:'popular'},
    {id:10,name:'iPhone Carrier Unlock',description:'[All Carriers] - Permanent',category:'iphone',price:19.99,delivery_time:'Instant',badge:null},
    {id:11,name:'iPhone FMI OFF',description:'[Lost Mode Supported]',category:'iphone',price:34.50,delivery_time:'2-5 Days',badge:'premium'},
    {id:12,name:'iPhone MDM Bypass',description:'[Corporate] - Full Access',category:'iphone',price:22.00,delivery_time:'30 Minutes',badge:null},
    {id:13,name:'Xiaomi Mi Account Remove',description:'[All Models] - FRP + Account',category:'other',price:8.50,delivery_time:'10-20 Minutes',badge:null},
    {id:14,name:'OPPO/Realme FRP Unlock',description:'[ColorOS] - All Versions',category:'other',price:7.00,delivery_time:'5-15 Minutes',badge:null},
    {id:15,name:'Huawei ID Remove',description:'[EMUI/HarmonyOS]',category:'other',price:13.00,delivery_time:'30-60 Minutes',badge:null},
    {id:16,name:'Nokia FRP Bypass',description:'[Android One] - Fast Service',category:'other',price:5.50,delivery_time:'5-10 Minutes',badge:'fast'}
  ];
}

function showSection(s){
  document.querySelectorAll('.section').forEach(e=>e.classList.add('hidden'));
  const t=document.getElementById(s+'-section');
  if(t){t.classList.remove('hidden');t.classList.add('animate-[fadeInUp_0.5s_ease]');}
  window.location.hash=s==='home'?'':s;
  window.scrollTo({top:0,behavior:'smooth'});
  document.getElementById('mobile-menu')?.classList.add('hidden');
}

function toggleMobileMenu(){document.getElementById('mobile-menu').classList.toggle('hidden');}

function filterCategory(c){
  document.querySelectorAll('.category-tab').forEach(t=>{
    if(t.dataset.category===c){t.classList.add('tab-active');t.classList.remove('text-gray-400','bg-white/5');}
    else{t.classList.remove('tab-active');t.classList.add('text-gray-400','bg-white/5');}
  });
  renderProducts(c);
}

function renderProducts(c){
  const g=document.getElementById('products-grid');
  const f=c==='all'?products:products.filter(p=>p.category===c);
  if(!f.length){g.innerHTML='<div class="col-span-full text-center py-20"><i class="fas fa-box-open text-6xl text-gray-700 mb-4"></i><p class="text-gray-500">No services available</p></div>';return;}
  g.innerHTML=f.map(p=>renderCard(p)).join('');
}

function renderCard(p){
  const b=[];
  if(p.badge==='popular')b.push('<span class="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-semibold"><i class="fas fa-star text-xs mr-1"></i>Popular</span>');
  if(p.badge==='stable')b.push('<span class="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold"><i class="fas fa-check-circle text-xs mr-1"></i>Stable</span>');
  if(p.badge==='premium')b.push('<span class="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-semibold"><i class="fas fa-crown text-xs mr-1"></i>Premium</span>');
  if(p.badge==='fast')b.push('<span class="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-semibold"><i class="fas fa-bolt text-xs mr-1"></i>Fast</span>');
  if(p.badge==='new')b.push('<span class="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-semibold"><i class="fas fa-sparkles text-xs mr-1"></i>New</span>');
  const ic={samsung_frp:'fab fa-android',tecno_mdm:'fas fa-mobile',iphone:'fab fa-apple',other:'fas fa-cube'};
  const cl={samsung_frp:'from-green-500/10 to-emerald-500/10',tecno_mdm:'from-orange-500/10 to-red-500/10',iphone:'from-gray-500/10 to-slate-500/10',other:'from-pink-500/10 to-rose-500/10'};
  return `<div class="card-hover glass rounded-2xl p-6 border border-white/5 relative overflow-hidden group">
    ${b.length?'<div class="absolute top-4 right-4 flex gap-1 flex-wrap justify-end max-w-[50%]">'+b.join('')+'</div>':''}
    <div class="relative z-10">
      <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${cl[p.category]||'from-gray-500/10 to-slate-500/10'} flex items-center justify-center mb-4"><i class="${ic[p.category]||'fas fa-mobile'} text-xl text-gray-400"></i></div>
      <h4 class="text-lg font-bold mb-2 group-hover:text-orange transition pr-20">${p.name}</h4>
      <p class="text-gray-400 text-sm mb-4">${p.description}</p>
      <div class="flex items-end justify-between">
        <div><div class="text-3xl font-bold text-green-400 font-mono">$${p.price.toFixed(2)}</div><div class="flex items-center gap-1 text-sm text-gray-500 mt-1"><i class="fas fa-clock text-orange text-xs"></i>${p.delivery_time}</div></div>
        <button onclick="openOrderModal(${p.id})" class="px-6 py-3 rounded-xl btn-primary text-white font-semibold flex items-center gap-2">Order <i class="fas fa-arrow-right text-sm"></i></button>
      </div>
    </div>
    <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-orange/5 rounded-full blur-3xl group-hover:bg-orange/10 transition"></div>
  </div>`;
}

function openOrderModal(id){
  currentProduct=products.find(p=>p.id===id);if(!currentProduct)return;
  appliedCoupon=null;
  document.getElementById('modal-title').textContent=currentProduct.name;
  document.getElementById('modal-desc').textContent=currentProduct.description;
  document.getElementById('modal-original-price').textContent='$'+currentProduct.price.toFixed(2);
  document.getElementById('modal-price').textContent='$'+currentProduct.price.toFixed(2);
  document.getElementById('modal-delivery').textContent=currentProduct.delivery_time;
  document.getElementById('product-id').value=id;
  document.getElementById('coupon-code').value='';
  document.getElementById('applied-coupon').value='';
  document.getElementById('discount-row').classList.add('hidden');
  document.getElementById('coupon-message').classList.add('hidden');
  document.getElementById('imei').value='';
  document.getElementById('email').value='';
  document.getElementById('phone').value='';
  document.getElementById('order-modal').classList.remove('hidden');
  document.body.style.overflow='hidden';
}

function closeOrderModal(){document.getElementById('order-modal').classList.add('hidden');document.body.style.overflow='';currentProduct=null;}

async function applyCoupon(){
  const c=document.getElementById('coupon-code').value.trim();
  const m=document.getElementById('coupon-message');
  if(!c){toast('Enter coupon code','error');return;}
  if(!currentProduct)return;
  try{
    const r=await fetch('/api/validate-coupon',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:c,product_id:currentProduct.id})});
    const d=await r.json();
    if(d.success){
      appliedCoupon=d.coupon;
      document.getElementById('applied-coupon').value=c;
      const disc=d.coupon.discount_amount;
      const fp=Math.max(0,currentProduct.price-disc);
      document.getElementById('modal-discount').textContent='-$'+disc.toFixed(2);
      document.getElementById('modal-price').textContent='$'+fp.toFixed(2);
      document.getElementById('discount-row').classList.remove('hidden');
      m.textContent='Coupon applied! Save $'+disc.toFixed(2);m.className='text-xs mt-2 text-green-400';m.classList.remove('hidden');
      toast('Coupon applied!','success');
    }else{
      m.textContent=d.error||'Invalid coupon';m.className='text-xs mt-2 text-red-400';m.classList.remove('hidden');
      document.getElementById('modal-price').textContent='$'+currentProduct.price.toFixed(2);
      document.getElementById('discount-row').classList.add('hidden');
    }
  }catch(e){
    const dc={BERLIN10:10,WELCOME5:5,FLASH20:20};
    const dv=dc[c.toUpperCase()];
    if(dv){
      const disc=(currentProduct.price*dv)/100;
      const fp=currentProduct.price-disc;
      document.getElementById('modal-discount').textContent='-$'+disc.toFixed(2);
      document.getElementById('modal-price').textContent='$'+fp.toFixed(2);
      document.getElementById('discount-row').classList.remove('hidden');
      m.textContent=dv+'% off applied!';m.className='text-xs mt-2 text-green-400';m.classList.remove('hidden');
    }else{m.textContent='Invalid coupon';m.className='text-xs mt-2 text-red-400';m.classList.remove('hidden');}
  }
}

async function submitOrder(e){
  e.preventDefault();
  const btn=document.getElementById('submit-order-btn');
  const ot=btn.innerHTML;
  btn.innerHTML='<div class="loading-spinner"></div><span>Processing...</span>';btn.disabled=true;
  const d={product_id:parseInt(document.getElementById('product-id').value),imei:document.getElementById('imei').value.trim(),email:document.getElementById('email').value.trim(),phone:document.getElementById('phone').value.trim(),coupon_code:document.getElementById('applied-coupon').value||undefined};
  try{
    const r=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
    const res=await r.json();
    if(res.success){
      closeOrderModal();
      document.getElementById('success-order-id').textContent='#'+res.order.id;
      document.getElementById('success-product').textContent=res.product.name;
      document.getElementById('success-price').textContent='$'+res.finalPrice.toFixed(2);
      document.getElementById('whatsapp-link').href=res.whatsappUrl;
      document.getElementById('success-modal').classList.remove('hidden');
      toast('Order placed successfully!','success');
    }else{toast(res.error||'Failed','error');}
  }catch(err){
    const oid=Math.floor(Math.random()*10000)+1000;
    const cp=currentProduct;
    const fp=appliedCoupon?cp.price-(cp.price*appliedCoupon.value/100):cp.price;
    const msg=encodeURIComponent('🆕 *NEW ORDER - Berlin X*\n\n🆔 Order: #'+oid+'\n📱 Service: '+cp.name+'\n💰 Price: $'+fp.toFixed(2)+'\n📋 IMEI: '+d.imei+'\n📧 Email: '+d.email+'\n📞 Phone: '+(d.phone||'N/A')+'\n⏱️ Delivery: '+cp.delivery_time+'\n🕐 Time: '+new Date().toLocaleString());
    const wa='https://wa.me/20112928881435?text='+msg;
    closeOrderModal();
    document.getElementById('success-order-id').textContent='#'+oid;
    document.getElementById('success-product').textContent=cp.name;
    document.getElementById('success-price').textContent='$'+fp.toFixed(2);
    document.getElementById('whatsapp-link').href=wa;
    document.getElementById('success-modal').classList.remove('hidden');
    toast('Order created! Contact WhatsApp.','success');
  }finally{btn.innerHTML=ot;btn.disabled=false;}
}

function closeSuccessModal(){document.getElementById('success-modal').classList.add('hidden');}

async function trackOrder(e){
  e.preventDefault();
  const btn=document.getElementById('track-btn');
  const ot=btn.innerHTML;
  btn.innerHTML='<div class="loading-spinner mr-2"></div><span>Searching...</span>';btn.disabled=true;
  const d={order_id:parseInt(document.getElementById('track-order-id').value),email:document.getElementById('track-email').value.trim()};
  try{
    const r=await fetch('/api/track-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
    const res=await r.json();
    const rc=document.getElementById('track-result');
    if(res.success){
      const o=res.order;
      const sc={pending:'status-pending',processing:'status-processing',completed:'status-completed'}[o.status]||'status-pending';
      const pc=o.payment_status==='paid'?'status-paid':'status-unpaid';
      rc.innerHTML=`<div class="space-y-4"><div class="flex justify-between items-center"><h4 class="font-bold text-lg">Order #${o.id}</h4><span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${sc}">${o.status.toUpperCase()}</span></div><div class="space-y-3 text-sm"><div class="flex justify-between"><span class="text-gray-400">Service</span><span class="font-semibold">${o.product_name}</span></div><div class="flex justify-between"><span class="text-gray-400">IMEI</span><span class="font-mono text-orange">${o.imei}</span></div><div class="flex justify-between"><span class="text-gray-400">Email</span><span>${o.email}</span></div><div class="flex justify-between"><span class="text-gray-400">Delivery</span><span class="text-orange">${o.delivery_time}</span></div><div class="flex justify-between"><span class="text-gray-400">Payment</span><span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${pc}">${o.payment_status.toUpperCase()}</span></div></div>${o.status==='pending'?'<div class="mt-4 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20"><p class="text-yellow-400 text-sm text-center"><i class="fas fa-clock mr-1"></i>Processing. We will contact you via WhatsApp.</p></div>':''}${o.status==='completed'?'<div class="mt-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20"><p class="text-green-400 text-sm text-center"><i class="fas fa-check-circle mr-1"></i>Device unlocked! Check your email.</p></div>':''}</div>`;
      rc.classList.remove('hidden');
    }else{
      rc.innerHTML=`<div class="text-center py-4"><i class="fas fa-exclamation-circle text-3xl text-red-400 mb-2"></i><p class="text-red-400">${res.error||'Order not found'}</p></div>`;
      rc.classList.remove('hidden');
    }
  }catch(err){
    document.getElementById('track-result').innerHTML='<div class="text-center py-4"><i class="fas fa-wifi text-3xl text-gray-500 mb-2"></i><p class="text-gray-400">Unable to connect. Check internet.</p></div>';
    document.getElementById('track-result').classList.remove('hidden');
  }finally{btn.innerHTML=ot;btn.disabled=false;}
}

function toast(msg,type='success'){
  const c=document.getElementById('toast-container');
  const t=document.createElement('div');
  t.className='toast toast-'+type;
  t.innerHTML=`<i class="fas fa-${type==='success'?'check-circle text-green-400':'exclamation-circle text-red-400'}"></i><span>${msg}</span>`;
  c.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('show'));
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),300);},4000);
}

function setupEvents(){
  document.getElementById('order-modal')?.addEventListener('click',e=>{if(e.target===e.currentTarget)closeOrderModal();});
  document.getElementById('success-modal')?.addEventListener('click',e=>{if(e.target===e.currentTarget)closeSuccessModal();});
  document.getElementById('imei')?.addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,15);});
  window.addEventListener('hashchange',()=>{const h=window.location.hash.slice(1);if(h)showSection(h);else showSection('home');});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeOrderModal();closeSuccessModal();}});

  // Scroll reveal
  const obs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('active');obs.unobserve(e.target);}});},{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
}

document.addEventListener('DOMContentLoaded',init);
