(()=>{
  const root=document.documentElement;
  const themes=['polar','ultraviolet','chrome','volt'];
  const activeThemeButtons=[...document.querySelectorAll('[data-theme-switch]')];
  function applyTheme(id){
    if(!themes.includes(id))id='polar';
    root.dataset.theme=id==='polar'?'':id;
    activeThemeButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.themeSwitch===id)));
    try{localStorage.setItem('rocio_theme',id)}catch{}
  }
  let stored='polar';try{stored=localStorage.getItem('rocio_theme')||'polar'}catch{}
  applyTheme(stored);
  activeThemeButtons.forEach(btn=>btn.addEventListener('click',()=>applyTheme(btn.dataset.themeSwitch)));
  const menuToggle=document.querySelector('[data-menu-toggle]');
  const mobileNav=document.querySelector('[data-mobile-nav]');
  function closeMenu(){mobileNav?.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');if(menuToggle)menuToggle.textContent='Menú ☰';}
  menuToggle?.addEventListener('click',()=>{
    const opened=mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded',String(opened));
    menuToggle.textContent=opened?'Cerrar ×':'Menú ☰';
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
  const progress=document.querySelector('.scroll-progress');
  function updateProgress(){if(!progress)return;const h=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(h>0?Math.max(0,Math.min(100,window.scrollY/h*100)):0)+'%';}
  window.addEventListener('scroll',updateProgress,{passive:true});
  function parsedRoute(){
    let hash=location.hash||'#/inicio';
    if(!hash.startsWith('#/'))hash='#/inicio';
    const raw=hash.slice(2);const qPos=raw.indexOf('?');const path=qPos>=0?raw.slice(0,qPos):raw;const query=qPos>=0?raw.slice(qPos+1):'';
    const pieces=path.split('~');return {name:pages[pieces[0]]?pieces[0]:'inicio',anchor:pieces[1]||'',query:new URLSearchParams(query)};
  }
  let observers=[];

  function initOrgMarquee(){
    const marquee=document.querySelector('[data-org-marquee]');
    const pause=document.querySelector('.org-pause');
    if(!marquee||!pause)return;
    pause.addEventListener('click',()=>{
      const paused=marquee.classList.toggle('is-paused');
      pause.setAttribute('aria-pressed',String(paused));
      pause.innerHTML=paused?'REANUDAR <span aria-hidden="true">▶</span>':'PAUSAR <span aria-hidden="true">Ⅱ</span>';
      pause.setAttribute('aria-label',paused?'Reanudar movimiento de las marcas':'Pausar movimiento de las marcas');
    });
    // Evitar tabulaciones duplicadas, manteniendo el bucle sin cortes.
    marquee.querySelectorAll('.org-group[aria-hidden="true"] a').forEach(a=>a.setAttribute('tabindex','-1'));
  }
  function render(){
    observers.forEach(o=>o.disconnect());observers=[];
    const info=parsedRoute();const holder=document.getElementById('app');
    holder.innerHTML=pages[info.name].html;
    document.title=pages[info.name].title;
    document.querySelectorAll('.desktop-nav a,.mobile-nav a').forEach(a=>{
      const href=a.getAttribute('href')||'';
      const current=href.startsWith('#/'+info.name)||(info.name.startsWith('blog')&&href==='#/blog');
      if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    closeMenu();initFeatures();initOrgMarquee();
    const select=holder.querySelector('#tema'),chosen=info.query.get('tema');
    if(select&&chosen){const match=[...select.options].find(x=>x.value.toLowerCase()===chosen.toLowerCase());if(match)select.value=match.value;}
    const el=info.anchor?holder.querySelector('#'+CSS.escape(info.anchor)):null;
    requestAnimationFrame(()=>{if(el)el.scrollIntoView({block:'start',behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});updateProgress();});
    initReveal(holder);
  }
  window.addEventListener('hashchange',render);
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#/"]');if(!link)return;
    if(link.hash===location.hash){event.preventDefault();render();}
  });
  function initReveal(holder){
    const targets=[...holder.querySelectorAll('.offer-card,.post-card,.service-row,.topic,.content-panel,.rule-story,.story-lines')];
    if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    targets.forEach(el=>el.classList.add('fade-ready'));
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('fade-visible');observer.unobserve(e.target);}});
    },{rootMargin:'0px 0px -4% 0px',threshold:.05});
    targets.forEach(el=>observer.observe(el));observers.push(observer);
  }
  function initFeatures(){
  const nodeData={
    hub:{no:'ROCÍO / CONEXIONES',name:'Una mirada sin compartimentos',text:'Mi trabajo conecta inteligencia artificial, derecho, estrategia, docencia y divulgación para llevar las ideas desde la pregunta hasta la acción.',tags:['Tecnología','Derecho','Negocio'],points:['Divulgación y conferencias','Consultoría y acompañamiento','Investigación y formación'],url:'#/sobre-mi'},
    ia:{no:'01 / 08',name:'Inteligencia artificial',text:'Entender la IA es el principio. El reto es decidir dónde aporta valor, cómo se gobierna y cómo se incorpora al trabajo sin improvisar.',tags:['Adopción','Gobernanza','Formación'],points:['Estrategia de adopción de IA','Gobernanza, riesgos y decisiones','Conferencias y formación ejecutiva'],url:'#/servicios~inteligencia-artificial'},
    legal:{no:'02 / 08',name:'Derecho y software',text:'El derecho debe acompañar el producto, no aparecer cuando ya está vendido. Contratos, proveedores, tecnología y operaciones con visión de negocio.',tags:['SaaS','Contratación tech','LegalOps'],points:['Contratos de software, cloud e IA','Procesos jurídicos y operaciones legales','Asesoramiento para startups tecnológicas'],url:'#/servicios~legaltech'},
    privacidad:{no:'03 / 08',name:'Privacidad y confianza',text:'La privacidad no se resuelve con una política al final del desarrollo. Se diseña desde el producto, el dato y las decisiones de negocio.',tags:['Privacy by design','Datos','Seguridad'],points:['Privacidad en aplicaciones y plataformas','Estrategia de cumplimiento y gestión del riesgo','Acompañamiento contractual y organizativo'],url:'#/servicios~privacidad'},
    producto:{no:'04 / 08',name:'Producto y desarrollo tecnológico',text:'Una buena idea necesita definición, validación y ejecución. Desarrollo soluciones digitales con el apoyo de un equipo técnico especializado, conectando producto, tecnología, derecho y negocio.',tags:['MVP','Producto digital','Startups'],points:['Estrategia y definición de producto digital','Desarrollo de software, plataformas y MVP','Equipo técnico especializado para ejecutar soluciones'],url:'#/servicios~desarrollo-tecnologico'},
    automatizacion:{no:'05 / 08',name:'Automatización',text:'Automatizar no es añadir herramientas. Es comprender el proceso, eliminar fricción y diseñar un sistema que tenga sentido antes de acelerarlo.',tags:['LegalOps','Procesos','IA aplicada'],points:['Diseño de workflows y playbooks','Automatizaciones jurídicas y operativas','Análisis de oportunidades con IA'],url:'#/servicios~automatizacion'},
    formacion:{no:'06 / 08',name:'Formación y divulgación',text:'Hacer comprensible lo complejo para que personas y organizaciones puedan tomar decisiones, aprender y actuar. Desde una keynote hasta un programa académico completo.',tags:['Conferencias','Empresas','Academia'],points:['Conferencias y divulgación tecnológica','Formación para empresas y emprendedores','Dirección académica y diseño formativo'],url:'#/conferencias'},
    emprendimiento:{no:'07 / 08',name:'Emprendimiento',text:'La innovación necesita criterio, pero también ejecución. Acompaño a quienes convierten ideas en proyectos y afrontan decisiones de crecimiento.',tags:['Mentorías','Founders','Estrategia'],points:['Mentorías individuales y programas','Estrategia empresarial y de producto','Conexión con el ecosistema Mentorías'],url:'#/servicios~mentorias'},
    editorial:{no:'08 / 08',name:'Investigación y contenidos',text:'Las ideas solo generan impacto cuando se comparten. Escribo, investigo y diseño contenidos para explicar cómo la tecnología modifica nuestras reglas.',tags:['TheCodeIsLaw','Libros','Investigación'],points:['Newsletter, artículos y blog','Contenidos jurídicos formativos y libros','Investigación y trabajos académicos'],url:'#/thecodeislaw'}
  };
  const atlas=document.querySelector('[data-atlas]');
  if(atlas){
    const canvas=atlas.querySelector('.map-canvas'), svg=atlas.querySelector('.map-wires'), nodes=[...atlas.querySelectorAll('[data-node]')];
    const links=[['hub','ia'],['hub','legal'],['hub','privacidad'],['hub','producto'],['hub','automatizacion'],['hub','formacion'],['hub','emprendimiento'],['hub','editorial'],['ia','privacidad'],['ia','automatizacion'],['legal','privacidad'],['legal','producto'],['producto','automatizacion'],['producto','emprendimiento'],['formacion','editorial'],['formacion','emprendimiento'],['editorial','legal']];
    const ns='http://www.w3.org/2000/svg';let wires=[];let active='ia';
    function draw(){
      if(!svg)return;
      const width=canvas.clientWidth,height=canvas.clientHeight;
      if(!width||!height)return;
      svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
      svg.replaceChildren();wires=[];
      const positions={};
      nodes.forEach(n=>{
        const r=n.getBoundingClientRect(),p=canvas.getBoundingClientRect();
        positions[n.dataset.node]={x:r.left+r.width/2-p.left,y:r.top+r.height/2-p.top};
      });
      links.forEach(([a,b])=>{
        if(!positions[a]||!positions[b])return;
        const l=document.createElementNS(ns,'line');
        l.setAttribute('x1',positions[a].x);l.setAttribute('y1',positions[a].y);
        l.setAttribute('x2',positions[b].x);l.setAttribute('y2',positions[b].y);
        svg.appendChild(l);wires.push({a,b,element:l});
      });
      light(active);
    }
    function light(id){wires.forEach(({a,b,element})=>{element.classList.toggle('active',a===id||b===id);element.classList.remove('related');});}
    function setActive(id){
      const data=nodeData[id];if(!data)return;active=id;
      nodes.forEach(n=>{const selected=n.dataset.node===id;n.classList.toggle('active',selected);n.setAttribute('aria-pressed',String(selected));});
      const query=key=>atlas.querySelector(`[data-detail-${key}]`);
      query('no').textContent=data.no;query('title').textContent=data.name;query('copy').textContent=data.text;
      query('tags').replaceChildren(...data.tags.map(t=>{const e=document.createElement('span');e.className='tag';e.textContent=t;return e;}));
      query('points').replaceChildren(...data.points.map(t=>{const e=document.createElement('li');e.textContent=t;return e;}));
      query('link').href=data.url;query('link').textContent='Explorar esta área ↗';
      light(id);
    }
    nodes.forEach(n=>n.addEventListener('click',()=>setActive(n.dataset.node)));
    const keys=Object.keys(nodeData).filter(id=>id!=='hub');
    atlas.querySelector('[data-next-node]')?.addEventListener('click',()=>setActive(keys[(keys.indexOf(active)+1)%keys.length]));
    setActive('ia');draw();
    if('ResizeObserver' in window){new ResizeObserver(()=>draw()).observe(canvas)}else{window.addEventListener('resize',draw,{passive:true});}
  }

  const posts=[...document.querySelectorAll('[data-post]')];
  const filters=[...document.querySelectorAll('[data-filter]')];
  const search=document.querySelector('[data-blog-search]');
  if(posts.length&&(filters.length||search)){
    let category='all';
    function refresh(){const q=(search?.value||'').toLocaleLowerCase('es').trim();let count=0;
      posts.forEach(card=>{
        const goodCat=category==='all'||card.dataset.category===category;
        const goodQ=!q||card.textContent.toLocaleLowerCase('es').includes(q);
        const show=goodCat&&goodQ;card.hidden=!show;if(show)count++;
      });
      const empty=document.querySelector('[data-empty]');if(empty)empty.hidden=count!==0;
      const counter=document.querySelector('[data-count]');if(counter)counter.textContent=(count===1?'1 artículo':count+' artículos');
    }
    filters.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));refresh();}));
    search?.addEventListener('input',refresh);refresh();
  }

  const contact=document.querySelector('[data-contact-form]');
  contact?.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!contact.reportValidity())return;
    const f=new FormData(contact);const name=String(f.get('nombre')||'').trim(),email=String(f.get('email')||'').trim(),tema=String(f.get('tema')||''),mensaje=String(f.get('mensaje')||'').trim();
    const subject='Propuesta de colaboración: '+tema;
    const body=`Hola, soy ${name}.\n\n${mensaje}\n\nMi correo de contacto es ${email}.`;
    const draft=`Asunto: ${subject}\n\n${body}`;
    let copied=false;
    try{await navigator.clipboard.writeText(draft);copied=true}catch{
      try{const t=document.createElement('textarea');t.value=draft;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();copied=document.execCommand('copy');t.remove()}catch{}
    }
    const status=contact.querySelector('[data-contact-status]');
    if(status)status.textContent=copied?'Tu propuesta se ha copiado. Puedes pegarla en tu correo y enviarla desde tu cliente habitual.':'Tu propuesta está preparada. Se abrirá tu aplicación de correo.';
    window.location.href='mailto:?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });

  }
  render();
})();
