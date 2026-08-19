import express, { urlencoded } from "express";
import fs from "fs/promises";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(process.cwd()));
app.use(express.json());
app.get("/home", (req, res) => {
  res.sendFile(process.cwd() + "/home.html");
});

app.get("/contact", (req, res) => {
  res.sendFile(process.cwd() + "/contact.html");
});

app.post("/contact", async (req, res) => {
  const newContact = req.body;
  let contacts = await fs.readFile("./contacts.json");
  contacts = JSON.parse(contacts);
  contacts.push(newContact);
  await fs.writeFile("./contacts.json", JSON.stringify(contacts, null, 2));
  res
    .status(201)
    .json({
      success: true,
      message: "contact saved successfully",
      data: newContact,
    });
});

app.listen(3000, () => {
  console.log("Server is listening on port 3000...");
});
