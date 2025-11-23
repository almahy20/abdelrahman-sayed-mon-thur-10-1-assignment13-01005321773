let displayimg = document.querySelector("#display");
let side = document.querySelector("#side");
let nav = document.querySelector("#nav");
let loader = document.querySelector("#loader");
let lear2 = document.querySelector(".lear-2");
let display_wasf = document.querySelector("#display-wasf");
let inp_1 = document.querySelector("#inp-1");
let inp_2 = document.querySelector("#inp-2");

async function apis() {
  try {
    let foodeapis = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=`
    );
    let res = await foodeapis.json();

    displaycol = {
      meals: res.meals,
      strMeal: res.strMeal,
    };
    console.log(res);
    function search_1() {
      let term = inp_1.value;
      cartona = ``;

      for (let i = 0; i < arrproduct.length; i++) {
        if (arrproduct[i].code.toLowerCase().includes(term.toLowerCase())) {
          cartona += createCols(i);
        }
        displayimg.innerHTML += cartona;
      }
    }
    search_1();
    display();
  } catch (error) {
  } finally {
    // loader.classList.add("d-none");
    lear2.classList.add("d-none");
  }
}
apis();

function display() {
  cartona = ``;
  for (let i = 0; i < displaycol.meals.length; i++) {
    cartona += `
        <div class="col-md-3 col-sm-6 gy-4 ">
<a href="./bags/wasf.html">

      <div class="img">
        <img src="${displaycol.meals[i].strMealThumb}" class="rounded rounded-2"  alt="" />
        <div class="lear">
          <h3 class="text-center">${displaycol.meals[i].strMeal}</h3>
        </div>
      </div>
</a>

    </div>

        `;
  }

  displayimg.innerHTML += cartona;
}

side.addEventListener("click", function () {
  side.classList.toggle("fa-bars");
  side.classList.add("fa-x");
  nav.classList.toggle("left");
});

async function search_1() {
  displayimg.innerHTML = "";
  let term = inp_1.value.trim();
  console.log(term);

  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`
  );
  let res = await api.json();

  let meals = res.meals;

  let out = "<div class='row'>";

  meals.forEach((meal) => {
    out += `

        <div class="col-md-3 col-sm-6 gy-4 ">

      <div class="img" onclick="wasf2('${meal.idMeal}')">
        <img src="${meal.strMealThumb}" class="rounded rounded-2"  alt="" />
        <div class="lear">
          <h3 class="text-center">${meal.strMeal}</h3>
        </div>
      </div>

    </div>
    `;
  });

  out += "</div>";
  displayimg.innerHTML = out;
}

async function search_2() {
  displayimg.innerHTML = "";
  let term_1 = inp_2.value.trim();
  console.log(term_1);

  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${term_1}`
  );
  let res = await api.json();

  let meals = res.meals;

  let out = "<div class='row'>";

  meals.forEach((meal) => {
    out += `



        <div class="col-md-3 col-sm-6 gy-4 ">

      <div class="img" onclick="wasf2('${meal.idMeal}')">
        <img src="${meal.strMealThumb}" class="rounded rounded-2"  alt="" />
        <div class="lear">
          <h3 class="text-center">${meal.strMeal}</h3>
        </div>
      </div>

    </div>
    `;
  });

  out += "</div>";
  displayimg.innerHTML = out;
}

async function wasf2(ingName) {
  displayimg.innerHTML = "";

  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingName}`
  );
  let res = await api.json();

  let meals = res.meals;

  let out = "<div class='row'>";

  meals.forEach((meal) => {
    out += `



        <div class="col-md-3 col-sm-6 gy-4 ">

      <div class="img" onclick="wasf2('${meal.idMeal}')">
        <img src="${meal.strMealThumb}" class="rounded rounded-2 "  alt="" />
        <div class="lear">
          <h3 class="text-center">${meal.strMeal}</h3>
        </div>
      </div>

    </div>
    `;
  });

  out += "</div>";
  displayimg.innerHTML = out;
}
async function wasf2(id) {
  displayimg.innerHTML = "";
  console.log(id);

  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  let res = await api.json();
  let meal = res.meals[0];

  // for (let i = 0; i <= 20; i++) {
  //   let lest = ``;
  //   let ing = `strIngredient${i}`;
  //   let meas = `strMeasure${i}`;
  //   lest+=`
  //   ${ing} ${meas}
  //   `
  // }

  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    let ingredient = (
      meal[`strMeasure${i}`] +
      " " +
      meal[`strIngredient${i}`]
    ).trim();
    if (ingredient) {
      ingredients += `<li class="alert alert-info m-2 p-1">${ingredient}</li>`;
    }
  }

  let cartona2 = `
    <div class="col-12 d-flex text-light">
    <div>
      <img src="${meal.strMealThumb}" width="300" class=" pe-4 rounded-3 mb-3 mt-3">
      <h1>${meal.strMeal}</h1>
      </div>
          <div>

      <p class="mt-4"><strong>Instructions:</strong> ${meal.strInstructions}</p>

      <h3 class="mt-4">Ingredients</h3>
      <ul class=" d-flex flex-wrap">
      ${ingredients}
      </ul>

      <a href="${meal.strSource}" target="_blank" class="btn btn-success mt-4">source</a>
      <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger mt-4">Watch on YouTube</a>
    </div>

    </div>
  `;

  displayimg.innerHTML = cartona2;
}
