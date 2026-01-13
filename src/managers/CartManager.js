import fs from 'fs/promises'


export default class CartManager{
    constructor(path){
        this.path = path
        this.productManager = null
    }

    setProductManager(productManager){
        this.productManager = productManager
    }

    async readFile(){
        try {
            const data = await fs.readFile(this.path, "utf-8") 

            if(!data || data.trim() === ""){
                return []
            }

            return JSON.parse(data)
        } catch (error) {
            return []
        }
    }

    async writeFile(cartsArray){
        await fs.writeFile(this.path, JSON.stringify(cartsArray))
    }

    async getCarts(){
        return await this.readFile()
    }

    async getCartById(cId){
        const carts = await this.getCarts()
        return carts.find((c) => c.id === Number(cId)) || null
    }

    async createCart(){
        const carts = await this.getCarts()
        const nextId = (carts.length === 0) ? 1 : Math.max(...carts.map(c => c.id)) + 1
        const newCart = {
            id: nextId,
            products: []
        }

        carts.push(newCart)

        await this.writeFile(carts)
        
        return newCart
    }

    async addProductToCart(cId, pId){
        if (!this.productManager) {
            throw new Error("ProductManager no ha sido asignado al CartManager.")
        }

        try {
            await this.productManager.getProductsById(pId)
        } catch (error) {
            throw new Error(`Producto con ID ${pId} no encontrado.`)
        }

        const carts = await this.getCarts()
        const cartIndex = carts.findIndex((c) => c.id === Number(cId))

        if (cartIndex === -1) {
            throw new Error("Carrito no encontrado.")
        }

        const cart = carts[cartIndex]

        const productId = Number(pId)

        const existingProduct = cart.products.find((p) => p.product === productId)

        if(existingProduct){
            existingProduct.quantity +=1
        } else{
            cart.products.push({
                product: productId,
                quantity: 1
            })
        }

        await this.writeFile(carts)
        
        return cart
    }

}