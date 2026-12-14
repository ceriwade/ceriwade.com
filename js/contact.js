/* Contact form: sends through Web3Forms so Ceri's email address never appears on the site.
   Paste the access key from web3forms.com between the quotes below. */
{
  const WEB3FORMS_KEY='d14eea01-d971-45da-b58b-73e352aaa815';
  const form=document.getElementById('enq'),fm=document.getElementById('formMsg');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!form.checkValidity()){fm.textContent='Please add your name, a valid email and a short message.';form.reportValidity();return;}
    if(form.website.value)return;
    if(WEB3FORMS_KEY.startsWith('PASTE')){fm.textContent='Preview only: once the form key is added this sends your enquiry to Ceri.';return;}
    const data=new FormData(form);
    data.delete('website');
    data.append('access_key',WEB3FORMS_KEY);
    data.append('subject','New enquiry from ceriwade.com');
    data.append('from_name','ceriwade.com');
    fm.textContent='Sending...';
    try{
      const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{Accept:'application/json'},body:data});
      const j=await r.json();
      if(!j.success)throw new Error();
      form.reset();fm.textContent='Thank you. Your message is on its way and I\'ll be in touch soon.';
    }catch(err){fm.textContent='Sorry, that did not send. Please try again or message me on LinkedIn.';}
  });
}
