/*const express = require("express");
const router = express.Router();

const { addProduct, getAllProducts, getProductById } = require("../controllers/productController");

router.post("/products", addProduct);
router.get("/products", getAllProducts);
router.get("/products/:id", getProductById);

module.exports = router;
*/
/*
const express = require("express");
const router = express.Router();

const { addProduct, getAllProducts, getProductById, updateProduct } = require("../controllers/productController");

router.post("/products", addProduct);
router.get("/products", getAllProducts);
router.get("/products/:id", getProductById);
router.put("/products/:id", updateProduct);

module.exports = router;
*/
/*
const express = require("express");
const router = express.Router();

const { addProduct, getAllProducts, getProductById, updateProduct, deleteProduct } = require("../controllers/productController");

router.post("/products", addProduct);
router.get("/products", getAllProducts);
router.get("/products/:id", getProductById);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

module.exports = router;
*/
const express = require("express");
const router = express.Router();

const {
 addProduct,
 getAllProducts,
 getProductById,
 updateProduct,
 deleteProduct,
 searchProduct,
 getProductByCategory
} = require("../controllers/productController");

router.post("/products", addProduct);
router.get("/products", getAllProducts);

router.get("/products/search", searchProduct);
router.get("/products/category", getProductByCategory);

router.get("/products/:id", getProductById);

router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

module.exports = router;