
const text="Fast and Reliable Freelancer";
let index=0;
const speed=100;
function type(){if(index<text.length){document.querySelector(".typed-text").innerHTML+=text.charAt(index);index++;setTimeout(type,speed);}}
type();
const sections=document.querySelectorAll('section');
window.addEventListener('scroll',()=>{sections.forEach(section=>{const rect=section.getBoundingClientRect();if(rect.top<window.innerHeight-100){section.classList.add('visible');}});});
// Formspree submission
const form = document.getElementById('contact-form');
form.addEventListener('submit', function(event) {
  event.preventDefault(); // prevent default browser submission
  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  })
  .then(response => {
    if(response.ok) {
      form.reset();
      document.getElementById('confirmation').style.display = 'block';
    } else {
      alert('Oops! There was a problem submitting your form.');
    }
  })
  .catch(error => {
    alert('Oops! There was a problem submitting your form.');
  });
});
