import Cart from "../models/Cart.js";
import Product from "../models/Product.js";


export const addToCart = async (req, res) => {
  try {
    const { product: productId, quantity = 1 } = req.body;
    const { id: userId } = req.user;

    if (!productId){
      return res.status(422).json({error: "Product ID is required"})
    }

    if (!Number.isInteger(req.body.quantity) || req.body.quantity < 1) {
      return res.status(400).json({ error: "At least one product" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }


    let cart = await Cart.findOne({ User: userId });

    if (!cart) {
      cart = new Cart({
        User: userId,
        products: [],
      });
    }

    const productExist = cart.products.find((p) => p.product == productId);

    if (productExist) {
    productExist.quantity = productExist.quantity + req.body.quantity;

    } else {

      if(quantity > product.stock){
        return res.status(400).json({error: "No hay suficiente stock"})
      }
      const newProduct = {
        product: productId,
        quantity: quantity,
      };
      cart.products.push(newProduct);
    }

    await cart.save();

    res.status(201).json({ message: "Producto agregado al carrito", cart });
  } catch (error) {
    if(error.name == "CastError"){
       res.status(400).json({error: "Invalid ID"});
    }
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// try {
//   if (!req.body.product) {
//       return res.status(400).json({ error: "Product ID is required" });
//     }

//   if (req.body.quantity == undefined) {
//       return res.status(400).json({ error: "La cantidad es obligatoria" });
//     }
//   if (!Number.isInteger(req.body.quantity) || req.body.quantity < 1) {
//       return res.status(400).json({ error: "At least one product" });

//   const product = await Product.findById(req.body.product);

//     if (!product) {
//       return res.status(404).json({ error: "Product not found" });
//     }

//   const cartExisting = await Cart.findOne({
//       user: req.user.id,
//     });

//     if (!cartExisting) {
//       const newCart = new Cart({
//         user: req.user.id,
//         products: [],
//       });
//       await newCart save()

//       return res.status(200).json(newCart);

// } catch (error) {

// }

// };

export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      User: req.user.id,
    }).populate("products.product");
    if (!cart) {
      const newCart = new Cart({
        User: req.user.id,
        products: [],
      });
      return res.json(newCart);
    }
    return res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      User: req.user.id,
    });
    if (!cart) {
      const newCart = new Cart({
        User: req.user.id,
        products: [],
      });
      return res.json(newCart);
    }

    cart.products = [];
    await cart.save();

    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const removeProductFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const { id:userId } = req.user;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const filtered = cart.products.filter((p) => p.product != productId);
    
    if (filtered.length == cart.products.length) {
      return res.status(404).json({ error: "Product not found in cart" });
    }

    cart.products = filtered;

    await cart.save();

    res.json({message: "Delete product", cart});

  } catch {
    res.status(500).json({ error: "Internal Server Error" });
    }
};








// ---------------
// const cart = {};

// cart.user = "69b";

// cart.products = [
//   { product: "69b01", quantity: 2 },
//   { product: "69b02", quantity: 1 },
//   { product: "69b05", quantity: 4 },
// ];

  // function existsId(list, id) {
  //   const exits = list.some((item) => item == id);
  //   return exits;
  // };

  // const existsId = (list, id) => list.some((item) => item.product == id)

  // --------------------
  // const products = [
  //   { id: "69b01", name : "Product 1", price: 10 },
  //   { id: "69b02", name : "Product 2", price: 20 },
  //   { id: "69b03", name : "Product 3", price: 30 },
  // ]

//   const product = products.find((product) => product.id == "id");
  
//   return product;

//   const todosMenosUno = products.filter((product) => product.id != "id");

//   const todosMenosUno = products.filter(p => p.name != "Product 3");
// console.log(todosMenosUno);

// -----------------

// function removeById(list, id) {
//   const filtered = list.filter((item) => item.id != id);
//   return filtered;
// }

// const todosMenosUno = removeById(products, "69b02");

// -----------------------


// const newProduct = {
//   id: "69b04",
//   name: "Product 4",
//   price: 40,
// }

// function addProduct(list, product) {
//   const exists = list.some((p) => p.id === product.id);

//   if (!exists) {
//     list.push(product);
//   }

//    return list;
 
//    const todosLosProductos = addProduct(products, newProduct);
//    console.log(todosLosProductos);
// } 







