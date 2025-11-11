const bodyParser = require('body-parser')
const cors = require('cors')
const express = require('express')
const port = 4000
const mysql = require('mysql')

const app = express()

const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, '../front/public/images/')
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname)
    },
})

const upload = multer({ storage: storage })

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'azerty',
    database: 'mabase'
})

app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())
app.use(express.json())


app.get('/', (req, res) => {
    res.send('<h1>Mande ny server</h1>')
})

app.get('/client', (req, res) => {
    const sql = "SELECT * FROM client"
    db.query(sql, (err, result) => {
        (err) ? res.send(`<h1> ${err} </h1>`) : res.send(result)
    })
})

app.get('/voiture', (req, res) => {
    const sql = "SELECT * FROM voiture"
    db.query(sql, (err, result) => {
        (err) ? res.send(`<h1> ${err} </h1>`) : res.send(result)
    })
})

app.post('/insert', (req, res) => {
    console.log(req.body)
    const sql = `INSERT INTO client (nom, mdp) VALUES ('${req.body.nom}',
    '${req.body.mdp}')`
    db.query(sql, (err, result) => {
        if (err) throw err
    })
})

app.post('/update/:id', (req, res) => {
    const idclient = req.params.id

    const sql = `UPDATE client SET nom='${req.body.nom}', mdp='${req.body.mdp}' WHERE id=${idclient}`
    db.query(sql, (err, result) => {
        (err) ? res.send(`<h1>${err}</h1>`) : res.json({})
    })
})

app.post('/upload', upload.single('file'), (req, res) => {
    res.json({})
})

app.post('/updateV/:id', (req, res) => {
    const idV = req.params.id
    console.log(idV)
    const sql = `UPDATE voiture SET src='${req.body.image}', nom='${req.body.nom}', descri='${req.body.descri}', prix='${req.body.prix}', chev='${req.body.chev}' WHERE id=${idV}`
    db.query(sql, (err, result) => {
        (err) ? res.send(`<h1>${err}</h1>`) : res.json({})
    })
    console.log(req.body)
})

app.get('/deleteV/:id', (req, res) => {
    const idListe = req.params.id
    const sql = `DELETE FROM voiture WHERE id=${idListe}`
    db.query(sql, (err, result) => {
        (err) ? res.send(`<h1>${err}</h1>`) : res.json({})
    })
})

app.post('/insertv', upload.fields([]), (req, res) => {
    console.log(req.body)
    const sql = `INSERT INTO voiture (src, nom, prix, chev, descri) VALUES ('${req.body.image}','${req.body.nom}', '${req.body.prix}', '${req.body.chev}', '${req.body.descri}')`
    db.query(sql, (err, result) => {
        (err) ? res.send(`<h1>${err}</h1>`) : res.json({})
    })
})

app.listen(port, () => console.log('Mandeha tsara!!'))