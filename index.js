import express from "express";
import teams from "./teams.json" with { type: "json" };

const app = express();
const PORT = 4000;

// http://localhost:4000/ -> google home page route
app.get("/", (req, res) => {
  res.send(teams);
});

// @@ read this: https://expressjs.com/en/starter/basic-routing.html

// create a new team member details using post request

// get specific team member details by id

// put request to update team member details by id

// delete request to delete team member details by id

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
