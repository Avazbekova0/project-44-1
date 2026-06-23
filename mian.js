


let burgerBtn = document.getElementById('burger-btn');
let headerMenu = document.getElementById('header_menu');

const burgerFunc = () => {
    if(headerMenu.className.includes('show')){
        headerMenu.className = 'header_menu';
    }else{
        headerMenu.className = 'header_menu header_menu-show'
    }
}


burgerBtn.onclick = () => {
    burgerFunc()
}