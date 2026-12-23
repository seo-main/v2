const n=document.querySelector('nav');document.getElementById('m').onclick=e=>{n.classList.toggle('o');e.currentTarget.setAttribute('aria-expanded',n.classList.contains('o'))};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('v')));document.querySelectorAll('.r').forEach(x=>io.observe(x));
