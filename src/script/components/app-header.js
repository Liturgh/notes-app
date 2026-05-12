class AppHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `
            <style>
                header {
                    background: #fff;
                    padding: 1rem 0;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    margin-bottom: 2rem;
                }
                
                .header-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                h1 {
                    color: #2d3436;
                    font-size: 1.8rem;
                    font-weight: 600;
                }
            </style>
            <header>
                <div class="header-content">
                    <h1>📝 Notes App </h1>
                </div>
            </header>
        `;
    }
}
customElements.define("app-header", AppHeader);
