import { Router } from "express";
const router = Router();

const products = [
    {
        id: 1,
        name: "Producto 1",
        price: 100,
        stock: 8
    }, {
        id: 2,
        name: "Producto 2",
        price: 200,
        stock: 10
    }
];

// --- Mostrar todos los productos ---
router.get("/", (req, res) => {
    res.json({
        message: "Lista de productos",
        products
    });
});

// --- Crear un nuevo producto ---
router.post("/new", (req, res) => {
    const { name, price, stock } = req.body; // desestructuramos el body que viene de la peticion

    const newProduct = {
        id: products.length + 1, // le asignamos un id
        name,
        price,
        stock
    };
    products.push(newProduct); // agregamos el nuevo producto al array
    
    console.log(newProduct);
    //respondemos con un status que indica que todo salio bien y devolvemos el nuevo producto
    res.status(201).json({
        message: "Producto creado exitosamente", // devolvemos un mensaje
        product: newProduct // devolvemos el nuevo producto
    });
});

// --- Borrar un producto ---
router.delete("/delete/:id", (req , res) =>{
    const { id } = req.params; // usamos req.params para obtener el producto especifico
    const productIndex = products.findIndex(product => product.id === parseInt(id)); // buscamos el producto por id

    if(productIndex === -1){
        return res.status(404).json({
            message: "Producto no encontrado"
        });
    }
    const deletedProduct = products[productIndex]; // Guardamos el producto eliminado
    products.splice(productIndex, 1); // eliminamos el producto en la posicion del array
 
    res.status(200).json({
        message: "Producto eliminado exitosamente",
        product: deletedProduct
    });
});

// --- Actualizar un producto ---
router.put("/update/:id", (req, res) => {
    const { id } = req.params;
    const { name, price, stock } = req.body;
    
    const productIndex = products.findIndex(product => product.id === parseInt(id));

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Producto no encontrado"
        });
    }

    // Actualizamos los datos del producto existente
    products[productIndex] = {
        ...products[productIndex], // Mantenemos el ID y datos anteriores
        name: name || products[productIndex].name, // Actualizamos solo si envían el dato
        price: price || products[productIndex].price,
        stock: stock || products[productIndex].stock
    };

    res.status(200).json({
        message: "Producto actualizado exitosamente",
        product: products[productIndex]
    });
});
export default router;