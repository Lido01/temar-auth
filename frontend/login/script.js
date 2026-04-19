document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const clearBtn = document.getElementById('clearBtn');

    // Handle Login Submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username && password) {
            alert(`Attempting to login as: ${username}`);
            // Here you would typically call your API
        }
    });

    // Handle Clear Button
    clearBtn.addEventListener('click', () => {
        loginForm.reset();
    });
});