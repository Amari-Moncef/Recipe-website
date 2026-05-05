
const FamilyInput=document.getElementById("familyMembers");
const prep=document.getElementById("prep");
const cook=document.getElementById("cook");
const total=document.getElementById("total");
const price=document.getElementById("price");
const themeBtns = document.querySelectorAll(".theme");
const IngredientsPasta=[
    {name: "Farine (souvent de blé dur)", quantity: 200, unit: "g",price:100},
    {name: "Œufs (selon la recette)", quantity: 2, unit: "units",price:50},
    {name: "Eau", quantity: 100, unit: "ml",price:220},
    {name: "Sel", quantity: 1, unit: "tsp",price:70},
    {name: "Huile d’olive", quantity: 2, unit: "tbsp",price:500},
    {name: "Tomates ou sauce tomate", quantity: 300, unit: "g",price:50},
    {name: "Fromage (parmesan, mozzarella…)", quantity: 100, unit: "g",price:200},
    {name: "Viande ou poulet (optionnel)", quantity: 150, unit: "g",price:600},
    {name: "Légumes (poivrons, champignons, courgettes…)", quantity: 200, unit: "g",price:200},
    {name: "Herbes : origan, basilic", quantity: 1, unit: "tbsp",price:300}
];
const IngredientsPizza = [
    {name: "Pâte à pizza", quantity: 1, unit: "unit", price: 150},
    {name: "Sauce tomate", quantity: 200, unit: "g", price: 50},
    {name: "Fromage (mozzarella)", quantity: 150, unit: "g", price: 250},
    {name: "Huile d’olive", quantity: 1, unit: "tbsp", price: 500},
    {name: "Sel", quantity: 1, unit: "tsp", price: 70},
    {name: "Viandes (jambon, poulet, pepperoni)", quantity: 100, unit: "g", price: 600},
    {name: "Légumes (poivrons, champignons, oignons, olives)", quantity: 150, unit: "g", price: 200},
    {name: "Fromages supplémentaires (chèvre, parmesan)", quantity: 50, unit: "g", price: 200},
    {name: "Herbes (origan, basilic)", quantity: 1, unit: "tsp", price: 300},
    {name: "Autres (thon, œufs, fruits de mer)", quantity: 100, unit: "g", price: 500}
];
if(FamilyInput){
FamilyInput.addEventListener("input",()=>{
    const memebers=FamilyInput.value;
    if(memebers>=0){
        let totalPrice=0;
        const scale=memebers/4;
        const preptime=15*scale;
        const cooktime=10*scale;
        const totaltime=preptime+cooktime;
        prep.textContent=`🍳🍳🍳Prep: ${preptime.toFixed(2)}min`;
        cook.textContent=`🔥🔥🔥Cook: ${cooktime.toFixed(2)}min`;
        total.textContent=`⌛⌛⌛Total: ${totaltime.toFixed(2)}min`;
        IngredientsPasta.forEach((ingredient)=>{
            const quantity=ingredient.quantity*scale;
            const priceBase=ingredient.price*scale;
            totalPrice+=priceBase;
        })
        IngredientsPizza.forEach((ingredient)=>{
            const quantity=ingredient.quantity*scale;
            const priceBase=ingredient.price*scale;
            totalPrice+=priceBase;
        })
        price.textContent=totalPrice.toFixed(2);
    }
})
}
themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        document.body.classList.toggle("light");
        document.body.classList.toggle("dark");
    });
});
const SearchInput=document.querySelector('#Search input');
const recipes=document.querySelectorAll('#Recips>div');
if(SearchInput){
SearchInput.addEventListener('input',()=>{
    let value=SearchInput.value.toLocaleLowerCase();
    recipes.forEach((recipe)=>{
        let title=recipe.querySelector('h1').textContent.toLocaleLowerCase();
        if(title.includes(value)){
            recipe.style.display='block';
        }else{
            recipe.style.display='none';
        }
    })
})
}


