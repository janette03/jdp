



// swtich button
const toggle = document.getElementById('squishToggle');
const thumb = toggle.parentElement.querySelector('.thumb');
const STORAGE_KEY = 'jdp-dark-mode';

//restore mode 
function modeType(isDark){
    document.body.classList.toggle('dark-mode', isDark);
    toggle.checked = isDark;
}
// change the theme 
const theme = localStorage.getItem(STORAGE_KEY);
if(theme !== null){
    modeType(theme == 'true'); 
}
toggle.addEventListener('change', () => {
    thumb.classList.remove('squishing'); //restart 
    void thumb.offsetWidth; 
    thumb.classList.add('squishing'); 

    const isDark = toggle.checked;
    modeType(isDark);
    localStorage.setItem(STORAGE_KEY, String(isDark));
})