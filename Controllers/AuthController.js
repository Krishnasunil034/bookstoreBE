//importing userModel
const userModel = require("../Models/userModel");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  try {
    let userName = req.body.userName;
    let email = req.body.email;
    let password = req.body.password;

    //checking is there any existing user with this email id. findOne is used to find that email id
    let existingUser = await userModel.findOne({ email: email });

    //and if there is an existing user send error to the client with a message
    if (existingUser) {
      res
        .status(409)
        .json({ meassage: "user with this email id is already registered" });
    } else {
      let newUser = new userModel({ userName, password, email });
      await newUser.save();
      res.status(201).json({ message: "successfully registerd", newUser });
    }
  } catch (error) {
    console.log(error);
    //server error status sending with an message
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;
    let existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
      if (existingUser.password == password) {
        let payload = {
          email: existingUser.email,
          userType: existingUser.userType,
        };
        let token = jwt.sign(payload, process.env.jwtSecret);

        if (existingUser.userType == "Admin") {
          res
            .status(200)
            .json({ message: "successfully loged in", token, isAdmin: true });
        } else {
          res
            .status(200)
            .json({ message: "successfully loged in", token, isAdmin: false });
        }

        res.status(200).json({ message: "successfully logged in", token });
       
      } else {
        res.status(401).json({ message: "invalied password" });
      }
    } else {
      res.status(404).json({
        message: "user with this email id is not registered, please register",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.googleLogin = async (req, res) => {
  try {
    let { userName, email, proPic } = req.body;
    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      //login logic
      let payload = {
        email: existingUser.email,
        userType: existingUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecret);
      res.status(200).json({ message: "successfully logged in", token });
     
    } else {
      let newUser = new userModel({
        userName,
        email,
        proPic,
        password: "qwerty",
      });
      await newUser.save();

      let payload = {
        email: newUser.email,
        userType: newUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecret);
      res.status(200).json({ message: "successfully logged in", token });
    
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    let email = req.userMail;

    let userDetails = await userModel.findOne({ email: email });

    res.status(200).json(userDetails);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};
exports.updateProfile = async (req, res) => {
  try {
    let { id } = req.params;

    let { userName, password, bio } = req.body;

    let proPic = req.file.filename;

    let updatedUser = await userModel.findByIdAndUpdate(
      { _id: id },
      { userName, password, bio, proPic },
      { new: true },
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    let allUsers = await userModel
      .find({ userType: "User" })
      .select("-password");

    res.status(200).json(allUsers);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};
