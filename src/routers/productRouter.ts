import { AppDataSource } from '../data-source';
// import { Product } from '../entity/Product';
import express from 'express'
import { addProduct, changeProduct, deleteProductEntry, getProduct, searchByProductId, searchProduct } from '../repositories/productRepository';

const productRouter = express.Router();

productRouter.use(express.json())

// class Product {
//     productID: number;
//     userName: string;
//     description: string;
//     price: number;
//     isStock: boolean;

//     constructor(productID: number, username: string, description: string, price: number, isStock: boolean){
//         this.productID = productID;
//         this.userName = username;
//         this.description = description;
//         this.price = price;
//         this.isStock = isStock;
//     }
// }

// ALL REQUEST (GET)
productRouter.get('/', async (req: any, res: any) => {
    try {
        console.log("GET Fetch all the products")
        const products = await getProduct();
        // initialized the getProducts from the repository
        // res.status(200).json(getProduct);
        // getProducts will send the function rather than results
        res.status(200).json(products)
    } catch (error) {
        console.log('error', error);
        res.status(500).json({ message: "Internal server error" });
    }
    
})

// SINGLE ELEMENT REQUEST (GET)
productRouter.get('/:id', async (req:any, res:any) => {
    console.log('GET single product')
    const idSearch = parseInt(req.params.id);
    const primaryId = await searchByProductId(idSearch);
    res.status(200).json(primaryId);
})


// NEW PRODUCT ENTRY (POST)
productRouter.post('/product', async (req: any, res: any) => {
    try {
        console.log("entered the POST/ new user")
        const products = await addProduct(req.body.username, req.body.description, req.body.price, req.body.stock);
        res.status(201).json(products)
        // status code for created
    } catch (error) {
        console.log('error', error);
        res.status(500).json({ message: "Internal server error" });
    }
    
})

// Change in a object (PUT)
productRouter.put('/:id', async(req:any, res:any) => {
    try {
        const productId = parseInt(req.params.id);
        console.log("PUT change occured to the function at an ID")
        // we can pull the original product at that id and then check for the chage in it and do the change and can handle empty/ no fields if only one parameter needs to change
        const updateProductDetail = await changeProduct(productId, req.body.username, req.body.description, req.body.price, req.body.stock);
        const changeValue = await searchByProductId(productId);
        console.log(changeValue)
        res.status(200).json(changeValue);
        
    } catch (error) {
        console.log(error)
    }
})

// Patching an object in a object (PATCH)
productRouter.patch('/:id', async(req:any, res:any) => {
    try {
        const productId = parseInt(req.params.id);
        console.log("patching change occured to the function at an ID")
        const changeProductDetail = await changeProduct(productId, req.body.username, req.body.description, req.body.price, req.body.stock);
        const changeValue = await searchByProductId(productId);
        console.log(changeValue)
        res.status(200).json(changeValue);
    } catch (error) {
        console.log("Error in patching")
    }
})

// Deleting an object in a object (Delete)
productRouter.delete('/:id', async(req: any, res: any) => {
    try {
        const productId = parseInt(req.params.id);
        console.log("patching change occured to the function at an ID")
        const deletedValue = await searchByProductId(productId);
        console.log(deletedValue)
        await deleteProductEntry(productId);

        res.status(200).json(deletedValue);
    } catch (error) {
        console.log("Error in deleting")
    }
})

// SEARCH FOR PRODUCTNAME (GET)
productRouter.get('/:productname', async(req:any, res: any) => {
    try{
        const userSearch = req.params.productname;
        console.log("GET/ search for the specific product initialized")
        const product = await searchProduct(userSearch);
        res.status(200).json(product); 
    }
    catch(err){
        console.error(err)
        console.log("not working ")
    }
    
})



export {productRouter};
