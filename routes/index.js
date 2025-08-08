var express = require('express');
var router = express.Router();
var userModel = require('../Models/Users');
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/Add', function(req, res, next) {
  res.render('Add');
});
router.post("/Add", function(req, res, next){
  var bodydata = {
    uname: req.body.txt1,
    umobile: req.body.txt2,
    uemail: req.body.txt3,
    upassword: req.body.txt4,
  }
  var mydata = userModel(bodydata);
  mydata.save(req.body)
  .then(data => {
    res.send("Record Added");
  })
  .catch(err => console.log("Error in Query" + err));
});

router.get("/display", function(req, res, next){
  userModel.find()
  .then(data => {
    console.log(data);
    res.render('Display', {mydata:data});
  })
  .catch(err => console.log("Error" + err));
})

router.get('/show/:id', function(req, res, next){
  var myid = req.params.id;

  userModel.findById(myid)
  .then(data => {
    res.render('Show', {mydata:data});
  })
  .catch(err => console.log("Error" + err));
});
router.get('/delete/:id', function(req, res, next){
  var myid = req.params.id;
  userModel.findByIdAndDelete(myid)
  .then(data => {
    res.redirect('/Display');
  })
  .catch(err => console.log("Error" + err));
});

router.get('/edit/:id', (req, res) => {
  var myid = req.params.id;
  userModel.findById(myid)
   .then(data => {
      res.render('edit', { mydata: data });
    })
   .catch(err => console.log("Error" + err));
});

router.post('/update/:id', (req, res) => {
  var myid = req.params.id;
  var mydata = {
    uname: req.body.txt1,
    umobile: req.body.txt2,
    uemail: req.body.txt3,
    upassword : req.body.txt4
  }
  userModel.findByIdAndUpdate(myid,mydata)
   .then(data => {
      res.redirect('/display');
    })
   .catch(err => console.log("Error" + err));
});
router.post('/add-api', function(req, res, next){
  console.log(req.body);
  var mydata = {
    uname: req.body.txt1,
    umobile: req.body.txt2,
  }
  var mydata1 = userModel(mydata);
  mydata1.save()
  res.send(JSON.stringify({"status": 200, "flag": 1, "message": "DATA ADDED"}));
});

router.get('/display-api', function(req, res, next){
  userModel.find()
  .then(data => {
    res.send(JSON.stringify({"status": 200, "flag": 1, "message": "data fetch", "data": data}));
  })
});
module.exports = router;
console.log("http://127.0.0.1:3000")