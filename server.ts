import  express from "express";
import productsRouter from "./routes/product";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json()); 

app.use("/products", productsRouter); // solicitamos el router de productos

app.listen(port, () => {
    console.log(` Example app linstening at http://localhost:${port}`)
});