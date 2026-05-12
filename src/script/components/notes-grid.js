import { fetchNotes } from "../../utils/api.js";

class NotesGrid extends HTMLElement {
    constructor() {
        super();
        this.notes = [];
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                
                .notes-grid-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 24px;
                }
                
                .empty-state {
                    text-align: center;
                    color: #666;
                    padding: 2rem;
                    font-size: 1.2rem;
                    grid-column: 1 / -1;
                }

                .loading {
                    text-align: center;
                    color: #666;
                    padding: 2rem;
                    font-size: 1.2rem;
                }
            </style>
            <div class="notes-grid-container">
                <div class="loading">Loading...</div>
            </div>
        `;
        this.container = this.shadowRoot.querySelector(".notes-grid-container");
    }

    connectedCallback() {
        this.type = this.getAttribute("type") || "active";
        this.fetchNotes();
        window.addEventListener("note-added", () => this.fetchNotes());
        window.addEventListener("note-deleted", () => this.fetchNotes());
        window.addEventListener("note-archived", () => this.fetchNotes());
        window.addEventListener("note-updated", () => this.fetchNotes());
        window.addEventListener("note-duplicated", () => this.fetchNotes());
    }
    async fetchNotes() {
        try {
            this.container.innerHTML = `<div class="loading">Loading...</div>`;
            const notes = await fetchNotes(this.type);
            console.log("Fetched notes:", notes);

            this.notes = notes.filter((note) =>
                this.type === "active" ? !note.archived : note.archived,
            );

            this.render();
        } catch (error) {
            console.error("Failed to fetch notes:", error);
            this.container.innerHTML = `<div class="error">Failed to fetch notes. Please try again.</div>`;
        }
    }

    render() {
        this.container.innerHTML =
            this.notes.length > 0
                ? this.notes
                      .map(
                          (note) => `
                        <note-card
                            id="${note.id}"
                            title="${note.title}"
                            body="${note.body}"
                            date="${note.createdAt}"
                            archived="${note.archived}"
                            type="${this.type}"
                        ></note-card>
                    `,
                      )
                      .join("")
                : `<div class="empty-state">No ${this.type} notes found</div>`;
    }
}

customElements.define("notes-grid", NotesGrid);