require("dotenv").config();

const express = require("express");

const app = express();

const port = process.env.PORT || 3000;

const githubData= {
  "login": "NausheenFaiyaz",
  "id": 158596315,
  "node_id": "U_kgDOCXP82w",
  "avatar_url": "https://avatars.githubusercontent.com/u/158596315?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/NausheenFaiyaz",
  "html_url": "https://github.com/NausheenFaiyaz",
  "followers_url": "https://api.github.com/users/NausheenFaiyaz/followers",
  "following_url": "https://api.github.com/users/NausheenFaiyaz/following{/other_user}",
  "gists_url": "https://api.github.com/users/NausheenFaiyaz/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/NausheenFaiyaz/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/NausheenFaiyaz/subscriptions",
  "organizations_url": "https://api.github.com/users/NausheenFaiyaz/orgs",
  "repos_url": "https://api.github.com/users/NausheenFaiyaz/repos",
  "events_url": "https://api.github.com/users/NausheenFaiyaz/events{/privacy}",
  "received_events_url": "https://api.github.com/users/NausheenFaiyaz/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Nausheen Faiyaz",
  "company": null,
  "blog": "https://nausheenportfolio.vercel.app/",
  "location": "India",
  "email": null,
  "hireable": null,
  "bio": "Code artisan 🎨 | MCA @ LPU | Crafting web experiences with pixels & logic | A keyboard and a dream ✨",
  "twitter_username": "codeXninjaDev",
  "public_repos": 28,
  "public_gists": 0,
  "followers": 7,
  "following": 17,
  "created_at": "2024-02-02T15:51:28Z",
  "updated_at": "2025-10-11T07:29:02Z"
}

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter", (req, res) => {
  res.send("Nausheen Faiyaz");
});

app.get("/github", (req, res) => {
  res.json(githubData);
});

app.get("/login", (req, res) => {
  res.send("<h1>Please login at codeXninjaDev</h1>");
});

app.get("/youtube", (req, res) => {
  res.send("<h2>codeXninjaDev</h2>");
});

app.listen(port, () => {
  console.log(`Example app listening on port`, port);
});
