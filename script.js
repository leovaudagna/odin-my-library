const containerBooks = document.getElementById("container-books");
const addNewBookForm = document.getElementById("form-add-book");
const overlay = document.querySelector(".overlay");

const myLibrary = [];

function Book(name, author, year, pages, beenRead) {
    if (!new.target) {
        throw Error("You should use the constructor");
    }

    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.year = year;
    this.pages = pages;
    this.beenRead = beenRead;
}

Book.prototype.describeBook = function () {
    return `ID: ${this.id} | ${this.name} by ${this.author}, ${this.year} - ${this.pages
        } pages. ${this.beenRead ? "I have read it" : "I' haven't read it yet"}`;
};

Book.prototype.changeReadStatus = function () { };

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

const submitButton = document.getElementById("submit-button");
submitButton.addEventListener("click", submitClick);

function submitClick(event) {
    event.preventDefault();
    let newBookName = document.getElementById("name").value;
    let newBookAuthor = document.getElementById("author").value;
    let newBookYear = document.getElementById("year").value;
    let newBookPages = document.getElementById("pages").value;
    let newBookBeenRead = true;
    if (document.getElementById("read-no").checked) {
        newBookBeenRead = false;
    }
    if (
        newBookName == "" || newBookAuthor == "" || newBookYear == "" || newBookPages == "") {
        alert("You should complete all fields");
    } else {
        addBookToLibrary(
            newBookName,
            newBookAuthor,
            newBookYear,
            newBookPages,
            newBookBeenRead
        );
        loopBooks(myLibrary);
        addNewBookForm.reset();
        modalAddBook.requestClose();
    }
}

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
