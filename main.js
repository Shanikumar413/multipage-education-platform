// change navbar styles on scroll

window.addEventListener('scroll', () => {
    document.querySelector('nav').classList.toggle('window-scroll',window.scrollY > 0 )

})

// Show hide Faq Answer
const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
    faq.addEventListener('click', () => {
        faq.classList.toggle('open');

        // change icon
        const icon = faq.querySelector('.faq_icon i');
        if(icon.className === 'fa-solid fa-plus'){
            icon.className = 'fa-solid fa-minus';
        }else {
            icon.className = 'fa-solid fa-plus';
        }
        
    });
} )

// ============== Show/Hide Navbar         =============

const menu = document.querySelector('.nav_Menu');
const openBtn = document.querySelector('#open-menu-btn');
const closeBtn = document.querySelector('#close-menu-btn');

    openBtn.addEventListener('click', ()=>{
        menu.style.display = 'flex';
        closeBtn.style.display = 'inline-block';
        openBtn.style.display = 'none';
    })

    // close Nav Menu

    const closeNav = ()=>{
        menu.style.display = 'none';
        closeBtn.style.display = 'none';
        openBtn.style.display = 'inline-block';
    }

    closeBtn.addEventListener('click' , closeNav);