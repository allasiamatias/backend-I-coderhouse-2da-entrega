import { Router } from "express"
import ProductManager from "../managers/ProductManager.js"
import __dirname from "../utils.js"

const router = Router()
const manager = new ProductManager(__dirname + "/data/products.json")

router.get("/", async(req,res)=>{
    try{
        const products = await manager.getProducts()
        
        res.render("home",{
            products:products
        })
    }catch(error){
        res.status(500).send("Error al obtener productos")
    }
})

router.get("/realTimeProducts", async(req,res)=>{
    res.render("realTimeProducts")
})

export default router