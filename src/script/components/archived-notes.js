class ArchivedNotes extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `<notes-grid type="archived"></notes-grid>`;
    }
}
customElements.define("archived-notes", ArchivedNotes);
