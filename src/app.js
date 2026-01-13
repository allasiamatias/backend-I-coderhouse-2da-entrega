import express from "express"
import handlebars from "express-handlebars"
import { Server } from "socket.io"
import __dirname from './utils.js'
import viewsRouter from "./routes/view.router.js"
import ProductManager from "./managers/ProductManager.js"

const app = express()
const port = 8080

const manager = new ProductManager(__dirname + "/data/products.json")
app.engine("handlebars", handlebars.engine())
app.set("views", __dirname + "/views")
app.set("view engine", "handlebars")

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static(__dirname + "/public"))
app.use("/",viewsRouter)

const httpServer = app.listen(port, ()=>{
    console.log(`Servidor activo en el puerto: ${port}`)
})

const io = new Server(httpServer)


io.on("connection", async (socket)=>{
    console.log("Nuevo Cliente Conectado")
    const products = await manager.getProducts()
    socket.emit("updateProducts", products)

    socket.on("addProduct", async (newProduct)=>{
        await manager.addProduct(newProduct)

        const updatedList = await manager.getProducts()
        io.emit("updateProducts", updatedList)
    })

    socket.on("deleteProduct", async (id)=>{
        await manager.deleteProduct(id)
        const updatedList = await manager.getProducts()
        
        io.emit("updateProducts", updatedList)
    })
})