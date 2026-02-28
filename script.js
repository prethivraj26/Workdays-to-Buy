const themeToggle = document.getElementById('theme-toggle');

function updateThemeToggleText() {
    if (!themeToggle) return;
    themeToggle.textContent = document.body.classList.contains('dark') ? '☀️ Light' : '🌙 Dark';
}

function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeToggleText();
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
} else {
    applyTheme('light');
}

if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
    });
}

document.getElementById('calculator-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const currency = document.getElementById('currency').value;
    const price = parseFloat(document.getElementById('price').value);
    const saveAmountRaw = document.getElementById('save').value;
    const saveAmount = saveAmountRaw ? parseFloat(saveAmountRaw) : null;
    const salary = parseFloat(document.getElementById('salary').value);
    const hoursPerDay = parseFloat(document.getElementById('hours').value);

    if (salary <= 0 || price <= 0 || hoursPerDay <= 0 || (saveAmountRaw && saveAmount <= 0)) {
        document.getElementById('results').innerHTML = '<div class="error">Please enter valid positive numbers.</div>';
        document.getElementById('chart').innerHTML = '';
        return;
    }

    const targetAmount = saveAmount !== null ? saveAmount : price;
    const dailySalary = salary / 30;
    const hourlySalary = dailySalary / hoursPerDay;
    const daysNeeded = targetAmount / dailySalary;
    const hoursNeeded = targetAmount / hourlySalary;

    let symbol = '$';
    if (currency === 'INR') symbol = '₹';

    document.getElementById('results').innerHTML = `
        <div class="result-card">
            <h2 class="result-title">Results</h2>
            <div class="result-grid">
                <div class="result-row"><span>Amount to save</span><b>${symbol}${targetAmount.toFixed(2)}</b></div>
                <div class="result-row"><span>Days needed</span><b>${daysNeeded.toFixed(2)}</b></div>
                <div class="result-row"><span>Full days to buy</span><span class="highlight">${Math.ceil(daysNeeded)}</span></div>
                <div class="result-row"><span>Hours needed</span><b>${hoursNeeded.toFixed(2)}</b></div>
                <div class="result-row"><span>Daily salary</span><b>${symbol}${dailySalary.toFixed(2)}</b></div>
                <div class="result-row"><span>Hourly salary</span><b>${symbol}${hourlySalary.toFixed(2)}</b></div>
            </div>
        </div>
    `;

    // Simple chart: Pie showing work vs. rest of month
    const percent = Math.min(daysNeeded / 30 * 100, 100);
    document.getElementById('chart').innerHTML = `
        <div class="chart-wrap">
            <svg width="200" height="200" viewBox="0 0 32 32" aria-label="Workdays chart">
                <circle r="16" cx="16" cy="16" fill="#e2e8f0" />
                <path d="M16 16 L16 0 A16 16 0 ${percent>50?1:0} 1 ${16+16*Math.sin(2*Math.PI*percent/100)} ${16-16*Math.cos(2*Math.PI*percent/100)} Z" fill="#4f46e5" />
            </svg>
            <div class="chart-label">${percent.toFixed(1)}% of month needed</div>
        </div>
    `;
});
