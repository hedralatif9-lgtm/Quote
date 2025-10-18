var newQuoteBtn = document.getElementById("newQuote");
var quoteTextEle = document.getElementById("quoteText");
var quoteAuthorEle = document.getElementById("quoteAuthor");

var arrquotes = [
  {
    text: "“Be yourself; everyone else is already taken.”",
    author: "― Oscar Wilde",
  },
  {
    text: "“A room without books is like a body without a soul.”",
    author: "― Marcus Tullius Cicero",
  },
  {
    text: "“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”",
    author: "― Bernard M. Baruch",
  },
  {
    text: "“So many books, so little time.”",
    author: "― Frank Zappa",
  },
  {
    text: "“Be the change that you wish to see in the world.”",
    author: "― Mahatma Gandhi",
  },
  {
    text: "“If you tell the truth, you don't have to remember anything.”",
    author: "― Mark Twain",
  },
];

newQuoteBtn.addEventListener("click", function () {
  var index = Math.trunc(Math.random() * arrquotes.length);

  console.log(index);

  quoteTextEle.innerHTML = arrquotes[index].text;
  quoteAuthorEle.innerHTML = arrquotes[index].author;
});
