document.addEventListener('DOMContentLoaded', () => {
    const regForm = document.getElementById('registrationForm');
    const clearBtn = document.getElementById('clearBtn');

    regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple validation check
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const department = document.getElementById('department').value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const hobbies = document.querySelectorAll('input[name="hobbies"]:checked');

        alert("Registration Data Captured Successfully!");
        console.log("Form submitted.");
    });

    clearBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to clear the form?")) {
            regForm.reset();
        }
    });
});
