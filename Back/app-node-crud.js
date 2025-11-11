const bodyParser = require('body-parser')
const cors = require('cors')
const express = require('express')
const mysql = require('mysql')

const app = express()

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'AZERTY',
    database: 'mabase'
})

app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())
app.use(express.json())
app.use('/views', express.static('views'))

app.get('/', (req, res) => {
    res.render('index.ejs')
})

app.get('/listemembre', (req, res) => {
    const sql = 'SELECT * FROM membres'
    db.query(sql, (err, result) => {
        (err) ? res.render('errorpage.ejs', { err }) : res.render('listemembre.ejs', { datas: result })
    })
})

app.get('/details/:id', (req, res) => {
    const idM = req.params.id
    const sql = `SELECT * FROM membres  WHERE id='${idM}' ` 
    
    db.query(sql, (err, result) => {
        (err) ? res.render('errorpage.ejs', { err }) : res.render('details.ejs', {id: idM, datas: result })
    })
})

app.get('/modif/:id', (req, res) => {
    const idM = req.params.id
    const sql = `SELECT * FROM membres  WHERE id='${idM}' ` 
    
    db.query(sql, (err, result) => {
        (err) ? res.render('errorpage.ejs', { err }) : res.render('modif.ejs', {id: idM, datas: result })
    })
})

app.get('/delete/:id', (req, res) => {
    const idM = req.params.id
    const sql = `DELETE FROM membres WHERE id=${idM}`
    db.query(sql, (err, result) => {
       (err) ? res.send(`<h1>${err}</h1>`) : res.redirect('/listemembre')

    })
})

app.post('/insertion', (req, res) => {
   

    const sql = `INSERT INTO membres (nom, prenom, adresse, sexe, datedenaissance) VALUES ('${req.body.nom}', '${req.body.prenom}', '${req.body.adresse}', '${req.body.sexe}', '${req.body.datedenaissance}') `
    db.query(sql, (err, result) => {
        (err) ? res.send(`<h1>${err}</h1>`) : res.redirect('/listemembre')
    })
 })

app.post('/update/:id', (req, res) => {
    const idM = req.params.id
    const sql = `UPDATE membres SET nom='${req.body.nom}',prenom='${req.body.prenom}',adresse='${req.body.adresse}',sexe='${req.body.sexe}',datedenaissance='${req.body.datedenaissance}'  WHERE id='${idM}' ` 
    
    db.query(sql, (err, result) => {
        (err) ? res.render('errorpage.ejs', { err }) : res.redirect('/listemembre')
    })
})

app.get('/addmembre', (req, res) => {
    const sql = "SELECT * FROM membres "
    db.query(sql, (err, result) => {
        (err) ? res.render('errorpage.ejs', { err }) : res.render('addmembre.ejs', {datas:(result) })
    })
})

app.listen(4000, () => console.log('Mandeha tsara!!'))