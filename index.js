const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
const PORT =  3000

app.use(express.json())

let products = []

app.post('/api/create-product', (req, res) => {
    try {
        const product = { id: Date.now(), ...req.body }
        products.push(product)
        res.status(201).json(product)
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
})

app.get('/api/get-products', (re, res) => {

    res.status(200).json(products)

})
app.get('/api/get-product/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id)

    if (!product) {
        return res.status(404).json({ message: "Product not found" })
    }

    res.status(200).json(product)
}
)

app.put('/api/update-products/:id',(req,res)=>{

    const index = products.findIndex(p=>p.id == req.params.id)

    if(index !== -1){
        products[index] = {id:products[index].id,...req.body}
        return res.status(200).json(products[index])
    }
    else{
        res.status(404).json({message:"Product not found"})
    }

})
app.delete('/api/delete-product/:id',(req,res)=>{
    products = products.filter(p=>p.id != req.params.id)
    res.status(204).send()
})

app.listen(PORT=>{
    console.log(`Server running on port ${PORT}`)
})