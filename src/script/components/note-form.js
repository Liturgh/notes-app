import { addNote } from "../../utils/api.js";

class NoteForm extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `
      <style>
        form {
          background: #fff;
          padding: 3rem;
          border-radius: 12px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.1);
          margin-bottom: 2rem;
        }
        
        .form-group {
          margin-bottom: 1.5rem;
        }
        
        label {
          display: block;
          margin-bottom: 0.5rem;
          color: #2d3436;
          font-weight: 500;
        }
        
        input, textarea {
          width: 100%;
          padding: 0.8rem;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }
        
        input:focus, textarea:focus {
          outline: none;
          border-color: #6c5ce7;
        }
        
        button {
          background: #6c5ce7;
          color: white;
          border: none;
          padding: 0.8rem 1.5rem;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        
        button:hover {
          transform: translateY(-2px);
        }
        
        .error {
          color: #e74c3c;
          font-size: 0.9rem;
          margin-top: 0.5rem;
          display: none;
        }
      </style>
      <form>
        <div class="form-group">
          <label for="title">Title</label>
          <input type="text" id="title" required>
          <div class="error" id="title-error">Title is required</div>
        </div>
        <div class="form-group">
          <label for="body">Content</label>
          <textarea id="body" rows="4" required></textarea>
          <div class="error" id="body-error">Content is required</div>
        </div>
        <button type="submit">Add Note</button>
      </form>
    `;

        this.form = this.shadowRoot.querySelector("form");
        this.titleInput = this.shadowRoot.getElementById("title");
        this.bodyInput = this.shadowRoot.getElementById("body");
        this.titleError = this.shadowRoot.getElementById("title-error");
        this.bodyError = this.shadowRoot.getElementById("body-error");

        this.form.addEventListener("submit", this.handleSubmit.bind(this));
        this.setupValidation();
    }

    setupValidation() {
        const validate = () => {
            let isValid = true;

            if (!this.titleInput.value.trim()) {
                this.titleError.style.display = "block";
                isValid = false;
            } else {
                this.titleError.style.display = "none";
            }

            if (!this.bodyInput.value.trim()) {
                this.bodyError.style.display = "block";
                isValid = false;
            } else {
                this.bodyError.style.display = "none";
            }

            return isValid;
        };

        this.titleInput.addEventListener("input", validate);
        this.bodyInput.addEventListener("input", validate);
    }

    async handleSubmit(e) {
        e.preventDefault();
        if (!this.titleInput.value.trim() || !this.bodyInput.value.trim())
            return;

        const newNote = {
            title: this.titleInput.value,
            body: this.bodyInput.value,
        };

        try {
            await addNote(newNote);
            this.dispatchEvent(
                new CustomEvent("note-added", {
                    bubbles: true,
                    composed: true,
                }),
            );
            this.form.reset();

            Swal.fire({
                title: "Note Added!",
                text: "Your note has been successfully added.",
                icon: "success",
                draggable: true,
            });
        } catch (error) {
            console.error("Failed to add note:", error);

            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Failed to add note. Please try again.",
            });
        }
    }
}

customElements.define("note-form", NoteForm);