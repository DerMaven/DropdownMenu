const dropButton = document.querySelector(".tab-menu-container");
const dropList = document.querySelector(".tab-list");
const dropItems = document.querySelectorAll(".tabs-item");
const dropCrosses = document.querySelectorAll(".tab-crosses");

dropButton.addEventListener("click", () => {
    dropList.classList.toggle("active");
})

for (let item of dropItems) {
    item.addEventListener("click", () => {
        for (const existingItem of dropItems) {
            if (existingItem.classList.contains("active")) {
                existingItem.classList.remove("active");
            }
        }
        dropButton.textContent = item.textContent;
    })
}