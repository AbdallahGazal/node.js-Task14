"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    name;
    email;
    password;
    phone;
    constructor(name, email, password, phone, age) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
    }
    id = Date.now();
    _age;
    notebooks = [];
    set age(val) {
        if (val <= 60 && val >= 18) {
            this._age = val;
        }
        else {
            throw new Error("User age isn't between 18 and 60.");
        }
    }
    get age() {
        return this._age;
    }
    displayInfo() {
        console.log({
            id: this.id,
            name: this.name,
            email: this.email,
            phone: this.phone,
            age: this._age,
            notebooks: this.notebooks,
        });
    }
    addNoteBook(notebook) {
        this.notebooks.push(notebook);
        return notebook;
    }
    removeNoteBook(notebookId) {
        this.notebooks = this.notebooks.filter((ele) => {
            return ele.id !== notebookId;
        });
    }
}
class Admin extends User {
    constructor(name, email, password, phone, age) {
        super(name, email, password, phone, age);
    }
    manageNote(notebook, action, noteId, newData) {
        if (action === "create" &&
            newData?.title &&
            newData?.content &&
            newData?.user) {
            return notebook.addNote(newData.title, newData.content, newData.user);
        }
        else if (action === "read") {
            return notebook.notes;
        }
        else if (action === "update" && noteId) {
            const note = notebook.notes.find((ele) => ele.id === noteId);
            if (note) {
                if (newData?.title)
                    note.title = newData.title;
                if (newData?.content)
                    note.content = newData.content;
            }
            return note;
        }
        else if (action === "delete" && noteId) {
            notebook.removeNote(noteId);
            return true;
        }
        return false;
    }
}
class Note {
    title;
    content;
    user;
    constructor(title, content, user) {
        this.title = title;
        this.content = content;
        this.user = user;
        this.userId = user.id;
    }
    id = Date.now();
    userId;
    preview() {
        const splitted = this.content.split(" ");
        const affix = splitted.length > 10 ? "..." : "";
        return splitted.slice(0, 10).join(" ") + affix;
    }
}
class NoteBook {
    id = Date.now();
    notes = [];
    addNote(title, content, user) {
        const note = new Note(title, content, user);
        this.notes.push(note);
        return note;
    }
    removeNote(noteId) {
        this.notes = this.notes.filter((ele) => {
            return ele.id !== noteId;
        });
    }
}
class Storage {
    storedData = [];
    addItem(item) {
        this.storedData.push(item);
    }
    removeItem(itemId) {
        this.storedData = this.storedData.filter((ele) => ele.id !== itemId);
    }
    getAllItems() {
        return this.storedData;
    }
}
const user1 = new User("Abdallah", "ghazalabdallah75@gmail.com", "808998", "01147533755", 22);
user1.displayInfo();
const admin1 = new Admin("Admin Omar", "omar@admin.com", "admin999", "01000000000", 30);
admin1.displayInfo();
const studyNotebook = new NoteBook();
user1.addNoteBook(studyNotebook);
const note1 = studyNotebook.addNote("TypeScript OOP", "Understanding how composition, aggregation, association, inheritance, and generics work together in TypeScript.", user1);
const note2 = admin1.manageNote(studyNotebook, "create", undefined, {
    title: "Admin Rules",
    content: "Keep your notes organized and backed up every week.",
    user: admin1,
});
console.log("All Notes in Notebook:", admin1.manageNote(studyNotebook, "read"));
admin1.manageNote(studyNotebook, "update", note1.id, {
    title: "TypeScript OOP (Updated)",
});
console.log("After Update:", admin1.manageNote(studyNotebook, "read"));
const userStorage = new Storage();
userStorage.addItem(user1);
userStorage.addItem(admin1);
console.log("Stored Users:", userStorage.getAllItems());
const noteStorage = new Storage();
noteStorage.addItem(note1);
if (note2 && !Array.isArray(note2)) {
    noteStorage.addItem(note2);
}
console.log("Stored Notes:", noteStorage.getAllItems());
userStorage.removeItem(admin1.id);
console.log("Stored Users after removal:", userStorage.getAllItems());
