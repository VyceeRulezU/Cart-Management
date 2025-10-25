document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('.menu-button');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeButton = document.querySelector('.close-button');
    const contentWrapper = document.querySelector('.content-wrapper');
    let isMenuOpen = false;

    const toggleMenu = () => {
        isMenuOpen = !isMenuOpen;
        mobileNav.classList.toggle('show', isMenuOpen);
        if (isMenuOpen) {
            const overlay = document.createElement('div');
            overlay.classList.add('overlay');
            contentWrapper.appendChild(overlay);
            overlay.addEventListener('click', toggleMenu);
        } else {
            const overlay = contentWrapper.querySelector('.overlay');
            if (overlay) {
                contentWrapper.removeChild(overlay);
            }
        }
    };

    if (menuButton) {
        menuButton.addEventListener('click', toggleMenu);
    }

    if (closeButton) {
        closeButton.addEventListener('click', toggleMenu);
    }

    const mainCheckbox = document.querySelector('.table-title .title-check');
    const rowCheckboxes = document.querySelectorAll('.table-wrapper .title-check');

    const toggleRowSelection = (checkbox) => {
        const row = checkbox.closest('.row, .grey-row');
        if (checkbox.textContent.trim() === 'check_box_outline_blank') {
            checkbox.textContent = 'check_box';
            checkbox.classList.add('checked');
            row.classList.add('row-selected');
        } else {
            checkbox.textContent = 'check_box_outline_blank';
            checkbox.classList.remove('checked');
            row.classList.remove('row-selected');
        }
    };

    if (mainCheckbox) {
        mainCheckbox.addEventListener('click', () => {
            const isChecked = mainCheckbox.textContent.trim() === 'check_box_outline_blank';
            mainCheckbox.textContent = isChecked ? 'check_box' : 'check_box_outline_blank';
            mainCheckbox.classList.toggle('checked', isChecked);

            rowCheckboxes.forEach(checkbox => {
                const row = checkbox.closest('.row, .grey-row');
                checkbox.textContent = isChecked ? 'check_box' : 'check_box_outline_blank';
                checkbox.classList.toggle('checked', isChecked);
                row.classList.toggle('row-selected', isChecked);
            });
        });
    }

    rowCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('click', () => {
            toggleRowSelection(checkbox);
            const allChecked = [...rowCheckboxes].every(cb => cb.textContent.trim() === 'check_box');
            mainCheckbox.textContent = allChecked ? 'check_box' : 'check_box_outline_blank';
            mainCheckbox.classList.toggle('checked', allChecked);
        });
    });
});
