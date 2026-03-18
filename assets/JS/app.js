let cl = console.log;

let recipeContainer = document.getElementById('recipeContainer')
let recipeForm = document.getElementById('recipeForm')
let namecontrol = document.getElementById('name')
let cuisine = document.getElementById('cuisine')
let difficulty = document.getElementById('difficulty')
let calories = document.getElementById('calories')
let image = document.getElementById('image')
let ingredients = document.getElementById('ingredients')
let instructions = document.getElementById('instructions')
let btnsubmit = document.getElementById('btnsubmit')
let btnupdate = document.getElementById('btnupdate')
let spinner = document.getElementById('spinner')

let base_url = `https://dummyjson.com`
let Post_url = `${base_url}/recipes`

function togglespinner() {
    spinner.classList.toggle('d-none')
}

function snakbar(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer:2500
    });
}

function fetchdata() {
    togglespinner()
    fetch(Post_url, {
        method: 'GET',
        body: null,
        headers: {
            auth: 'token in ls'
        }
    })
        .then((res) => {
            if (res.ok) {
                return res.json()
            }
        })
        .then((data) => {
            cl(data)
            createcarts(data.recipes)
        })
        .catch((err) => {
            cl(err)
            snakbar(`somethig went wrong...`, 'error')
        })
        .finally(() => {
            togglespinner()
        })
}

fetchdata()

function createcarts(arr) {
    let result = ``

    arr.forEach((ele) => {
        result += `
            <div class="col-md-4 mt-4" id = "${ele.id}">
                <div class="card h-100">
                    <div class="card-header">
                        <img src="${ele.image}" class="card-img-top">
                    </div>
                    <div class="card-body">
                        <h5>${ele.name}</h5>
                        <p><b>Cuisine:</b> ${ele.cuisine}</p>
                        <p><b>Difficulty:</b> ${ele.difficulty}</p>
                        <p><b>Calories:</b> ${ele.caloriesPerServing}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-warning btn-sm" onclick="onEdit(this)">
                            Edit
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">
                            Delete
                        </button>
                        </div>
                    </div>
                </div>
            </div>
        `
    })

    recipeContainer.innerHTML = result;
}

//create
function onsubmitform(eve) {
    eve.preventDefault()

    let obj = {
        name: namecontrol.value,
        ingredients: [
            ingredients.value
        ],
        instructions: [
            instructions.value
        ],
        prepTimeMinutes: 20,
        cookTimeMinutes: 15,
        servings: 4,
        difficulty: difficulty.value,
        cuisine: cuisine.value,
        caloriesPerServing: calories.value,
        tags: [
            "Pizza",
            "Italian"
        ],
        userId: 166,
        image: image.value,
        rating: 4.6,
        reviewCount: 98,
        mealType: [
            "Dinner"
        ]
    }

    togglespinner()
    fetch(`${Post_url}/add`, {
        method: 'POST',
        body: JSON.stringify(obj),
        headers: {
            "auth": 'token from local storage'
        }
    })
        .then((res) => {
            if (res.ok) {
                return res.json()
            }
        })
        .then((data) => {
            recipeForm.reset()
            let div = document.createElement('div')
            div.id = data.id
            div.className = `col-md-4 mt-4`
            div.innerHTML = `
                <div class="card h-100">
                    <div class="card-header">
                        <img src="${obj.image}" class="card-img-top">
                    </div>
                    <div class="card-body">
                        <h5>${obj.name}</h5>
                        <p><b>Cuisine:</b> ${obj.cuisine}</p>
                        <p><b>Difficulty:</b> ${obj.difficulty}</p>
                        <p><b>Calories:</b> ${obj.caloriesPerServing}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-warning btn-sm" onclick="onEdit(this)">
                            Edit
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">
                            Delete
                        </button>
                        </div>
                    </div>
                </div>
        `

            recipeContainer.prepend(div)
            snakbar(`The recipe is Added Successfully`, 'success')
        })
        .catch((err) => {
            cl(err)
            snakbar(`somethig went wrong...`, 'error')
        })
        .finally(() => {
            togglespinner()
        })
}

