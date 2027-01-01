(()=>{
const key=document.documentElement.dataset.themeKey;
const button=document.querySelector("[data-theme-toggle]");
function apply(theme){document.documentElement.dataset.theme=theme;button.setAttribute("aria-pressed",String(theme==="dark"));button.textContent=theme==="dark"?"☀ Light":"◐ Dark";}
let saved;try{saved=localStorage.getItem(key);}catch{}
apply(saved==="dark"||saved==="light"?saved:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
button.addEventListener("click",()=>{const theme=document.documentElement.dataset.theme==="dark"?"light":"dark";apply(theme);try{localStorage.setItem(key,theme);}catch{}});
const year=document.querySelector("[data-year]");if(year)year.textContent=String(new Date().getFullYear());
})();
