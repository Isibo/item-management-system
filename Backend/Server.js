const express= require("express");
const cors= require("cors");
const mysql2= require("mysql2");
const bcryptjs= require("bcryptjs");
const dotenv= require("dotenv");
const jsonwebtoken= require("jsonwebtoken");

const app = express()
app.use(cors({origin:"http://localhost:5173"}))
app.use(express.json())


const db= mysql2.createConnection({
    user:'root',
    host:'localhost',
    password:'',
    database:'item manangement',
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err)
    } else {
        console.log("MySQL connected")
    }
});


app.get("/", (req, res) => {
    res.send("API is running");
});

//Register Route
app.post("/register", async (req, res) => {

    const { username, email, password } = req.body;

    const hashedPassword = await bcryptjs.hash(password, 10);

    const sql = `
    INSERT INTO users(username,email,password)
    VALUES(?,?,?)
    `;

    db.query(
        sql,
        [username, email, hashedPassword],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "User registered"
            });

        }
    );

});


//Login Route with JWT

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=?";

    db.query(sql, [email], async (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        const user = result[0];

        const isMatch = await bcryptjs.compare(
            password,
            user.password
        );

        if (!isMatch) {

            return res.status(401).json({
                message: "Invalid credentials"
            });

        }

        const token = jsonwebtoken.sign(
            {
                id: user.id
            },
            "SECRET_KEY",
            {
                expiresIn: "1d"
            }
        );

        res.json({
            token,
            user
        });

    });

});

//GET
app.get("/product", (req, res) => {

    const sql = "SELECT * FROM product";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Error fetching product",
                error: err
            });
        }

        res.status(200).json(result);

    });

});
  
//POST
app.post("/product", (req, res) => {
    const { name, quantity } = req.body;

    const sql = "INSERT INTO product (name, quantity) VALUES (?, ?)";

    db.query(sql, [name, quantity], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: "product created successfully",
            id: result.insertId,
        });
    });
});

//UPDATE
app.put("/product/:id", (req, res) => {
    const { id } = req.params;
    const { name, quantity } = req.body;

    const sql = "UPDATE product SET name=?, quantity=? WHERE id=?";

    db.query(sql, [name, quantity, id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "product updated successfully",
        });
    });
});

//DELETE 
app.delete("/product/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM product WHERE id=?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "product deleted successfully",
        });
    });
});


// GET USERS WITH PRODUCTS
app.get("/users", (req, res) => {

    const sql = `
    SELECT user.userid, user.username, user.useremail,
           product.name AS product_name
    FROM user
    LEFT JOIN product
    ON user.productid = product.id
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// CREATE USER + ASSIGN PRODUCT
app.post("/users", (req, res) => {

    const { username, useremail, productid } = req.body;

    const sql = `
    INSERT INTO user (username, useremail, productid)
    VALUES (?, ?, ?)
    `;

    db.query(sql, [username, useremail, productid], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: "User created and product assigned"
        });

    });

});


app.listen(5000, () => {
    console.log(" KANDANGIRA TWAGIYE!!!!");
});