const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.querySelector('#year').textContent=new Date().getFullYear();

// Reveal sections as they enter the viewport.
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{threshold:0.12});
  revealItems.forEach(item=>observer.observe(item));
}else{revealItems.forEach(item=>item.classList.add('visible'));}

// Subtle 3D mouse tilt for the hero glass panel.
const heroCard=document.querySelector('.hero-copy');
if(heroCard && window.matchMedia('(pointer:fine)').matches){
  heroCard.addEventListener('mousemove',event=>{
    const rect=heroCard.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width;
    const y=(event.clientY-rect.top)/rect.height;
    heroCard.style.transform=`perspective(900px) rotateY(${(x-.5)*7}deg) rotateX(${(.5-y)*5}deg) translateY(-2px)`;
  });
  heroCard.addEventListener('mouseleave',()=>{heroCard.style.transform='';});
}


// Direct message form: quick topics fill the subject and submit opens the visitor's email app.
const messageForm = document.querySelector('#direct-message-form');
if (messageForm) {
  const subjectField = messageForm.querySelector('[name="subject"]');
  const topicButtons = messageForm.querySelectorAll('.topic-chip');

  topicButtons.forEach(button => {
    button.addEventListener('click', () => {
      subjectField.value = button.dataset.topic;
      topicButtons.forEach(item => item.classList.toggle('active', item === button));
      subjectField.focus();
    });
  });

  messageForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!messageForm.reportValidity()) return;

    const formData = new FormData(messageForm);
    const senderName = String(formData.get('senderName') || '').trim();
    const senderEmail = String(formData.get('senderEmail') || '').trim();
    const subject = String(formData.get('subject') || '').trim() || 'Portfolio Website Inquiry';
    const message = String(formData.get('message') || '').trim();

    const body = `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`;
    const mailto = `mailto:kasunamarasingha5@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}
