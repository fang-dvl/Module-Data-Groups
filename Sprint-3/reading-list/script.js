// for the tests, do not modify this array of books
const books = [
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    alreadyRead: false,
    bookCoverImage: "https://blackwells.co.uk/jacket/l/9780465050659.jpg",
  },
  {
    title: "The Most Human Human",
    author: "Brian Christian",
    alreadyRead: true,
    bookCoverImage:
      "https://images-na.ssl-images-amazon.com/images/I/41m1rQjm5tL._SX322_BO1,204,203,200_.jpg",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    alreadyRead: true,
    bookCoverImage: "https://blackwells.co.uk/jacket/l/9780135957059.jpg",
  },
];

const ul=document.querySelector('#reading-list');
const li1 = document.createElement('li');
li1.textContent =`${books[0].title} by ${books[0].author}`;

const li2 = document.createElement('li');
li2.textContent=`${books[1].title} by ${books[1].author}`;

const li3=document.createElement('li');
li3.textContent=`${books[2].title} by ${books[2].author}`;

ul.append(li1,li2,li3);

const img1=document.createElement('img');
img1.src=books[0].bookCoverImage;
li1.append(img1);
li1.style.backgroundColor = books[0].alreadyRead ? 'green' : 'red';

const img2=document.createElement('img');
img2.src=books[1].bookCoverImage;
li2.append(img2);
li2.style.backgroundColor  = books[1].alreadyRead ? 'green' : 'red';

const img3=document.createElement('img');
img3.src=books[2].bookCoverImage;
li3.append(img3);
li3.style.backgroundColor  = books[2].alreadyRead ? 'green' : 'red';
