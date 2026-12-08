
const loadBtn = document.getElementById("loadBtn");
const restaurantDetails = document.getElementById("restaurantDetails");

function getFoodEmoji(category) {
    const foodImages = {
        "South Indian": "🥞",
        "North Indian": "🍛",
        "Fast Food": "🍕",
        "Chinese": "🍜",
        "Vegetarian": "🥗"
    };

    return foodImages[category] || "🍲";
}

async function loadRestaurants() {

    try {
        restaurantDetails.innerHTML =
            "<p>Loading restaurants...</p>";

        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Unable to fetch restaurant data");
        }

        const restaurants = await response.json();

        restaurantDetails.innerHTML = "";

        restaurants.forEach(restaurant => {

            const card = document.createElement("div");
            card.className = "restaurant-card";

            const imageBox = document.createElement("div");
            imageBox.className = "image-box";

            const image = document.createElement("img");
            image.src = restaurant.image;
            image.alt = restaurant.name;
            image.className = "restaurant-image";

            const fallback = document.createElement("div");
            fallback.className = "image-fallback";
            fallback.textContent = getFoodEmoji(restaurant.category);
            fallback.style.display = "none";

            image.onerror = function () {
                image.style.display = "none";
                fallback.style.display = "flex";
            };

            imageBox.appendChild(image);
            imageBox.appendChild(fallback);

            const name = document.createElement("h3");
            name.textContent = restaurant.name;

            const category = document.createElement("p");
            category.textContent =
                "Category: " + restaurant.category;

            const location = document.createElement("p");
            location.textContent =
                "Location: " + restaurant.location;

            card.appendChild(imageBox);
            card.appendChild(name);
            card.appendChild(category);
            card.appendChild(location);

            restaurantDetails.appendChild(card);
        });

    } catch (error) {

        restaurantDetails.innerHTML =
            "<p>Unable to load restaurant details. Please try again.</p>";

        console.error(error);
    }
}

loadBtn.addEventListener("click", loadRestaurants);
