require('dotenv').config()

let express = require('express');
let app = express();

const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({extended: false}));

app.use(function(req, res, next) {
    const logString = req.method + " " + req.path + " - " + req.ip;
    console.log(logString);
    next();
});

app.use('/public', express.static(__dirname + '/public'));


app.get("/", function(req, res) {
    absolutePath = __dirname + '/views/index.html';
    res.sendFile(absolutePath);
})

app.get("/json", function(req, res) {
    let message = "Hello json";
    if (process.env.MESSAGE_STYLE === 'uppercase') {
        message = message.toUpperCase();
    }

    res.json({
        "message": message
    });
});

app.get("/now", function(req, res, next) {
    req.time = new Date().toString();
    next();   
}, function(req, res) {
    res.json({time: req.time});
});

app.get("/:word/echo", (req, res) => {
    const word = req.params.word;
    res.json({
        echo: word
    })
});

app.route("/name")
    .get((req, res) => {
        let firstName = req.query.first;
        let lastName = req.query.last;
        res.json({
            name: `${firstName} ${lastName}`
        });
    })
    .post((req, res) => {
        let firstName = req.body.first;
        let lastName = req.body.last;
        res.json({
            name: `${firstName} ${lastName}`
        });
    });

module.exports = app;
