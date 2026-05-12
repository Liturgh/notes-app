const API_BASE_URL = "https://notes-api.dicoding.dev/v2";

export const fetchNotes = async (type = "active") => {
    try {
        const endpoint = type === "active" ? "/notes" : "/notes/archived";
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("Failed to fetch notes:", error);
        throw error;
    }
};

export const addNote = async (note) => {
    try {
        const response = await fetch(`${API_BASE_URL}/notes`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(note),
        });
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("Failed to add note:", error);
        throw error;
    }
};

export const deleteNote = async (noteId) => {
    try {
        await fetch(`${API_BASE_URL}/notes/${noteId}`, {
            method: "DELETE",
        });
    } catch (error) {
        console.error("Failed to delete note:", error);
        throw error;
    }
};

export const archiveNote = async (noteId) => {
    try {
        const response = await fetch(
            `${API_BASE_URL}/notes/${noteId}/archive`,
            {
                method: "POST",
            },
        );
        if (!response.ok) {
            throw new Error("Failed to archive note");
        }
    } catch (error) {
        console.error("Failed to archive note:", error);
        throw error;
    }
};

export const unarchiveNote = async (noteId) => {
    try {
        await fetch(`${API_BASE_URL}/notes/${noteId}/unarchive`, {
            method: "POST",
        });
    } catch (error) {
        console.error("Failed to unarchive note:", error);
        throw error;
    }
};

export const updateNote = async (noteId, updatedNote) => {
    try {
        await deleteNote(noteId);
        const newNote = await addNote(updatedNote);
        return newNote;
    } catch (error) {
        console.error("Failed to update note:", error);
        throw error;
    }
};

export const duplicateNote = async (note) => {
    try {
        const response = await fetch(`${API_BASE_URL}/notes`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(note),
        });
        if (!response.ok) {
            throw new Error("Failed to duplicate note");
        }
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("Failed to duplicate note:", error);
        throw error;
    }
};
