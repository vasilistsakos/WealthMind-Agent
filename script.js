const startBtn = document.getElementById('start-agent-btn');
const clientNameInput = document.getElementById('client-name');
const amountInput = document.getElementById('investment-amount');
const riskSelect = document.getElementById('risk-level');

const agentLog = document.getElementById('agent-log');
const resultsBox = document.getElementById('results-box');
const portfolioAllocation = document.getElementById('portfolio-allocation');
const aiTextRationale = document.getElementById('ai-text-rationale');

let myChart = null; // Μεταβλητή για να κρατάμε το γράφημα στη μνήμη

startBtn.addEventListener('click', async () => {
    const name = clientNameInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const risk = riskSelect.value;

    if (!name || isNaN(amount) || amount <= 0) {
        alert("Παρακαλώ συμπληρώστε έγκυρο όνομα και ποσό επένδυσης.");
        return;
    }

    resultsBox.classList.add('hidden');
    agentLog.innerHTML = "";
    
    logMessage(`🤖 [Agent] Εκκίνηση διαδικασίας για τον πελάτη: ${name}...`, 'status-thinking');

    setTimeout(() => {
        logMessage(`🔍 [Ανάλυση] Υπολογισμός κατανομής για κεφάλαιο €${amount.toLocaleString()} με ρίσκο: ${risk.toUpperCase()}...`, 'status-action');
    }, 1000);

    setTimeout(() => {
        logMessage(`📊 [Γράφημα] Δημιουργία δυναμικού Asset Allocation Chart...`, 'status-thinking');
    }, 2000);

    setTimeout(async () => {
        // 1. Δημιουργία Μαθηματικών και Γραφήματος
        generatePortfolioAndChart(amount, risk);
        
        // 2. Παραγωγή Κειμένου AI
        logMessage(`✍️ [AI] Μορφοποίηση τελικής επενδυτικής έκθεσης...`, 'status-action');
        const aiResponse = await getAIAnalysis(name, amount, risk);
        
        aiTextRationale.innerText = aiResponse;
        resultsBox.classList.remove('hidden');
        
        logMessage(`✅ [Ολοκλήρωση] Το Dashboard ενημερώθηκε με επιτυχία!`, 'status-success');
    }, 3200);
});

function logMessage(text, className) {
    const p = document.createElement('p');
    p.className = className;
    p.innerText = text;
    agentLog.appendChild(p);
    agentLog.scrollTop = agentLog.scrollHeight;
}

// Υπολογίζει τα ποσά και φτιάχνει το Chart.js Γράφημα
function generatePortfolioAndChart(amount, risk) {
    let labels = [];
    let dataValues = [];
    let backgroundColors = [];
    let allocationHTML = "";

    if (risk === 'low') {
        labels = ['Κρατικά Ομόλογα', 'Χρυσός', 'Μετρητά'];
        dataValues = [amount * 0.7, amount * 0.2, amount * 0.1];
        backgroundColors = ['#0284c7', '#fbbf24', '#6b7280']; // Μπλε, Χρυσό, Γκρι
        
        allocationHTML = `
            <p>💰 <strong>70% Κρατικά Ομόλογα:</strong> €${dataValues[0].toLocaleString()}</p>
            <p>🏆 <strong>20% Χρυσός & Commodities:</strong> €${dataValues[1].toLocaleString()}</p>
            <p>💵 <strong>10% Μετρητά:</strong> €${dataValues[2].toLocaleString()}</p>
        `;
    } else if (risk === 'medium') {
        labels = ['Διεθνείς Μετοχές', 'Εταιρικά Ομόλογα', 'Real Estate'];
        dataValues = [amount * 0.4, amount * 0.4, amount * 0.2];
        backgroundColors = ['#3b82f6', '#06b6d4', '#8b5cf6']; // Μπλε, Σιάν, Μοβ
        
        allocationHTML = `
            <p>📊 <strong>40% Διεθνείς Μετοχές (ETFs):</strong> €${dataValues[0].toLocaleString()}</p>
            <p>💰 <strong>40% Εταιρικά Ομόλογα:</strong> €${dataValues[1].toLocaleString()}</p>
            <p>🏢 <strong>20% Real Estate (REITs):</strong> €${dataValues[2].toLocaleString()}</p>
        `;
    } else if (risk === 'high') {
        labels = ['Tech & AI Μετοχές', 'Αναπτυσσόμενες Αγορές', 'Crypto', 'Ομόλογα'];
        dataValues = [amount * 0.6, amount * 0.15, amount * 0.15, amount * 0.1];
        backgroundColors = ['#10b981', '#f59e0b', '#ec4899', '#374151']; // Πράσινο, Πορτοκαλί, Ροζ, Σκούρο Γκρι
        
        allocationHTML = `
            <p>🚀 <strong>60% Μετοχές Τεχνολογίας & AI:</strong> €${dataValues[0].toLocaleString()}</p>
            <p>🌐 <strong>15% Αναπτυσσόμενες Αγορές:</strong> €${dataValues[1].toLocaleString()}</p>
            <p>🪙 <strong>15% Ψηφιακά Στοιχεία:</strong> €${dataValues[2].toLocaleString()}</p>
            <p>💰 <strong>10% Κρατικά Ομόλογα:</strong> €${dataValues[3].toLocaleString()}</p>
        `;
    }

    portfolioAllocation.innerHTML = allocationHTML;

    // --- ΚΩΔΙΚΑΣ CHART.JS ---
    const ctx = document.getElementById('portfolioChart').getContext('2d');
    
    // Αν υπάρχει ήδη γράφημα από προηγούμενο κλικ, το καταστρέφουμε για να σχεδιαστεί το νέο
    if (myChart !== null) {
        myChart.destroy();
    }

    // Δημιουργούμε ένα νέο Donut Chart
    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: dataValues,
                backgroundColor: backgroundColors,
                borderWidth: 0 // Χωρίς περιγράμματα για πιο modern look
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false // Κρύβουμε τα labels του Chart γιατί τα έχουμε ήδη γραμμένα αριστερά
                }
            },
            cutout: '70%' // Κάνει τον κύκλο "δαχτυλίδι" (Donut)
        }
    });
}

