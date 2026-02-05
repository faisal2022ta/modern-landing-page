// Hamburger menu
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');
menuIcon.addEventListener('click', () => navLinks.classList.toggle('active'));

// Smooth scroll
document.querySelectorAll('.nav-links a').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    navLinks.classList.remove('active');
  });
});

// Fade-in sections
const faders = document.querySelectorAll('.fade-in');
const appearOptions = {threshold:0.2, rootMargin:"0px 0px -50px 0px"};
const appearOnScroll = new IntersectionObserver((entries, observer)=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);
faders.forEach(fader=>appearOnScroll.observe(fader));

// Scroll indicator & parallax
window.addEventListener('scroll', ()=>{
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById('scrollIndicator').style.width = (scrollTop/scrollHeight*100)+"%";

  document.querySelectorAll('.floating-shapes .shape, .floating-shapes .particle, .card-particles .particle, .footer-particles .particle, .about-particles .particle, .contact-particles .particle')
  .forEach((el, idx)=>{
    const speed = (idx%5+1)*0.2;
    el.style.transform = `translateX(${scrollTop*0.02*speed}px) translateY(${scrollTop*0.01*speed}px)`;
  });
});

// Typing effect
const typingText = document.querySelector(".typing-text");
const phrases = ["Bring Your Ideas to Life","Create Amazing Digital Experiences","Join Our Creative Journey"];
let i=0,currentPhrase="",isDeleting=false;
function type(){
  const fullText=phrases[i];
  currentPhrase=isDeleting ? fullText.substring(0,currentPhrase.length-1) : fullText.substring(0,currentPhrase.length+1);
  typingText.textContent=currentPhrase;
  let delay=isDeleting?50:150;
  if(!isDeleting && currentPhrase===fullText){delay=1000; isDeleting=true;}
  else if(isDeleting && currentPhrase===""){isDeleting=false;i++;if(i>=phrases.length)i=0;delay=500;}
  setTimeout(type,delay);
}
type();

// Particle generator
function createParticles(containerClass,count=15){
  const container=document.querySelector(containerClass);
  for(let i=0;i<count;i++){
    const p=document.createElement('div');
    p.classList.add('particle');
    p.style.width=p.style.height=(3+Math.random()*5)+"px";
    p.style.left=Math.random()*100+"vw";
    p.style.top=Math.random()*100+"vh";
    const moveDuration=(6+Math.random()*6)+"s";
    const colorDuration=(4+Math.random()*4)+"s";
    p.style.animationDuration=moveDuration+", "+colorDuration;
    p.style.animationDelay=Math.random()*10+"s, "+Math.random()*10+"s";
    container.appendChild(p);
  }
}
createParticles('.card-particles');
createParticles('.footer-particles');
createParticles('.about-particles');
createParticles('.contact-particles');
