import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import env from "dotenv";
import cors from "cors";
import auth from "./Middleware/auth.js";
env.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("DB Connected")
}).catch((error) => {
    console.log(error)
})

const categorySchema = mongoose.Schema({
    categoryname: {
        unique: true,
        type: String,
        require: true
    },
    img: {
        type: String,
        require: true
    },
    description: {
        type: String,
        require: true
    }
});

const Category = mongoose.model("Category", categorySchema);

const productSchema = mongoose.Schema({
    productname : {
        require : true,
        unique : true,
        type : String
    },
    price : {
        require : true,
        type : Number
    },
    stock : {
        require : true,
        type : Number
    },
    img : {
        require : true,
        type : String
    },
    category : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category"
    } 
},{timestamp : true}); 

const Product = mongoose.model("Product",productSchema)

app.get("/add-cat", async (req, res) => {
    await Category.create({
        categoryname: "Jewelry",
        img: "https://theme683-wholesale-store.myshopify.com/cdn/shop/products/1_pair_mens_silver_oval_wedding_cufflinks_groom_best_man_usher_page_boy_cuff_link_gift_1_377x356_crop_top.png?v=1557401645",
        description: "jewelry",
    }); 

    res.json({
        msg: "Category created"
    })
})

app.get("/all-cat", async (req, res) => {
    const categories = await Category.find();
    res.status(200).json({
        msg: "All Categories",
        categories
    })
})

app.post("/add-product", async (req, res) => {
    try {
        console.log("Received Data:", req.body);

        const productdata = await Product.create(req.body);

        console.log("Product Added:", productdata);

        res.status(201).json({
            message: "Success",
            data: productdata
        });

    } catch (error) {
        console.log("BACKEND ERROR:", error);

        res.status(500).json({
            message: error.message
        });
    }
});

app.get("/get-products",async (req,res) => {
    const allproducts = await Product.find().populate("category");
    res.json({
        msg : "All Products",
        allproducts : allproducts
    })
})

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// REGISTER API
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Account created successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// LOGIN API
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// PROFILE API
app.get("/profile", auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}); 

app.get("/", (req, res) => res.send("Shoprom API is running"));

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log("Server Running on port " + PORT);
});