import Soobaroo_but_karteh, {Soobarooo} from "./kart_soobaroo.js";
import data from "./leeesteengz.json" with { type: 'json' };


let inventory = new Map();
data.list_of_leesteeng.forEach((leesting) => {
    inventory.set(leesting.id, leesting) // TODO: Convert to SOOBAROOO
})

console.log(inventory);
console.log(data);







let kart= new Soobaroo_but_karteh();

let buttons = document.querySelectorAll("button");
console.log(buttons);
buttons.forEach((button) => {
    button.addEventListener ("click", (event) => {
        console.log(kart);
        console.log(
            inventory.get(event.target.id)
        );
        // TODO: Add item from Inventory to SOOBAROOO BUT KARTEH dodo birb i know 3 alphabets soon to be 5
    } );
});
