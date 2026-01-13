const socket = io()

const form = document.getElementById("prodForm")


form.addEventListener("submit", (e)=>{
    e.preventDefault()
    const product = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        code: document.getElementById("code").value,
        price: document.getElementById("price").value,
        stock: document.getElementById("stock").value,
        category: document.getElementById("category").value,
    }

    socket.emit("addProduct", product)

    form.reset()
})

socket.on("updateProducts", (products => {
    const container = document.getElementById("container")
    container.innerHTML = ""
    products.forEach(prod =>{
        container.innerHTML += `
        <li style="margin-bottom:10px; border-bottom:1px solid #ddd;">
        <strong> ${prod.title}</strong> - Code: ${prod.code} - $${prod.price} <br> Categoria: ${prod.category} | Stock: ${prod.stock} 
        <br><button onclick="deleteProduct(${prod.id})">Eliminar</button>
        </li>
        `
    })
}))

function deleteProduct(id){
    socket.emit("deleteProduct", id)
}