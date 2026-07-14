/*=========================================
        FLAVORFORGE
        script.js (Part 1)
=========================================*/

// ==========================
// DOM ELEMENTS
// ==========================

const recipeContainer = document.getElementById("recipeContainer");
const searchInput = document.getElementById("search");
const chips = document.querySelectorAll(".chips button");

const loader = document.getElementById("loader");
const topBtn = document.getElementById("topBtn");

let recipes = [];
let filteredRecipes = [];


// ==========================
// LOADING SCREEN
// ==========================

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hide-loader");

    },1200);

});


// ==========================
// FETCH RECIPES
// ==========================

async function loadRecipes(){

    try{

        const response = await fetch("recipes.json");

        if(!response.ok){

            throw new Error("Unable to load recipes.");

        }

        recipes = await response.json();

        filteredRecipes = [...recipes];

        displayRecipes(filteredRecipes);

    }

    catch(error){

        recipeContainer.innerHTML =

        `
        <h2 style="text-align:center">
            ${error.message}
        </h2>
        `;

    }

}

loadRecipes();


// ==========================
// DISPLAY RECIPES
// ==========================

function displayRecipes(data){

    recipeContainer.innerHTML = "";

    if(data.length===0){

        recipeContainer.innerHTML=

        `
        <h2 style="text-align:center">

        No Recipes Found 🍽

        </h2>
        `;

        return;

    }

    data.forEach(recipe=>{

        recipeContainer.innerHTML +=

        `

        <div class="recipe-card reveal">

            <span class="badge">

            ${recipe.category}

            </span>

            <img src="${recipe.image}">

            <div class="favorite"

            data-id="${recipe.id}">

            ❤

            </div>

            <div class="recipe-info">

                <h3>

                ${recipe.name}

                </h3>

                <div class="recipe-meta">

                    <span>

                    ⏱ ${recipe.time}

                    </span>

                    <span>

                    🔥 ${recipe.calories}

                    </span>

                </div>

                <div class="rating">

                ⭐⭐⭐⭐⭐

                </div>

                <p>

                ${recipe.description}

                </p>

                <button

                class="viewBtn"

                data-id="${recipe.id}"

                >

                View Recipe →

                </button>

            </div>

        </div>

        `;

    });

    activateReveal();

}


// ==========================
// SEARCH
// ==========================

searchInput.addEventListener("input",()=>{

    const value=

    searchInput.value.toLowerCase();

    filteredRecipes=

    recipes.filter(recipe=>

        recipe.name

        .toLowerCase()

        .includes(value)

    );

    displayRecipes(filteredRecipes);

});


// ==========================
// CATEGORY FILTER
// ==========================

chips.forEach(button=>{

button.addEventListener("click",()=>{

chips.forEach(btn=>

btn.classList.remove("active"));

button.classList.add("active");

const category=

button.textContent.trim();

if(category==="🍳 Breakfast"){

displayRecipes(

recipes.filter(r=>

r.category==="Breakfast")

);

return;

}

if(category==="🍕 Italian"){

displayRecipes(

recipes.filter(r=>

r.category==="Italian")

);

return;

}

if(category==="🍛 Indian"){

displayRecipes(

recipes.filter(r=>

r.category==="Indian")

);

return;

}

if(category==="🥗 Healthy"){

displayRecipes(

recipes.filter(r=>

r.category==="Healthy")

);

return;

}

if(category==="🍰 Dessert"){

displayRecipes(

recipes.filter(r=>

r.category==="Dessert")

);

return;

}

if(category==="🍜 Chinese"){

displayRecipes(

recipes.filter(r=>

r.category==="Chinese")

);

return;

}

if(category==="🌮 Mexican"){

displayRecipes(

recipes.filter(r=>

r.category==="Mexican")

);

return;

}

if(category==="🥤 Drinks"){

displayRecipes(

recipes.filter(r=>

r.category==="Drinks")

);

return;

}

if(category==="🍔 Burgers"){

displayRecipes(

recipes.filter(r=>

r.category==="Burger")

);

return;

}

if(category==="🍣 Japanese"){

displayRecipes(

recipes.filter(r=>

r.category==="Japanese")

);

return;

}

displayRecipes(recipes);

});

});


// ==========================
// TOAST MESSAGE
// ==========================

function showToast(message){

const toast=

document.createElement("div");

toast.className="toast";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},400);

},2500);

}


// ==========================
// SCROLL BUTTON
// ==========================

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="flex";

}

else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ==========================
// REVEAL ANIMATION
// ==========================

function activateReveal(){

const reveals=

document.querySelectorAll(".reveal");

const observer=

new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

});

reveals.forEach(item=>

observer.observe(item));

}
/*=========================================
        script.js (Part 2)
=========================================*/


// ============================
// DOM REFERENCES
// ============================

