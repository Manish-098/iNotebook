const jwt = require("jsonwebtoken");

//Jwt secrets
const JWT_SECRET = "itd8l";

const fetchuser = (req, res, next) => {
  let token = req.header("authtoken");
  if (!token) {
    return res
      .status(401)
      .json({ errors: "Please authenticate using a valid token" });
  }

  try {
    let data = jwt.verify(token, JWT_SECRET);
    req.user = data.user;
    next();
  } catch (error) {
    return res.status(401).send("Token is not valid");
  }
};

module.exports = fetchuser;
