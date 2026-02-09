require('dotenv').config()
console.log("deployyyyyyyyye");
const express = require('express')
const app = express()
const port = 3000
const githubData={
  "login": "Rishabhrana",
  "id": 13832089,
  "node_id": "MDQ6VXNlcjEzODMyMDg5",
  "avatar_url": "https://avatars.githubusercontent.com/u/13832089?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Rishabhrana",
  "html_url": "https://github.com/Rishabhrana",
  "followers_url": "https://api.github.com/users/Rishabhrana/followers",
  "following_url": "https://api.github.com/users/Rishabhrana/following{/other_user}",
  "gists_url": "https://api.github.com/users/Rishabhrana/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Rishabhrana/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Rishabhrana/subscriptions",
  "organizations_url": "https://api.github.com/users/Rishabhrana/orgs",
  "repos_url": "https://api.github.com/users/Rishabhrana/repos",
  "events_url": "https://api.github.com/users/Rishabhrana/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Rishabhrana/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 3,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2015-08-17T11:09:54Z",
  "updated_at": "2018-06-25T08:13:53Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req,res) =>{
    res.send("rishabhdcom")
})

app.get('/login', (req,res)=>{
    res.send("<h1> login deployyyyyyy n deployyyyyyy rdb </h1>")
})

app.get("/youtube", (req,res)=>{
    res.send("<h2> subscribe rishidabh follow share </h2>")
})

app.get("/github", (req,res)=>{
  res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
