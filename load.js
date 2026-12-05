
const MOBILE_QUERY = window.matchMedia('(max-width: 1000px)');
 
document.addEventListener("DOMContentLoaded", function() {
    loadSidebarContent('header', 'navbar.html', function() {
 
        const toggle = document.querySelector('.menu-toggle');
        const menu = document.querySelector('.main-menu');
 
        if (!toggle || !menu) return;
 
        toggle.addEventListener('click', () => {
            const open = menu.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open);
        });
 
        const items = document.querySelectorAll('.main-menu > li');
 
        items.forEach(li => {
            if (!li.querySelector('.dropdown, .mega-dropdown')) return;
            li.querySelector(':scope > a').addEventListener('click', e => {
                if (MOBILE_QUERY.matches) {
                    e.preventDefault();
                    li.classList.toggle('open');
                }
            });
        });
 

        MOBILE_QUERY.addEventListener('change', e => {
            if (!e.matches) {
                menu.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                items.forEach(li => li.classList.remove('open'));
            }
        });
    });
});
 
function loadSidebarContent(elementId, filePath, callback) {
    fetch(filePath)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.text();
        })
        .then(data => {
            document.getElementById(elementId).innerHTML = data;
            if (callback) callback(); // runs once the navbar has loaded
        })
        .catch(err => console.error(err));
}
 