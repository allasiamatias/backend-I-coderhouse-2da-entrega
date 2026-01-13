import fs from "fs/promises"


export default class ProductManager{
    constructor(path){
        this.path = path
    }

    async readFile(){
        try {
            const data = await fs.readFile(this.path, "utf-8")

            if(!data || data.trim() === ""){
                return []
            }
            return JSON.parse(data)
        } catch (error) {
            return[]
        }

    }

    async saveFile(array){
        await fs.writeFile(this.path, JSON.stringify(array))
    }

    async getProducts(){
        const products = await this.readFile()
        return products
    }

    async getProductsById(id){
        const products = await this.readFile()
        const product =products.find(p => p.id === id) 
        return product || null
    }

    async addProduct(product){
        const products = await this.readFile()

        const newProduct = {
            id: products.length + 1,
            title: product.title,
            description: product.description,
            code: product.code,
            price: product.price,
            status: product.status,
            stock: product.stock,
            category: product.category,
            thumbnails: product.thumbnails ?? []
        }   

        products.push(newProduct)
        
        await this.saveFile(products)

        return newProduct
    }

    async updateProduct(id, changes){
        const products = await this.readFile()
        const index = products.findIndex(p => p.id === id)
        if(index === -1) return null

        if("id" in changes) delete changes.id

        const productUpdated = {
            ...products[index],
            ...changes
        }

        products[index] = productUpdated

        await this.saveFile(products)

        return productUpdated
    }

    async deleteProduct(id){
        const products = await this.readFile()

        const newList = products.filter(p => p.id !== id)

        if(newList === products.length) return false

        await this.saveFile(newList)
        return true
    }
}
