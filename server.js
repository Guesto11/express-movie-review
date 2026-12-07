import express from "express";
import pg from "pg";
import "dotenv/config";
import ejs from "ejs";

const app = express();
const port = 3000;

const db = new pg.Client({
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    host: "localhost",
    port: 5432,
    user: "postgres"
})
db.connect()

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));
app.set('view engine', 'ejs');

async function getMovies(){
    const response = await db.query("SELECT * FROM movies");
    const movies = await response.rows;

    return movies;
}

app.get("/", async (req, res) => {
    const movies = await getMovies();
    console.log(movies)
    res.render("home.ejs", {
        movies: movies
    })
})

app.listen(port, (req, res) => {
    console.log(`Server running on port ${port}`)
})