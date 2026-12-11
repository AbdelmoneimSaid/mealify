(function () {
    var STORAGE_KEY = 'mealify-theme';

    try {
        if (localStorage.getItem(STORAGE_KEY) === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    } catch (e) {}

    document.addEventListener('DOMContentLoaded', function () {
        var box = document.getElementById('mode');
        if (!box) {
            return;
        }
        box.checked = document.documentElement.getAttribute('data-theme') === 'dark';
        box.addEventListener('change', function () {
            if (box.checked) {
                document.documentElement.setAttribute('data-theme', 'dark');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }
            try {
                localStorage.setItem(STORAGE_KEY, box.checked ? 'dark' : 'light');
            } catch (e) {}
        });
    });
})();
