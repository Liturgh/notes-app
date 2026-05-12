class ActiveNotes extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `<notes-grid type="active"></notes-grid>`;
    }
}
customElements.define("active-notes", ActiveNotes);
