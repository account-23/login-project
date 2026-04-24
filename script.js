document.addEventListener('DOMContentLoaded', () => {
    const nextButton = document.getElementById('nextButton');
    const emailSection = document.getElementById('emailSection');
    const passwordSection = document.getElementById('passwordSection');
    const emailInput = document.getElementById('email');
    const displayEmail = document.getElementById('displayEmail');
    const leftTitle = document.getElementById('leftTitle');
    const leftDesc = document.getElementById('leftDesc');
    const leftUserChip = document.getElementById('leftUserChip');
    const showPasswordCheckbox = document.getElementById('showPassword');
    const passwordInput = document.getElementById('password');



    nextButton.addEventListener('click', () => {
        if (emailInput.value.trim() !== '') {
            emailSection.classList.add('hidden');
            passwordSection.classList.remove('hidden');

            leftTitle.textContent = "Welcome";
            leftDesc.classList.add('hidden');
            leftUserChip.classList.remove('hidden');
            
            document.getElementById('verifyText').classList.add('hidden');

            displayEmail.innerHTML = `
                <svg viewBox="0 0 24 24" width="20" height="20" style="margin-right: 8px;" fill="#9aa0a6">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                </svg>
                ${emailInput.value}
                <svg viewBox="0 0 24 24" width="16" height="16" style="margin-left: 8px; cursor: pointer;" fill="#9aa0a6">
                    <path d="M7 10l5 5 5-5z"/>
                </svg>
            `;
            passwordInput.focus();
        } else {
            emailInput.focus();
        }
    });

    emailInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); // Prevent form submission
            nextButton.click(); // Trigger the Next transition
        }
    });

    passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            document.getElementById('loginForm').submit();
        }
    });

    showPasswordCheckbox.addEventListener('change', function() {
        passwordInput.type = this.checked ? 'text' : 'password';
    });
});
