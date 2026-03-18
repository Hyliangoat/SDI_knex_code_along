const express = require('express');
const cors = require('cors')
const knex = require('knex')(require('../knexfile.js')["development"])
const app = express();
const port = 8081;

app.get('/', (request, response) => {
    response.send("App is up big dog");
})

app.listen(port, () => {
    console.log(`Running on port: ${port}`)
})

app.get('/pets', (req,response) => {
    knex('pet')
        .select('*')
        .then(pets => {
            let petNames = pets.map(pet => pet.name);
            response.json(petNames);
        })
})