const modal = document.getElementById("recipeModal");
const modalContent = document.getElementById("recipeDetails");
const closeModal = document.querySelector(".close");

const themeBtn = document.getElementById("themeBtn");

let favourites =
JSON.parse(localStorage.getItem("favorites")) || [];

let recentRecipes =
JSON.parse(localStorage.getItem("recentRecipes")) || [];


// ============================
// EVENT DELEGATION
// ============================

document.addEventListener("click",(e)=>{

    // View Recipe

    if(e.target.classList.contains("viewBtn")){

        const id = Number(e.target.dataset.id);

        openRecipe(id);

    }

    // Favourite

    if(e.target.classList.contains("favorite")){

        const id = Number(e.target.dataset.id);

        toggleFavourite(id);

    }

});


// ============================
// OPEN MODAL
// ============================

function openRecipe(id){

    const recipe = recipes.find(r=>r.id===id);

    if(!recipe) return;

    modal.style.display="flex";

    modalContent.innerHTML=`

        <h2>${recipe.name}</h2>

        <img src="${recipe.image}" alt="${recipe.name}">

        <p>

            ${recipe.description}

        </p>

        <br>

        <h3>Ingredients</h3>

        <ul>

        ${recipe.ingredients
            .map(item=>`<li>${item}</li>`)
            .join("")}

        </ul>

        <br>

        <h3>Instructions</h3>

        <ol>

        ${recipe.steps
            .map(step=>`<li>${step}</li>`)
            .join("")}

        </ol>

        <br>

        <button
        onclick="shareRecipe(${id})"
        class="primary-btn">

        📤 Share Recipe

        </button>

    `;

    addRecent(recipe);

}


// ============================
// CLOSE MODAL
// ============================

closeModal.onclick=()=>{

    modal.style.display="none";

}

window.onclick=(e)=>{

    if(e.target===modal){

        modal.style.display="none";

    }

}


// ============================
// FAVORITES
// ============================

function toggleFavourite(id){

    if(favourites.includes(id)){

        favourites=
        favourites.filter(item=>item!==id);

        showToast("❌ Removed from Favorites");

    }

    else{

        favourites.push(id);

        showToast("❤️ Added to Favorites");

    }

    localStorage.setItem(

        "favorites",

        JSON.stringify(favourites)

    );

}


// ============================
// RECENTLY VIEWED
// ============================

function addRecent(recipe){

    recentRecipes=

    recentRecipes.filter(

    r=>r.id!==recipe.id

    );

    recentRecipes.unshift(recipe);

    if(recentRecipes.length>6){

        recentRecipes.pop();

    }

    localStorage.setItem(

    "recentRecipes",

    JSON.stringify(recentRecipes)

    );

    renderRecent();

}


function renderRecent(){

    const container=

    document.getElementById("recentRecipes");

    if(!container) return;

    container.innerHTML="";

    recentRecipes.forEach(recipe=>{

        container.innerHTML+=`

        <div class="recipe-card">

            <img src="${recipe.image}">

            <div class="recipe-info">

                <h3>

                ${recipe.name}

                </h3>

                <button

                onclick="openRecipe(${recipe.id})">

                View Again

                </button>

            </div>

        </div>

        `;

    });

}

renderRecent();


// ============================
// DARK MODE
// ============================

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML=

    '<i class="fa-solid fa-sun"></i>';

}

themeBtn.onclick=()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML=

        '<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","light");

        themeBtn.innerHTML=

        '<i class="fa-solid fa-moon"></i>';

    }

};


// ============================
// SHARE RECIPE
// ============================

async function shareRecipe(id){

    const recipe=

    recipes.find(r=>r.id===id);

    if(!recipe) return;

    if(navigator.share){

        navigator.share({

            title:recipe.name,

            text:recipe.description,

            url:window.location.href

        });

    }

    else{

        navigator.clipboard.writeText(

            window.location.href

        );

        showToast("📋 Link Copied!");

    }

}


// ============================
// RECIPE OF THE DAY
// ============================

(function(){

    const title=

    document.querySelector(

    ".recipe-day-text h2"

    );

    const image=

    document.querySelector(

    ".recipe-day-image img"

    );

    const desc=

    document.querySelector(

    ".recipe-day-text p"

    );

    if(!title) return;

    setTimeout(()=>{

        const random=

        recipes[Math.floor(

        Math.random()*recipes.length

        )];

        if(!random) return;

        title.textContent=random.name;

        image.src=random.image;

        desc.textContent=random.description;

    },800);

})();
/*=========================================
        script.js (Part 3)
=========================================*/


// ==========================
// WEEKLY MEAL PLANNER
// ==========================

const plannerSelects =
document.querySelectorAll(".planner-card select");

