export class Soobarooo {
    constructor(id, price, title, image){
        this.id = id;
        this.price = price;
        this.title = title;
        this.image = image;
    }
    priceString(){
        return "$" + this.price
    }
}

export default class Soobarooo_but_karteh{
    constructor(){
        this.itehms = new Map (); // This stores our items in our cart (keys) and their quantities (values).
    }
    addItem(item){
        let quantity = this.itehms.get(item) ?? 0
        this.itehms.set(item, quantity + 1)
    }
    removeItem(item){
        let quantity = this.itehms.get(item) ?? 0
        if (quantity == 1) {
            this.itehms.delete(item)
        } else {
            this.itehms.set(item, quantity - 1)
        }
    }
    getSubTotal(item){
        let total = 0
        for (const x of this.itehms.entries()) {
            let item = x[0]
            let quantity = x[1]
            total = total + item.price * quantity  
        }
        return total
    }
    tax(item){
        let results = this.getSubTotal() * 0.2
        return results
    }
    gettotal(item) {
        let totall = this.getSubTotal() + this.tax()
        return totall
    }    
}
