class User {
  constructor(
    public name: string,
    public email: string,
    protected password: string,
    public phone: string,
    age: number,
  ) {
    this.age = age;
  }
  public id: number = Date.now();
  protected _age!: number;
  public notebooks: Array<NoteBook> = []; // 5. Aggregation

  public set age(val: number) {
    if (val <= 60 && val >= 18) {
      this._age = val;
    } else {
      throw new Error("User age isn't between 18 and 60.");
    }
  }
  public get age() {
    return this._age;
  }
  public displayInfo(): void {
    console.log({
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      age: this._age,
      notebooks: this.notebooks,
    });
  }
  public addNoteBook(notebook: NoteBook): NoteBook {
    this.notebooks.push(notebook); // aggregation
    return notebook;
  }
  public removeNoteBook(notebookId: number) {
    this.notebooks = this.notebooks.filter((ele) => {
      return ele.id !== notebookId;
    });
  }
}

class Admin extends User {
  constructor(
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    super(name, email, password, phone, age);
  }
  public manageNote(
    notebook: NoteBook,
    action: "create" | "read" | "update" | "delete",
    noteId?: number,
    newData?: { title?: string; content?: string; user?: User },
  ) {
    if (
      action === "create" &&
      newData?.title &&
      newData?.content &&
      newData?.user
    ) {
      return notebook.addNote(newData.title, newData.content, newData.user);
    } else if (action === "read") {
      return notebook.notes;
    } else if (action === "update" && noteId) {
      const note = notebook.notes.find((ele) => ele.id === noteId);
      if (note) {
        if (newData?.title) note.title = newData.title;
        if (newData?.content) note.content = newData.content;
      }
      return note;
    } else if (action === "delete" && noteId) {
      notebook.removeNote(noteId);
      return true;
    }
    return false;
  }
}

class Note {
  constructor(
    public title: string,
    public content: string,
    public user: User, // 6. Association: author (User who created it)
  ) {
    this.userId = user.id;
  }
  public id: number = Date.now();
  public userId: number;

  public preview(): string {
    const splitted: string[] = this.content.split(" ");
    const affix: string = splitted.length > 10 ? "..." : "";
    return splitted.slice(0, 10).join(" ") + affix;
  }
}

class NoteBook {
  public id: number = Date.now();
  public notes: Array<Note> = []; // 4. Composition

  public addNote(title: string, content: string, user: User): Note {
    const note = new Note(title, content, user); // composition
    this.notes.push(note);
    return note;
  }
  public removeNote(noteId: number) {
    this.notes = this.notes.filter((ele) => {
      return ele.id !== noteId;
    });
  }
}

class Storage<T extends { id: number }> {
  private storedData: T[] = [];
  public addItem(item: T) {
    this.storedData.push(item);
  }
  public removeItem(itemId: number) {
    this.storedData = this.storedData.filter((ele) => ele.id !== itemId);
  }
  public getAllItems(): T[] {
    return this.storedData;
  }
}

const user1 = new User(
  "Abdallah",
  "ghazalabdallah75@gmail.com",
  "808998",
  "01147533755",
  22,
);
user1.displayInfo();

const admin1 = new Admin(
  "Admin Omar",
  "omar@admin.com",
  "admin999",
  "01000000000",
  30,
);
admin1.displayInfo();

// aggregation
const studyNotebook = new NoteBook(); // noteBooks isn't dependent on the user to exist
user1.addNoteBook(studyNotebook);

// Composition

const note1 = studyNotebook.addNote(
  // composition: noteBooks are instantiated in the class when object is deleted the notebooks are deleted
  "TypeScript OOP",
  "Understanding how composition, aggregation, association, inheritance, and generics work together in TypeScript.",
  user1, // Association: user1 is the author of note1
);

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

const userStorage = new Storage<User>();
userStorage.addItem(user1);
userStorage.addItem(admin1);
console.log("Stored Users:", userStorage.getAllItems());

const noteStorage = new Storage<Note>();
noteStorage.addItem(note1);
if (note2 && !Array.isArray(note2)) {
  noteStorage.addItem(note2 as Note);
}
console.log("Stored Notes:", noteStorage.getAllItems());

userStorage.removeItem(admin1.id);
console.log("Stored Users after removal:", userStorage.getAllItems());
