const slides=document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");  
  index = (index + 1) % slides.length;        
  slides[index].classList.add("active");      
}, 5000); 






  (function(){
    const menu = document.getElementById('menu');
    const hero = document.getElementById('inicio');
    if (!menu || !hero) return;

    menu.classList.add('menu--overlay');
    menu.classList.remove('menu--solid');

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting){
        menu.classList.add('menu--overlay');
        menu.classList.remove('menu--solid');
      } else {
        menu.classList.add('menu--solid');
        menu.classList.remove('menu--overlay');
      }
    }, {
      root: null,
      threshold: 0,
      rootMargin: '-80px 0px 0px 0px' 
    });

    observer.observe(hero);

    if (!('IntersectionObserver' in window)){
      const toggle = () => {
        const trigger = (hero.offsetHeight || 600) * 0.6;
        if (window.scrollY > trigger){
          menu.classList.add('menu--solid');
          menu.classList.remove('menu--overlay');
        } else {
          menu.classList.add('menu--overlay');
          menu.classList.remove('menu--solid');
        }
      };
      window.addEventListener('scroll', toggle, {passive: true});
      toggle();
    }
  })();

