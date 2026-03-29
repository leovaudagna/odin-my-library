const containerBooks = document.getElementById("container-books");
const addNewBookForm = document.getElementById("form-add-book");
const overlay = document.querySelector(".overlay");

const myLibrary = [];

class Book {
    constructor(name, author, year, pages, beenRead) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.author = author;
        this.year = year;
        this.pages = pages;
        this.beenRead = beenRead;
    }
    describeBook() {
        return `ID: ${this.id} | ${this.name} by ${this.author}, ${this.year} - ${this.pages
            } pages. ${this.beenRead ? "I have read it" : "I' haven't read it yet"}`;
    }

    changeReadStatus() {
        this.beenRead = !beenRead;
    }
}

//agregar libro
function addBookToLibrary(name, author, year, pages, beenRead) {
    let newBook = new Book(name, author, year, pages, beenRead);
    myLibrary.push(newBook);
}

//loop por los libros
function loopBooks(books) {
    containerBooks.innerHTML = "";
    //   let booksHTML = document.createElement("div");
    //   booksHTML.innerHTML = "";
    books.forEach((b) => {
        //render books en HTML
        let bookHTML = document.createElement("div");
        bookHTML.classList = "book";
        bookHTML.innerHTML = `
            <h2>${b.name}</h2>
            <p>Author: ${b.author}</p>
            <p>Year: ${b.year}</p>
            <p>Nnumber of pages: ${b.pages}</p>
            <div>
                <p>${b.beenRead ? "I've alredy read it " : "I haven't read it yet"
            }</p>
                <button class="button-read">Change status</button>
            </div>            
            <button class="button-remove">Remove</button>
            
            `;
        bookHTML.dataset.id = b.id;

        const removeButton = bookHTML.querySelector(".button-remove");
        removeButton.addEventListener("click", (e) => {
            const book = e.target.parentElement;
            const bookId = book.dataset.id;

            removeBook(bookId);
        });

        const readButton = bookHTML.querySelector(".button-read");
        // if(b.beenRead) {
        //     readButton.innerHTML = "I haven't read it";
        // } else {
        //     readButton.innerHTML = "I read it";
        // }
        readButton.addEventListener("click", (e) => {
            const book = e.target.parentElement.parentElement;
            const bookId = book.dataset.id;
            changeReadStatus(bookId);
        });

        containerBooks.appendChild(bookHTML);
    });
}

//algunos libros de prueba
addBookToLibrary("The Hobbit", "Tolkien", 1954, 450, false);
addBookToLibrary("Harry Potter", "Rowling", 2003, 320, true);
addBookToLibrary("Atomic Habbits", "Clear", 2009, 386, false);
addBookToLibrary("The Davinci Code", "Brown", 2003, 490, false);

loopBooks(myLibrary);

//Add book
let addBookButton = document.getElementById("button-add-book");
let modalAddBook = document.getElementById("modal-add-book");

addBookButton.addEventListener("click", () => {
    modalAddBook.showModal();
    overlay.classList.add("overlay-active");
});

// const submitButton = document.getElementById("submit-button");
// submitButton.addEventListener("click", submitClick);

let newBookName = document.getElementById("name");    
let newBookAuthor = document.getElementById("author");    
let newBookYear = document.getElementById("year");    
let newBookPages = document.getElementById("pages");

let form = document.getElementById('form-add-book');

function validateRequired(input, message) {
    if (input.value.trim().length === 0) {
        input.setCustomValidity(message);
    } else {
        input.setCustomValidity("");
    }
}

newBookName.addEventListener("input", () => {
    validateRequired(newBookName, "The book name must be filled!");
});

newBookAuthor.addEventListener("input", () => {
    validateRequired(newBookAuthor, "The book author must be filled!");
});

newBookYear.addEventListener("input", () => {
    validateRequired(newBookYear, "The book year must be filled!");
});

newBookPages.addEventListener("input", () => {
    validateRequired(newBookPages, "The book pages must be filled!");
});

 form.addEventListener('submit', (e) => {

    e.preventDefault();

    let newBookBeenRead = !document.getElementById('read-no').checked;
    validateRequired(newBookName, "The book name must be filled!");
    validateRequired(newBookAuthor, "The book author must be filled!");
    validateRequired(newBookYear, "The book year must be filled!");
    validateRequired(newBookPages, "The book pages must be filled!");

    if(form.checkValidity()){
        addBookToLibrary(
            newBookName.value,
            newBookAuthor.value,
            newBookYear.value,
            newBookPages.value,
            newBookBeenRead
        );

        loopBooks(myLibrary);
        form.reset();
        modalAddBook.close();
    } else {
        form.reportValidity();
    }
});


const closeModal = document.querySelector("#close-button");
closeModal.addEventListener("click", (e) => {
    e.preventDefault();
    modalAddBook.close();
});

modalAddBook.addEventListener("close", () => {
    overlay.classList.remove("overlay-active");
});

function removeBook(bookId) {
    let index = myLibrary.findIndex((b) => b.id == bookId);
    if (index !== -1) {
        myLibrary.splice(index, 1);
        loopBooks(myLibrary);
    }
}

function changeReadStatus(bookId) {
    let index = myLibrary.findIndex((b) => b.id == bookId);
    if (index !== -1) {
        let book = myLibrary[index];
        book.beenRead = !book.beenRead;
    }
    loopBooks(myLibrary);
}