async function getAIAnalysis(name, amount, risk) {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const intros = [
        `Με βάση την προηγμένη ανάλυση του WealthMind Agent για τον πελάτη κ./κα. ${name}, προκύπτει ένα βελτιστοποιημένο πλάνο.`,
        `Η στρατηγική κατανομής για το κεφάλαιο των €${amount.toLocaleString()} σχεδιάστηκε με γνώμονα τις τρέχουσες συνθήκες της αγοράς.`
    ];

    let strategyText = "";
    if (risk === 'low') {
        strategyText = `Δεδομένου ότι το προφίλ ρίσκου είναι Χαμηλό, δόθηκε απόλυτη προτεραιότητα στη διατήρηση του κεφαλαίου. Το 70% τοποθετείται σε κρατικούς τίτλους υψηλής διαβάθμισης (AAA) και το 20% σε χρυσό, εξασφαλίζοντας ισχυρή θωράκιση έναντι των πληθωριστικών πιέσεων.`;
    } else if (risk === 'medium') {
        strategyText = `Για το Μεσαίο προφίλ ρίσκου, επιλέχθηκε μια ισορροπημένη προσέγγιση (Balanced Growth). Το 40% σε διεθνή ETFs μετοχών προσφέρει σταθερή μακροπρόθεσμη άνοδο, ενώ το 20% σε Real Estate (REITs) εγγυάται σταθερές ροές μερισμάτων στην τράπεζά μας.`;
    } else if (risk === 'high') {
        strategyText = `Για το Υψηλό προφίλ ρίσκου, το χαρτοφυλάκιο εστιάζει επιθετικά στην κεφαλαιακή ανάπτυξη (Capital Appreciation). Το 60% κατευθύνεται σε ηγέτιδες εταιρείες τεχνολογίας και υποδομές Τεχνητής Νοημοσύνης (AI), ενώ το 15% σε εναλλακτικά ψηφιακά στοιχεία για τη μεγιστοποίηση των αποδόσεων.`;
    }

    const conclusions = [
        `Η παρούσα εισήγηση κρίνεται ως η πλέον αποδοτική για τον επενδυτικό ορίζοντα του πελάτη.`,
        `Ο σύμβουλος μπορεί να προχωρηση στην έκδοση των εγγράφων και στην τελική υπογραφή της επενδυτικής σύμβασης.`
    ];

    const randomIntro = intros[Math.floor(Math.random() * intros.length)];
    const randomConclusion = conclusions[Math.floor(Math.random() * conclusions.length)];

    return `${randomIntro} ${strategyText} ${randomConclusion}`;
}