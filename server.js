const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());

// In-memory database
let referrals = [
    {
        givenName: "John",
        surname: "Johnson",
        email: "jh@email121.com",
        phone: "0453-283-283",
    },
    {
        givenName: "Matthew",
        surname: "Lombard",
        email: "mat197501@gmail.com",
        phone: "0453-283-283",
    },
    {
        givenName: "Joe",
        surname: "Dickson",
        email: "joe@dickson.com",
        phone: "0453-283-283",
    },
    {
        givenName: "Scarlet",
        surname: "Johnson",
        email: "scarlet@johnson.com",
        phone: "0453-283-283",
    },
    {
        givenName: "Peter",
        surname: "Rhonda",
        email: "peter101@yahoo.com",
        phone: "0453-283-283",
    },
];

let nextId = 1;

app.get("/api/referrals", (_, res) => res.json(referrals));

app.post("/api/referrals", (req, res) => {
    const u = { id: nextId++, ...req.body };
    referrals.push(u);
    res.status(201).json(u);
});

app.put("/api/referrals/:id", (req, res) => {
    const id = +req.params.id;
    referrals = referrals.map(u => (u.id === id ? { id, ...req.body } : u));
    res.json({ id, ...req.body });
});

app.delete("/api/referrals/:id", (req, res) => {
    const id = +req.params.id;
    referrals = referrals.filter(u => u.id !== id);
    res.json({ success: true });
});


app.use(express.static(path.join(__dirname, "build")));
app.get("*", (_, res) => res.sendFile(path.join(__dirname, "build", "index.html")));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));