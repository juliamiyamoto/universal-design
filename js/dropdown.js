/*
  Accessible disclosure dropdown (WAI-ARIA Authoring Practices
  "Disclosure Navigation Menu" pattern).

  - The button announces its state with aria-expanded.
  - Enter or Space on the button opens and closes the list (built in to <button>).
  - Escape closes the list and returns focus to the button.
  - Clicking outside, or tabbing out of the dropdown, closes it.
  - Without JavaScript, the list simply stays visible, so every link is still reachable.
*/
document.querySelectorAll('.dropdown').forEach(function (dropdown) {
    var button = dropdown.querySelector('.dropdown-toggle');
    var menu = document.getElementById(button.getAttribute('aria-controls'));

    function setOpen(open) {
        button.setAttribute('aria-expanded', String(open));
        menu.hidden = !open;
    }

    // Start closed once JS is running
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

    // Close when keyboard focus leaves the dropdown
    dropdown.addEventListener('focusout', function (event) {
        if (!dropdown.contains(event.relatedTarget)) {
            setOpen(false);
        }
    });

    // Close when clicking anywhere else on the page
    document.addEventListener('click', function (event) {
        if (!dropdown.contains(event.target)) {
            setOpen(false);
        }
    });
});
