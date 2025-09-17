import createItem from "./services/item.js"
import * as cartService from "./services/cart.js"

const carrinho =  []
const myWishList = []

console.log("Bem Vindo ao carrinho da shopee")

const item1 = await createItem("hotwheeks ferrari", 20.99,1)
const item2 = await createItem("hotwheels lamborghini", 39.99, 3)

await cartService.addItem(carrinho, item1)
await cartService.addItem(carrinho, item2)

await cartService.removeItem(carrinho,item2)

await cartService.displaycart(carrinho)

await cartService.deleteItem(carrinho, item2.name)
await cartService.deleteItem(carrinho, item1.name)


await cartService.calculateTotal(carrinho)