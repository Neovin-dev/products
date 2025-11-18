import { Product } from "../entity/Product";
import { AppDataSource } from "../data-source";
import { ILike, Like } from "typeorm";

async function addProduct(username: string, description: string, price: number, isStock: boolean){
    
    const product = new Product();

    product.name = username;
    product.price = price
    product.description = description
    product.isInStock = isStock;
     
    const productRepository = AppDataSource.getRepository(Product);

    await productRepository.save(product);
    console.log("product SAVED !!!!");

    const savedProduct = await productRepository.find()
    console.log("All products are saved in the db", savedProduct);
}

// this function will go tho the repositories 
async function getProduct(){
    const productRepository = AppDataSource.getRepository(Product);

    return await productRepository.find({
        order: {
            product_id: "ASC"
        }
    })
    // console.log("All products are saved in the db", savedProduct);
}

async function searchProduct(userSearch: string){
    const productRepository = AppDataSource.getRepository(Product);
    // using here the extended functionality of the custom repository.
    console.log("All products are saved in the db", searchProduct);
    console.log(`${userSearch} searching......`)
    return await productRepository.find({ where: {name: ILike(`%${userSearch}%`)}})
    
}

async function searchByProductId(productId: number){
    const productRepository = AppDataSource.getRepository(Product);
    // using here the extended functionality of the custom repository.
    console.log("All products are saved in the db with id");
    return await productRepository.findOneBy({product_id: productId})
}

async function changeProduct(productId: number, username: string, description: string, price: number, stock: boolean) {
    try {
        const productRepository = AppDataSource.getRepository(Product);
        console.log("makes changes to the product", productId);
        return await productRepository.update(productId, { name: username, description: description, price: price, isInStock: stock});
        // console.log("updated entry")
        // orignalProduct.name = username ? username : orignalProduct.name;
        // orignalProduct.description = description ? description : orignalProduct.description;
        // orignalProduct.price = price ? price : orignalProduct.price;
        // orignalProduct.isInStock = stock ? stock : orignalProduct.isInStock;

        //savinf changes to the DB
        // const updatedProduct = await productRepository.save(orignalProduct);

        //return updatedProduct; 
    } catch (error) {
        console.log(error)
        console.log("update failed")
    }
}

async function deleteProductEntry(productID: number){
    try {
        const productRepository = AppDataSource.getRepository(Product);
        console.log("delete entry initialized");
        return await productRepository.delete({
            product_id: productID
        })
    } catch (error) {
        console.log("delete product entry failed", error)
    }
}

export {addProduct, getProduct, searchProduct, searchByProductId, changeProduct, deleteProductEntry}