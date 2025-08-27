 const bar = document.getElementById('bar');
 const close = document.getElementById('close');
 const nav = document.getElementById('navabar');
 
 

if(bar){
    bar.addEventListener('click',() => {
        nav.classList.add('active');
     })
 }

 if(close){
    close.addEventListener('click',() => {
        nav.classList.remove('active');
     })
 }
 document.addEventListener("scroll", function () {
    document.querySelectorAll(".fade-in").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
});

