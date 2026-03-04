const jwt = require("jsonwebtoken");

const JWtMiddleware = (req, res, next) => {
  let token = req.headers.authorization.split(" ")[1];
 

  if (token) {
    try {
      let decoded = jwt.verify(token, process.env.jwtSecret);
      // console.log(decoded);
      if (decoded) {
        //token is created by encoding email and usertype, decoded data contain the email, which might be needed in controller
        req.userMail = decoded.email;
        next();
      } else {
        res
          .status(401)
          .json({ meassage: "invalied token, please login again!" });
      }
    } catch (error) {
      console.log(error);
      res
        .status(500)
        .json({ message: "something went wrong while validating token!!!" });
    }
  } else {
    res.status(400).json({ message: "token is missing" });
  }
};
module.exports = JWtMiddleware;
