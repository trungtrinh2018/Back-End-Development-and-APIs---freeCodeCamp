// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});

app.get("/api/:date?", (req, res) => {
  let dateParam = req.params.date;
  let date;

  // 1. Nếu date trống, lấy thời gian hiện tại
  if (!dateParam) {
    date = new Date();
  } else {
    // 2. Kiểm tra nếu dateParam là số (Unix Timestamp)
    // Lưu ý: Unix nhận vào là số, nên ta dùng Regex để kiểm tra toàn bộ là chữ số
    if (/^\d+$/.test(dateParam)) {
      date = new Date(parseInt(dateParam));
    } else {
      // 3. Nếu là chuỗi ngày tháng bình thường
      date = new Date(dateParam);
    }
  }

  // 4. Kiểm tra xem ngày có hợp lệ không
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // 5. Trả về kết quả JSON
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});
// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
