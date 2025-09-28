document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.subscribe-form');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');

    function showToast() {
        const toast = document.getElementById('toast');
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        console.log('Отправленные данные:', data);

        form.reset();
        showToast();
    });
});
