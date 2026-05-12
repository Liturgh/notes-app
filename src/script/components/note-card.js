import {
    deleteNote,
    archiveNote,
    unarchiveNote,
    updateNote,
    duplicateNote,
} from "../../utils/api.js";

class NoteCard extends HTMLElement {
    static get observedAttributes() {
        return ["title", "body", "date", "archived", "type", "id"];
    }

    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const title = this.getAttribute("title") || "";
        const body = this.getAttribute("body") || "";
        const date = new Date(this.getAttribute("date")).toLocaleDateString();
        const archived = this.getAttribute("archived") === "true";
        const noteId = this.getAttribute("id");
        const type = this.getAttribute("type");

        this.shadowRoot.innerHTML = `
      <style>
        @import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css");
        
        .note-card {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s ease;
        }
        
        .note-card:hover {
          transform: translateY(-4px);
        }
        
        .note-title {
          font-size: 1.2rem;
          margin-bottom: 0.5rem;
          color: #2d3436;
        }
        
        .note-body {
          color: #666;
          margin-bottom: 1rem;
          line-height: 1.5;
        }
        
        .note-date {
          font-size: 0.8rem;
          color: #999;
          margin-bottom: 1rem;
        }
        
        .note-actions {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }
        
        .action-btn {
          border: none;
          padding: 0.5rem;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .delete-btn {
          background: #ff7675;
          color: white;
        }
        
        .archive-btn {
          background: ${type === "active" ? "#6c5ce7" : "#00b894"};
          color: white;
        }

        .duplicate-btn {
          background: #74b9ff;
          color: white;
        }

        .edit-btn {
          background: #fdcb6e;
          color: white;
        }
      </style>
      <div class="note-card">
        <h3 class="note-title">${title}</h3>
        <p class="note-body">${body}</p>
        <div class="note-date">Created: ${date}</div>
        <div class="note-actions">
          <button class="action-btn edit-btn" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button class="action-btn archive-btn" title="${type === "active" ? "Archive" : "Unarchive"}">
            <i class="fas ${type === "active" ? "fa-box-archive" : "fa-inbox"}"></i>
          </button>
          <button class="action-btn duplicate-btn" title="Duplicate">
            <i class="fas fa-copy"></i>
          </button>
          <button class="action-btn delete-btn" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    `;

        // Delete handler
        this.shadowRoot
            .querySelector(".delete-btn")
            .addEventListener("click", async () => {
                const result = await Swal.fire({
                    title: "Are you sure?",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Yes, delete it!",
                });

                if (result.isConfirmed) {
                    try {
                        await deleteNote(noteId);
                        this.dispatchEvent(
                            new CustomEvent("note-deleted", {
                                bubbles: true,
                                composed: true,
                            }),
                        );
                        Swal.fire(
                            "Deleted!",
                            "Your note has been deleted.",
                            "success",
                        );
                    } catch (error) {
                        console.error("Failed to delete note:", error);
                        Swal.fire(
                            "Error!",
                            "Failed to delete note. Please try again.",
                            "error",
                        );
                    }
                }
            });

        // Archive/Unarchive handler
        this.shadowRoot
            .querySelector(".archive-btn")
            .addEventListener("click", async () => {
                try {
                    if (type === "active") {
                        await archiveNote(noteId);
                        this.dispatchEvent(
                            new CustomEvent("note-archived", {
                                bubbles: true,
                                composed: true,
                            }),
                        );
                        Swal.fire(
                            "Archived!",
                            "Your note has been archived.",
                            "success",
                        );
                    } else {
                        await unarchiveNote(noteId);
                        this.dispatchEvent(
                            new CustomEvent("note-archived", {
                                bubbles: true,
                                composed: true,
                            }),
                        );
                        Swal.fire(
                            "Unarchived!",
                            "Your note has been unarchived.",
                            "success",
                        );
                    }
                } catch (error) {
                    console.error("Failed to archive/unarchive note:", error);
                    Swal.fire(
                        "Error!",
                        "Failed to archive/unarchive note. Please try again.",
                        "error",
                    );
                }
            });

        // Duplicate handler
        this.shadowRoot
            .querySelector(".duplicate-btn")
            .addEventListener("click", async () => {
                const duplicatedNote = {
                    title: title,
                    body: body,
                };
                try {
                    const newNote = await duplicateNote(duplicatedNote);

                    if (archived) {
                        await archiveNote(newNote.id);
                    }

                    this.dispatchEvent(
                        new CustomEvent("note-duplicated", {
                            bubbles: true,
                            composed: true,
                        }),
                    );
                    Swal.fire(
                        "Duplicated!",
                        "Your note has been duplicated.",
                        "success",
                    );
                } catch (error) {
                    console.error("Failed to duplicate note:", error);
                    Swal.fire(
                        "Error!",
                        "Failed to duplicate note. Please try again.",
                        "error",
                    );
                }
            });

        // Edit handler
        this.shadowRoot
            .querySelector(".edit-btn")
            .addEventListener("click", () => {
                this.openEditModal();
            });
    }

    openEditModal() {
        const title = this.getAttribute("title");
        const body = this.getAttribute("body");
        const noteId = this.getAttribute("id");

        // editing
        const modal = document.createElement("div");
        modal.innerHTML = `
      <style>
        .edit-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        
        .edit-modal-content {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          width: 400px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.1);
        }
        
        .edit-modal-content h3 {
          margin-bottom: 1rem;
          color: #2d3436;
        }
        
        .edit-modal-content input,
        .edit-modal-content textarea {
          width: 100%;
          padding: 0.8rem;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          margin-bottom: 1rem;
        }
        
        .edit-modal-content button {
          background: #6c5ce7;
          color: white;
          border: none;
          padding: 0.8rem 1.5rem;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        
        .edit-modal-content button:hover {
          transform: translateY(-2px);
        }
      </style>
      <div class="edit-modal">
        <div class="edit-modal-content">
          <h3>Edit Note</h3>
          <input type="text" id="edit-title" value="${title}" placeholder="Title">
          <textarea id="edit-body" rows="4" placeholder="Content">${body}</textarea>
          <button id="save-edit">Save Changes</button>
          <button id="cancel-edit">Cancel</button>
        </div>
      </div>
    `;

        document.body.appendChild(modal);

        // save handler
        modal
            .querySelector("#save-edit")
            .addEventListener("click", async () => {
                const updatedTitle = modal.querySelector("#edit-title").value;
                const updatedBody = modal.querySelector("#edit-body").value;

                if (updatedTitle && updatedBody) {
                    try {
                        await updateNote(noteId, {
                            title: updatedTitle,
                            body: updatedBody,
                        });
                        this.dispatchEvent(
                            new CustomEvent("note-updated", {
                                bubbles: true,
                                composed: true,
                            }),
                        );
                        Swal.fire(
                            "Updated!",
                            "Your note has been updated.",
                            "success",
                        );
                        modal.remove();
                    } catch (error) {
                        console.error("Failed to update note:", error);
                        Swal.fire(
                            "Error!",
                            "Failed to update note. Please try again.",
                            "error",
                        );
                    }
                }
            });

        modal.querySelector("#cancel-edit").addEventListener("click", () => {
            modal.remove();
        });

        modal.querySelector(".edit-modal").addEventListener("click", (e) => {
            if (e.target === modal.querySelector(".edit-modal")) {
                modal.remove();
            }
        });
    }
}

customElements.define("note-card", NoteCard);