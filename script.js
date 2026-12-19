// 1. Book data (title, author, genre, short details, cover colour)
var books = [
  {title:"Pride and Prejudice", author:"Jane Austen", genre:"Romance", color:"#b5476b", text:"Elizabeth Bennet and Mr Darcy overcome pride and first impressions in Regency England."},
  {title:"Frankenstein", author:"Mary Shelley", genre:"Horror", color:"#3f5d4a", text:"A young scientist creates life and then faces the terrible cost of his ambition."},
  {title:"Alice in Wonderland", author:"Lewis Carroll", genre:"Fantasy", color:"#3a6ea5", text:"Alice follows a white rabbit down a hole into a world of nonsense and wonder."},
  {title:"Dracula", author:"Bram Stoker", genre:"Horror", color:"#6b1f1f", text:"A group of friends hunt the vampire Count Dracula, told through diaries and letters."},
  {title:"Sherlock Holmes", author:"Arthur Conan Doyle", genre:"Mystery", color:"#7a5a2b", text:"The famous detective solves puzzling cases with sharp logic, helped by Dr Watson."},
  {title:"The Time Machine", author:"H. G. Wells", genre:"Sci-Fi", color:"#4b3f8c", text:"An inventor travels to the year 802,701 and discovers the far future of humanity."}
];

// 2. Draw a cover picture as SVG (no image files needed)
function makeCover(book){
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420">' +
    '<rect width="300" height="420" fill="' + book.color + '"/>' +
    '<rect x="16" y="16" width="268" height="388" fill="none" stroke="#ffffff" stroke-opacity="0.6" stroke-width="3"/>' +
    '<circle cx="150" cy="130" r="48" fill="#ffffff" fill-opacity="0.2"/>' +
    '<text x="150" y="140" font-size="40" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif">' + book.title.charAt(0) + '</text>' +
    '<text x="150" y="240" font-size="24" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif">' + book.title + '</text>' +
    '<text x="150" y="360" font-size="16" text-anchor="middle" fill="#ffffff" fill-opacity="0.85" font-family="Georgia,serif">' + book.author + '</text>' +
    '</svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// 3. Show books on the page
var currentGenre = "All";

function showBooks(){
  var grid = document.getElementById("bookGrid");
  var term = document.getElementById("search").value.toLowerCase();
  grid.innerHTML = "";
  var count = 0;
  for (var i = 0; i < books.length; i++){
    var b = books[i];
    var matchGenre = (currentGenre === "All" || b.genre === currentGenre);
    var matchText = (b.title + " " + b.author).toLowerCase().indexOf(term) !== -1;
    if (matchGenre && matchText){
      grid.innerHTML += '<div class="book"><img src="' + makeCover(b) + '" alt="Cover of ' + b.title + '">' +
        '<div class="info"><h3>' + b.title + '</h3><div class="by">by ' + b.author + '</div>' +
        '<p>' + b.text + '</p><span class="tag">' + b.genre + '</span></div></div>';
      count++;
    }
  }
  if (count === 0){ grid.innerHTML = "<p>No books found.</p>"; }
}

// 4. Genre filter buttons
function makeFilters(){
  var genres = ["All"];
  for (var i = 0; i < books.length; i++){
    if (genres.indexOf(books[i].genre) === -1){ genres.push(books[i].genre); }
  }
  var box = document.getElementById("filters");
  for (var j = 0; j < genres.length; j++){
    var btn = document.createElement("button");
    btn.className = "chip" + (genres[j] === "All" ? " active" : "");
    btn.textContent = genres[j];
    btn.onclick = function(){
      currentGenre = this.textContent;
      var all = box.children;
      for (var k = 0; k < all.length; k++){ all[k].classList.remove("active"); }
      this.classList.add("active");
      showBooks();
    };
    box.appendChild(btn);
  }
}

// 5. Switch between pages
function showPage(id){
  var pages = document.querySelectorAll(".page");
  for (var i = 0; i < pages.length; i++){ pages[i].classList.remove("show"); }
  document.getElementById(id).classList.add("show");
  var tabs = document.querySelectorAll("nav button");
  for (var j = 0; j < tabs.length; j++){
    tabs[j].classList.toggle("active", tabs[j].getAttribute("data-page") === id);
  }
}

var tabs = document.querySelectorAll("nav button");
for (var t = 0; t < tabs.length; t++){
  tabs[t].onclick = function(){ showPage(this.getAttribute("data-page")); };
}
document.getElementById("goLibrary").onclick = function(){ showPage("library"); };
document.getElementById("search").oninput = showBooks;

// 6. Subscribe box
document.getElementById("subscribe").onclick = function(){
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var msg = document.getElementById("msg");
  if (name === "" || email.indexOf("@") === -1){
    msg.textContent = "Please enter your name and a valid email.";
  } else {
    msg.textContent = "Thank you, " + name + "! You’re subscribed.";
  }
};

makeFilters();
showBooks();
