let displayimg = document.querySelector("#display-2");
let side = document.querySelector("#side");
let nav = document.querySelector("#nav");
let lear2 = document.querySelector(".lear-2");
let display_wasf = document.querySelector("#display-wasf");
// let display_2 = document.querySelector("#display-2");

async function apis() {
  try {
    let loader = document.querySelector("#loader");
    let foodeapis = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    let res = await foodeapis.json();
    displaycol = {
      categories: res.categories,
    };

    console.log(displaycol.categories[0]);

    display();
  } catch (error) {
  } finally {
    lear2.classList.add("d-none");
  }
}
apis();
function display() {
  cartona = ``;
  for (let i = 0; i < displaycol.categories.length; i++) {
    cartona += `
        <div class="col-md-3 col-sm-6 gy-4 ">

      <div class="img text-dark" onclick="wasf('${
        displaycol.categories[i].strCategory
      }')">
        <img src="${
          displaycol.categories[i].strCategoryThumb
        }" class="rounded rounded-2"  alt="" />
        <div class="lear px-2">
          <h3 class="text-center">${displaycol.categories[i].strCategory}</h3>
          <p class="text-center">${displaycol.categories[
            i
          ].strCategoryDescription
            .split(" ")
            .splice(0, 10)
            .join(" ")}</p>

        </div>
      </div>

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

async function wasf(strCategory) {
  displayimg.innerHTML = "";
  console.log(strCategory);

  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${strCategory}`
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

  console.log("kjnkjn");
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
