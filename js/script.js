// 1. JavaScript Prompt for Name
window.onload = function() {
    const userName = prompt("Siapa nama Anda?", "Harfi");
    if (userName) {
        document.getElementById('welcome-text').innerText = `Hi ${userName}, Welcome To Website`;
    }
};

// 2. Smooth Scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// 3. Form Validation & Display
const form = document.getElementById('inquiryForm');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('inputName').value.trim();
    const dob = document.getElementById('inputDob').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById('inputMessage').value.trim();
    const error = document.getElementById('errorMessage');

    if (!name || !dob || !message) {
        error.classList.remove('hidden');
        return;
    }

    error.classList.add('hidden');
    
    // Show result
    document.getElementById('resultPlaceholder').classList.add('hidden');
    document.getElementById('resultContent').classList.remove('hidden');

    document.getElementById('currentTime').innerText = new Date().toString();
    document.getElementById('resName').innerText = name;
    document.getElementById('resDob').innerText = formatDate(dob);
    document.getElementById('resGender').innerText = gender;
    document.getElementById('resMessage').innerText = message;
});

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}
