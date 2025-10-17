const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = 8080;


const QUOTES = [
  "Smurf cat lives in thick of it everybody knows never fails to glazing lives in tso pmo eye of rah.",
  "One two buckle my shoe sturdy 💔 💔🥀🥀.",
  "Huzz thinks he only in ohio you know what else is massive oi oi oi.",
  "Ambatukam eye of rah costco guys.",
  "Jonkler but can we smurf cat I had a gegagedigedagedago locked in alien monday left me broken ambatukam",
  "Let him cook now freddy fazbear locked in alien patrick bateman edge.",
  "Grimace so then quandale and then turkish quandale EDP445.",
  "The nether.",
  "Jonkler is cooked brooooooooo did a zesty bombastic side eye.",
  "Ight imma head out.",
  "Sussy baka oof owie my bones.",
  "Big chungus among us skedaddle skedoodle.",
  "E",
  "Yeet",
  "Bruh",
  "No cap",
  "Bet",
  "Fam",
  "Lit",
  "Salty",
  "Flex",
  "GOAT",
  
];


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 } 
  })
);


function randomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}


app.get("/", (req, res) => {
  if (!req.session.visitor) {
    req.session.visitor = {
      count: 1,
      quote: randomQuote()
    };
  } else if (req.session.skipIncrement) {
    
    delete req.session.skipIncrement;
  } else {
    
    req.session.visitor.count++;
    req.session.visitor.quote = randomQuote();
  }

  res.render("index", {
    count: req.session.visitor.count,
    quote: req.session.visitor.quote
  });
});


app.post("/reset", (req, res) => {
  req.session.visitor = {
    count: 1,
    quote: randomQuote()
  };

  req.session.skipIncrement = true;
  res.redirect("/");  
});


app.post("/repeat", (req, res) => {
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
