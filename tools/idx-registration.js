(() => {
  // Keep the IDX form, validation, consent text and login switch intact.
  function refresh() {
    for (const box of document.querySelectorAll('.IDX-registrationModal')) {
      const signup=box.querySelector('#IDX-registration #IDX-registrationSignup');
      let message=box.querySelector('#IDX-registrationMessage, .sr-account-intro');
      const title=box.querySelector('.ui-dialog-title');
      const visible=!!signup && !signup.hidden && getComputedStyle(signup).display!=='none';
      box.classList.toggle('sr-signup',visible);
      if (!visible || !title) {
        if(title?.textContent==='Keep exploring East Idaho')title.textContent='Log in';
        if(message?.dataset.srIntro)message.hidden=true;
        continue;
      }
      if (!message) {
        message=document.createElement('p');
        message.className='sr-account-intro';
        message.dataset.srIntro='true';
        message.textContent='Create a free account to save your favorites and pick up your search anytime.';
        signup.prepend(message);
      }
      if(message.dataset.srIntro)message.hidden=false;
      if (/^sign up!?$/i.test(title.textContent.trim())) title.textContent='Keep exploring East Idaho';
      if (message.textContent.includes('You must register to view this page!') &&
          !message.querySelector(':not(b,br)')) {
        message.textContent='Create a free account to see the full listing, save your favorites and pick up your search anytime.';
        message.dataset.srIntro='true';
      }
      const intro=signup.querySelector(':scope > p:not(.sr-account-intro)');
      if (intro?.textContent.trim()==='To create an account, fill out the following form:') intro.hidden=true;
      const submit=signup.querySelector('#IDX-signupForm button[type=submit]');
      if (submit && /^sign up!?$/i.test(submit.textContent.trim())) submit.textContent='Create account and continue';
      const login=signup.querySelector('#IDX-toggleLogIn');
      if (login && !login.parentElement.querySelector('.sr-returning')) {
        const label=document.createElement('span');
        label.className='sr-returning';
        label.textContent='Already have an account? ';
        login.before(label);
      }
    }
  }
  // Observe visibility changes only inside registration dialogs. Dragging
  // the map updates inline transforms on unrelated elements every frame.
  const watched=new WeakSet();
  const dialogObserver=new MutationObserver(refresh);
  function watchDialogs(){
    for(const box of document.querySelectorAll('.IDX-registrationModal')){
      if(watched.has(box))continue;
      watched.add(box);
      dialogObserver.observe(box,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
    }
    refresh();
  }
  watchDialogs();
  new MutationObserver(records=>{
    if(records.some(r=>!r.target.closest?.('.leaflet-pane') &&
      [...r.addedNodes].some(n=>n.matches?.('.IDX-registrationModal') || n.querySelector?.('.IDX-registrationModal'))))watchDialogs();
  }).observe(document.body,{childList:true,subtree:true});
})();
