document.addEventListener('DOMContentLoaded', () => {
    const hamburgerTop = document.getElementById('hamburgerTop');
    const dropdown = document.getElementById('dropdown');

    // Toggle dropdown menu on top bar hamburger click (for mobile view)
    hamburgerTop.addEventListener('click', () => {
        dropdown.classList.toggle('open');
        dropdown.style.display = dropdown.classList.contains('open') ? 'flex' : 'none';
    });

    // Close dropdown when clicking outside of it
    document.addEventListener('click', (event) => {
        if (!dropdown.contains(event.target) && !hamburgerTop.contains(event.target)) {
            dropdown.classList.remove('open');
            dropdown.style.display = 'none';
        }
    });
});



 function toggleMenu() {
            var container = document.querySelector('.container');
            var dropdown = document.getElementById('dropdown');
            
            container.classList.toggle('open');
            dropdown.classList.toggle('show');
        }