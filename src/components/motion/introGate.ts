/** Script que roda no <head> antes da pintura: liga ou pula a abertura da home. */
export const INTRO_KEY = 'vf4-intro'
export const INTRO_GATE = `(function(){try{var d=document.documentElement;var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(r||location.pathname!=='/'||sessionStorage.getItem('${INTRO_KEY}')){d.classList.add('intro-skip')}else{d.classList.add('intro-on')}}catch(e){document.documentElement.classList.add('intro-skip')}})();`
