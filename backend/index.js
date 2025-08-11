const express = require("express");
const cors = require("cors");

require("./db/config");
const User = require("./db/user");
const Product = require("./db/Product");
const user = require("./db/user");

const Jwt = require("jsonwebtoken");
const jwtKey = "e-comm";

const app = express();
app.use(express.json());

const { query, validationResult, body } = require("express-validator");

app.use(cors({ origin: "http://localhost:5173" })); // allow your React dev server
// ################# DASHBOARD SIGN UP ###################
app.post("/register",
  [
    body("name").notEmpty().withMessage("Name is empty"),
    body("email").isEmail().withMessage("Enter valid Email"),
    body("password")
      .isLength({ min: 3, max: 10 })
      .withMessage("Password must have 3-10"),
  ],
  async (req, resp) => {
    const errorResult = validationResult(req);

    if (!errorResult.isEmpty()) {
      return resp.status(400).json({ errors: errorResult.array() });
    }
    ``;
    let user = new User(req.body);
    let result = await user.save();
    result = result.toObject();
    delete result.password;
    Jwt.sign({ result }, jwtKey, { expiresIn: "2h" }, (err, token) => {
      if (err) {
        resp.send({ result: "Something went wrong, Please try again later" });
      } else {
        resp.send({ result, auth: token });
      }
    });
  }
);

// ################# DASHBOARD LOGIN ###################
app.post("/login", async (req, resp) => {
  if (req.body.password && req.body.email) {
    let user = await User.findOne(req.body).select("-password");
    if (user) {
      Jwt.sign({ user }, jwtKey, { expiresIn: "2h" }, (err, token) => {
        if (err) {
          resp.send({ result: "Something went wrong, Please try again later" });
        } else {
          resp.send({ user, auth: token });
        }
      });
    } else {
      resp.send({ result: "Not Found!" });
    }
  } else {
    resp.send({ result: "Not Found!" });
  }
});

// ############## ADD PRODUCT ###############
app.post("/add-product", verifyToken, async (req, resp) => {
  let product = new Product(req.body);
  let result = await product.save();
  resp.send(result);
});

// ############## SHOW PRODUCT LIST #################

app.get("/products", verifyToken, async (req, resp) => {
  let products = await Product.find();
  if (products.length > 0) {
    resp.send(products);
  } else {
    resp.send([]);
  }
});

// ############ DELETE PRODUCT ################
app.delete("/product/:id", verifyToken, async (req, resp) => {
  let result = await Product.deleteOne({ _id: req.params.id });
  resp.send(result);
});

app.get("/product/:id", verifyToken, async (req, resp) => {
  let result = await Product.findOne({ _id: req.params.id });
  if (result) {
    resp.send(result);
  } else {
    resp.send({ result: "No Record Found" });
  }
});

// ############# UPDATE PRODUCT ###############
app.put("/product/:id", verifyToken, async (req, resp) => {
  let result = await Product.updateOne(
    { _id: req.params.id },
    {
      $set: req.body,
    }
  );
  resp.send(result);
});

// ############# SEARCH PRODUCT ###############

app.get("/search/:key", verifyToken, async (req, resp) => {
  let result = await Product.find({
    $or: [
      { name: { $regex: req.params.key, $options: "i" } },
      { company: { $regex: req.params.key, $options: "i" } },
      { category: { $regex: req.params.key, $options: "i" } },
    ],
  });
  resp.send(result);
});

function verifyToken(req, resp, next) {
  let token = req.headers["authorization"];
  if (token) {
    token = token.split(" ")[1];
    Jwt.verify(token, jwtKey, (err, valid) => {
      if (err) {
        resp.status(401).send({ result: "Please provide valid token" });
      } else {
        next();
      }
    });
  } else {
    resp.status(403).send({ result: "Please add token with headers" });
  }
}



app.listen(5000);