//remove
function onRemove(eve) {
    let remove_id = eve.closest('.col-md-4').id
    let remove_url = `${Post_url}/${remove_id}`

    Swal.fire({
        title: "Do you want to remove this recipe",
        showCancelButton: true,
        confirmButtonText: "Remove",
    }).then((result) => {
        if (result.isConfirmed) {
            togglespinner()
            fetch(remove_url, {
                method: 'DELETE',
                body: null,
                headers: {
                    auth: 'token in ls'
                }
            })
                .then((res) => {
                    if (res.ok) {
                        return res.json()
                    }
                })
                .then((data) => {
                    eve.closest('.col-md-4').remove()
                    snakbar(`The recipe is Removed Successfully`, 'success')
                })
                .catch((err) => {
                    cl(err)
                    snakbar(`somethig went wrong...`, 'error')
                })
                .finally(() => {
                    togglespinner()
                })
        }
    });
}

//edit
function onEdit(eve) {
    let edit_id = eve.closest('.col-md-4').id
    localStorage.setItem('edit_id', edit_id)
    let edit_url = `${Post_url}/${edit_id}`

    togglespinner()
    fetch(edit_url, {
        method: 'GET',
        body: null,
        headers: {
            auth: 'token from ls'
        }
    })
        .then((res) => {
            if (res.ok) {
                return res.json()
            }
        })
        .then((data) => {
            namecontrol.value = data.name
            cuisine.value = data.cuisine
            difficulty.value = data.difficulty
            calories.value = data.caloriesPerServing
            image.value = data.image
            ingredients.value = data.ingredients
            instructions.value = data.instructions

            btnsubmit.classList.add('d-none')
            btnupdate.classList.remove('d-none')

            snakbar(`The data is patched Successfully`, 'success')
        })
        .catch((err) => {
            cl(err)
            snakbar(`somethig went wrong...`, 'error')
        })
        .finally(() => {
            togglespinner()
        })
}

//update
function onsubmitrec(eve) {
    let update_id = localStorage.getItem('edit_id')
    localStorage.removeItem('edit_id')
    let update_url = `${Post_url}/${update_id}`

    let updated_obj = {
        name: namecontrol.value,
        ingredients: [
            ingredients.value
        ],
        instructions: [
            instructions.value
        ],
        prepTimeMinutes: 20,
        cookTimeMinutes: 15,
        servings: 4,
        difficulty: difficulty.value,
        cuisine: cuisine.value,
        caloriesPerServing: calories.value,
        tags: [
            "Pizza",
            "Italian"
        ],
        userId: 166,
        image: image.value,
        rating: 4.6,
        reviewCount: 98,
        mealType: [
            "Dinner"
        ]
    }

    togglespinner()
    fetch(update_url, {
        method: 'PATCH',
        body: JSON.stringify(updated_obj),
        headers: {
            auth: 'token in ls'
        }
    })
        .then((res) => {
            if (res.ok) {
                return res.json()
            }
        })
        .then((data) => {
            recipeForm.reset()
            let div = document.getElementById(update_id)
            div.innerHTML = `
            <div class="card">
                    <div class="card-header">
                        <img src="${updated_obj.image}" class="card-img-top">
                    </div>
                    <div class="card-body">
                        <h5>${updated_obj.name}</h5>
                        <p><b>Cuisine:</b> ${updated_obj.cuisine}</p>
                        <p><b>Difficulty:</b> ${updated_obj.difficulty}</p>
                        <p><b>Calories:</b> ${updated_obj.caloriesPerServing}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-warning btn-sm" onclick="onEdit(this)">
                            Edit
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">
                            Delete
                        </button>
                        </div>
                    </div>
                </div>
        `

            btnsubmit.classList.add('d-none')
            btnupdate.classList.remove('d-none')
            snakbar(`The recipe is Updated Successfully`, 'success')
        })
        .catch((err) => {
            cl(err)
            snakbar(`somethig went wrong...`, 'error')
        })
        .finally(() => {
            togglespinner()
        })
}



recipeForm.addEventListener('submit', onsubmitform)
btnupdate.addEventListener('click', onsubmitrec)

