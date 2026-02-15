export function setDarkTheme(state : boolean){
    if(state) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('data-theme', state ? 'dark' : 'light');
}

export function isDarkTheme(){
    let returnValue = false;
    const theme = localStorage.getItem('data-theme');
    if(theme == 'dark'){
        setDarkTheme(true);
        returnValue = true;
    }else{
        setDarkTheme(false);
        localStorage.setItem('data-theme', 'light');
    }
    return returnValue;
}

