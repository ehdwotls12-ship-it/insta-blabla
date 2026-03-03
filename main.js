class IdealTypeCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const compatibility = this.getAttribute('compatibility');
        const idealType = this.getAttribute('ideal-type');

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    animation: fadeIn 0.5s ease-in-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                h2 {
                    font-size: 1.8rem;
                    color: #bb86fc;
                    margin-bottom: 1rem;
                }
                p {
                    font-size: 1.2rem;
                    color: #e0e0e0;
                    line-height: 1.6;
                }
                strong {
                    color: #fff;
                    font-weight: 600;
                }
            </style>
            <div>
                <h2>Compatibility Score: ${compatibility}%</h2>
                <p><strong>Ideal Type:</strong> ${idealType}</p>
            </div>
        `;
    }
}

customElements.define('ideal-type-card', IdealTypeCard);

document.getElementById('analyze-btn').addEventListener('click', () => {
    const resultsContainer = document.getElementById('results-container');
    resultsContainer.innerHTML = '';

    // Show a loading indicator (optional)
    const loading = document.createElement('p');
    loading.textContent = 'Analyzing...';
    resultsContainer.appendChild(loading);

    setTimeout(() => {
        const idealTypes = [
            'A lover of spontaneous adventures and cozy nights in equal measure.',
            'Someone with a passion for art, creativity, and deep conversations.',
            'An ambitious and driven individual who also knows how to relax and have fun.',
            'A kind and compassionate soul who loves animals and nature.',
            'A witty and intelligent person who can always make them laugh.',
        ];

        const compatibility = Math.floor(Math.random() * 51) + 50; // 50-100%
        const idealType = idealTypes[Math.floor(Math.random() * idealTypes.length)];

        resultsContainer.innerHTML = ''; // Clear loading
        const card = document.createElement('ideal-type-card');
        card.setAttribute('compatibility', compatibility);
        card.setAttribute('ideal-type', idealType);
        resultsContainer.appendChild(card);
    }, 2000); // Simulate analysis time
});
