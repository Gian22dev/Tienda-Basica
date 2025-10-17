const shop = document.getElementById("shop")
const cart = document.getElementById("cart")
const total = document.getElementById("total")
total.textContent = 0

let inCartList = []
const shopItems = [
    {name: "Pizza", price: 6000},
    {name: "Empanada", price: 3500},
    {name: "Dedito", price: 3000},
    {name: "Hamberguer", price: 5000},
    {name: "CocaCola", price: 2500},
    {name: "Pepsi", price: 2000},
]

shopItems.forEach((n) => {
    let item = document.createElement("div")
    item.className = "item"

    let rightPart = document.createElement("div")
    rightPart.className = "rightPart"
    
    let leftPart = document.createElement("div")
    leftPart.className = "leftPart"
    
    let itemName = document.createElement("p")
    itemName.textContent = n.name
    leftPart.appendChild(itemName)
    let itemPrice = document.createElement("p")
    itemPrice.textContent = `$${n.price}`
    itemPrice.className = "price"
    leftPart.appendChild(itemPrice)
    
    let addButton = document.createElement("button")
    addButton.className = "addButton"
    let buttonImg = document.createElement("img")
    buttonImg.src = "./cart-plus.png"
    addButton.onclick = () => {
        addToCart(n)
    }
    addButton.appendChild(buttonImg)
    rightPart.appendChild(addButton)
    item.appendChild(leftPart)
    item.appendChild(rightPart)
    shop.appendChild(item)
})

function addToCart(n){
    inCartList.push(n)
    if(inCartList.filter(x => x === n).length > 1){
        update(n)
    } else {
        let cartItem = document.createElement("div")
        cartItem.className = "cartItem"
        cartItem.id = `${cartItem.className}${n.name}`

        let cartItemLeftPart = document.createElement("div")
        cartItemLeftPart.className = "cartItemLeftPart"

        let cartItemRightPart = document.createElement("div")
        cartItemRightPart.className = "cartItemRightPart"

        let cartItemName = document.createElement("p")
        cartItemName.textContent = `(1) ${n.name}`
        cartItemName.id = n.name
        cartItemLeftPart.appendChild(cartItemName)
        let cartItemPrice = document.createElement("p")
        cartItemPrice.className = "cartItemPrice"
        cartItemPrice.textContent = `$${n.price}`
        cartItemLeftPart.appendChild(cartItemPrice)

        let trashButton = document.createElement("button")
        trashButton.className = "trashButton"
        let trashImg = document.createElement("img")
        trashImg.src = "./trash.png"
        trashButton.onclick = () => {
            inCartList.splice((inCartList.indexOf(n)), 1)
            update(n)
        }
        trashButton.appendChild(trashImg)
        cartItemRightPart.appendChild(trashButton)
        cartItem.appendChild(cartItemLeftPart)
        cartItem.appendChild(cartItemRightPart)
        cart.appendChild(cartItem)
        update(n)
    }
}

function update(n){
    if(inCartList.filter(x => x === n).length > 0){
        document.getElementById(n.name).textContent = `(${inCartList.filter(x => x === n).length}) ${n.name}`
    } else {
        document.getElementById(`cartItem${n.name}`).remove()
    }
    let totalText = 0
    for(i = 0; i < inCartList.length; i++){
        totalText += Number(inCartList[i].price)
    } 
    total.textContent = totalText
}