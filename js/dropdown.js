
document.querySelectorAll('.dropdown').forEach(function (dropdown) {
    var button = dropdown.querySelector('.dropdown-toggle');
    var menu = document.getElementById(button.getAttribute('aria-controls'));

    function setOpen(open) {
        button.setAttribute('aria-expanded', String(open));
        menu.hidden = !open;
    }

    setOpen(false);

    button.addEventListener('click', function () {
        setOpen(button.getAttribute('aria-expanded') !== 'true');
    });

    dropdown.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            button.focus();
        }
    });

    
    dropdown.addEventListener('focusout', function (event) {
        if (!dropdown.contains(event.relatedTarget)) {
            setOpen(false);
        }
    });

    
    document.addEventListener('click', function (event) {
        if (!dropdown.contains(event.target)) {
            setOpen(false);
        }
    });
});
