const express = require("express");
const router = express.Router();
const User = require("../Models/User");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fetchuser = require("../middleware/fetchuser");

//Router 1: Create a User using: POST "api/auth/createuser". no login required
router.post(
  "/createuser",
  //condition to check that user has filled these feilds  properly or not. if not return a error with message
  [
    body("name")
      .trim()
      .notEmpty()
      .withMessage("Name is required")
      .isLength({ min: 2 })
      .withMessage("Name must be at least 2 chars"),
    body("email").normalizeEmail().isEmail().withMessage("Invalid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be >= 6 chars"),
  ],
  // if any field not filled properly. then return bad request and message;
  async (req, res) => {
    let success = false;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // send structured error response
      return res.status(400).json({ success, errors: errors.array() });
    }

    try {
      //check whether the user with this email exits already
      let user = await User.findOne({ email: req.body.email });
      if (user) {
        return res.status(400).json({
          success,
          error: "Sorry this user already exits with same email id",
        });
      }
      //Generating salt
      const salt = await bcrypt.genSalt(10);
      //creating hash password
      const secPass = await bcrypt.hash(req.body.password, salt);
      // Compare hash password to original password
      // bcrypt.compare(req.body.password, secPass, (err, res) => {
      //   console.log(res === true);
      // });

      //Create a new user
      user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secPass,
      });

      //Jwt secrets
      const JWT_SECRET = "itd8l";

      //JWT data
      const data = {
        user: {
          id: user.id,
        },
      };
      //generating token
      const athuntication = jwt.sign(data, JWT_SECRET);
      //send token as response
      success = true;
      res.json({ success, athuntication });

      //send respond in json format
      // res.json(user);
    } catch (err) {
      console.log(err.message);
      //send response into string with status code
      res.status(500).send("Internal Server Error");
    }
  }
);

//Router 2: Authenticate a User using: POST "api/auth/login". no login required
router.post(
  "/login",
  //condition to check that user has filled these feilds  properly or not. if not return a error with message
  [
    body("email").normalizeEmail().isEmail().withMessage("Invalid email"),
    body("password").exists().withMessage("Password cannot be blank"),
  ],
  // if any field not filled properly. then return bad request and message;
  async (req, res) => {
    let success = false;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // send structured error response
      success = false;
      return res.status(400).json({ success, errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      let user = await User.findOne({ email });
      if (!user) {
        success = false;
        return res.status(400).json({
          success,
          error: "Please try to login with correct credentials",
        });
      }
      const passwordCompare = await bcrypt.compare(password, user.password);
      if (!passwordCompare) {
        success = false;
        return res.status(400).json({
          success,
          error: "Please try to login with correct credentials",
        });
      }

      //Jwt secrets
      const JWT_SECRET = "itd8l";
      //JWT data
      const data = {
        user: {
          id: user.id,
        },
      };
      //generating token
      const athuntication = jwt.sign(data, JWT_SECRET);
      //send token as response
      success = true;
      res.json({ success, athuntication });
    } catch (err) {
      console.log(err.message);
      //send response into string with status code
      res.status(500).send("Internal Server Error");
    }
  }
);

//Router 3: get User detail using: POST "api/auth/getuser". no login required

router.post(
  "/getuser",
  fetchuser,
  // if any field not filled properly. then return bad request and message;
  async (req, res) => {
    try {
      let userId = req.user.id;
      let user = await User.findById(userId).select("-password");
      res.send(user);
    } catch (err) {
      console.log(err.message);
      //send response into string with status code
      res.status(500).send("get user Internal Server Error");
    }
  }
);

module.exports = router;