function populatePlanner(){

    plannerSelects.forEach(select=>{

        select.innerHTML="";

        const defaultOption=document.createElement("option");

        defaultOption.textContent="Choose Recipe";

        defaultOption.value="";

        select.appendChild(defaultOption);

        recipes.forEach(recipe=>{

            const option=document.createElement("option");

            option.value=recipe.name;

            option.textContent=recipe.name;

            select.appendChild(option);

        });

    });

}

setTimeout(populatePlanner,800);


const saveMeal=document.getElementById("saveMeal");

saveMeal.addEventListener("click",()=>{

    const meals=[];

    plannerSelects.forEach(select=>{

        meals.push(select.value);

    });

    localStorage.setItem(

        "mealPlan",

        JSON.stringify(meals)

    );

    showToast("📅 Meal Plan Saved");

});


(function(){

const saved=

JSON.parse(localStorage.getItem("mealPlan"));

if(!saved) return;

setTimeout(()=>{

plannerSelects.forEach((select,index)=>{

select.value=saved[index] || "";

});

},1200);

})();



// ==========================
// SHOPPING LIST
// ==========================

const shoppingList =
document.getElementById("shoppingList");

const generateBtn =
document.getElementById("generateList");

generateBtn.addEventListener("click",()=>{

    shoppingList.innerHTML="";

    const ingredients=[];

    plannerSelects.forEach(select=>{

        const recipe=

        recipes.find(r=>r.name===select.value);

        if(recipe){

            ingredients.push(...recipe.ingredients);

        }

    });

    const unique=[...new Set(ingredients)];

    if(unique.length===0){

        showToast("Choose recipes first!");

        return;

    }

    unique.forEach(item=>{

        const li=document.createElement("li");

        li.textContent=item;

        shoppingList.appendChild(li);

    });

    showToast("🛒 Shopping List Ready");

});



// ==========================
// COOKING TIMER
// ==========================

const display =
document.getElementById("display");

const minuteInput =
document.getElementById("minutes");

const startBtn =
document.getElementById("start");

const pauseBtn =
document.getElementById("pause");

const resetBtn =
document.getElementById("reset");

let timer=null;

let seconds=0;


function updateTimer(){

    const min=

    String(Math.floor(seconds/60))

    .padStart(2,"0");

    const sec=

    String(seconds%60)

    .padStart(2,"0");

    display.textContent=`${min}:${sec}`;

}


startBtn.addEventListener("click",()=>{

    if(seconds===0){

        seconds=

        Number(minuteInput.value)*60;

    }

    if(timer) return;

    timer=setInterval(()=>{

        if(seconds>0){

            seconds--;

            updateTimer();

        }

        else{

            clearInterval(timer);

            timer=null;

            showToast("🍽 Time's Up!");

            try{

                new Audio(
                "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
                ).play();

            }catch(e){}

        }

    },1000);

});


pauseBtn.addEventListener("click",()=>{

    clearInterval(timer);

    timer=null;

});


resetBtn.addEventListener("click",()=>{

    clearInterval(timer);

    timer=null;

    seconds=0;

    updateTimer();

    minuteInput.value="";

});

updateTimer();



// ==========================
// VOICE SEARCH
// ==========================

if("webkitSpeechRecognition" in window){

    const recognition=

    new webkitSpeechRecognition();

    recognition.lang="en-US";

    recognition.continuous=false;

    recognition.interimResults=false;

    searchInput.addEventListener("dblclick",()=>{

        showToast("🎤 Listening...");

        recognition.start();

    });

    recognition.onresult=(event)=>{

        const text=

        event.results[0][0].transcript;

        searchInput.value=text;

        searchInput.dispatchEvent(

            new Event("input")

        );

    };

}



// ==========================
// KEYBOARD SHORTCUTS
// ==========================

document.addEventListener("keydown",(e)=>{

    if(e.key==="/"){

        e.preventDefault();

        searchInput.focus();

    }

    if(e.key==="Escape"){

        modal.style.display="none";

    }

    if(e.key==="t"){

        themeBtn.click();

    }

});



// ==========================
// NAVBAR SHADOW
// ==========================

window.addEventListener("scroll",()=>{

    const nav=document.querySelector(".navbar");

    if(window.scrollY>30){

        nav.style.boxShadow=

        "0 10px 35px rgba(0,0,0,.15)";

    }

    else{

        nav.style.boxShadow="none";

    }

});



// ==========================
// SMOOTH BUTTON ANIMATION
// ==========================

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-4px)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0)";

    });

});



// ==========================
// CONSOLE MESSAGE
// ==========================

console.log(
"%c🍽 Welcome to FlavorForge!",
"font-size:24px;color:#ff6b35;font-weight:bold;"
);

console.log(
"%cCrafted with HTML, CSS & JavaScript",
"font-size:16px;color:#444;"
);