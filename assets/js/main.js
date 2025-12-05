// main.js — theme toggle, scroll reveal, simple page transitions, parallax
(function(){
  const root = document.documentElement;
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');

  function setTheme(dark){
    if(dark){
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme','dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme','light');
    }
  }

  // init theme
  const saved = localStorage.getItem('theme');
  if(saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)){
    setTheme(true);
  } else setTheme(false);

  themeToggle && themeToggle.addEventListener('click', ()=>{
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(!isDark);
  });

  // Intersection Observer for reveal animations
  const reveals = document.querySelectorAll('.reveal, .reveal-right, .stagger');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  },{threshold:0.12});
  reveals.forEach(r=>io.observe(r));

  // Parallax hero mockup
  const hero = document.getElementById('heroMockup');
  if(hero){
    window.addEventListener('mousemove', (e)=>{
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      hero.style.transform = `translate3d(${x*10}px, ${y*8}px, 0) rotateX(${y*2}deg) rotateY(${x*2}deg)`;
    });
    hero.addEventListener('mouseleave', ()=> hero.style.transform='');
  }

  // Smooth page transitions for internal links
  document.querySelectorAll('a[href$=".html"], a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(!href) return;
      if(href.startsWith('#')) return; // handled by default
      if(a.target === '_blank') return;
      e.preventDefault();
      document.body.classList.add('page-exit');
      setTimeout(()=> window.location.href = href, 260);
    });
  });

  // small entrance animation
  window.addEventListener('load', ()=>{
    document.body.classList.add('page-enter');
    setTimeout(()=> document.body.classList.add('page-enter-active'), 20);
    setTimeout(()=>{
      document.body.classList.remove('page-enter','page-enter-active');
    },700);
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if(mobileBtn && mobileMenu){
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);
    
    mobileBtn.setAttribute('aria-controls','mobileMenu');
    mobileBtn.setAttribute('aria-expanded','false');
    
    function openMenu(){
      mobileMenu.classList.remove('hidden');
      setTimeout(()=>{
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
      }, 10);
      mobileBtn.setAttribute('aria-expanded','true');
      document.body.style.overflow = 'hidden';
    }
    
    function closeMenu(){
      mobileMenu.classList.remove('active');
      overlay.classList.remove('active');
      setTimeout(()=>{
        mobileMenu.classList.add('hidden');
      }, 300);
      mobileBtn.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    }
    
    mobileBtn.addEventListener('click', (e)=>{
      e.stopPropagation();
      const isHidden = mobileMenu.classList.contains('hidden');
      if(isHidden) openMenu();
      else closeMenu();
    });
    
    mobileMenu.querySelectorAll('a').forEach(a=> a.addEventListener('click', closeMenu));
    overlay.addEventListener('click', closeMenu);
  }

})();
