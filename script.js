const dropButton = document.querySelector(".tab-menu-container");
const dropList = document.querySelector(".tab-list");
const dropItems = document.querySelectorAll(".tab-item");
const dropCrosses = document.querySelectorAll(".tab-cross");

dropButton.addEventListener("click", () => {
    dropList.classList.toggle("active");
})

for (let item of dropItems) {
    item.addEventListener("click", () => {
        for (const existingItem of dropItems) {
            existingItem.classList.remove("active");
            existingItem.querySelector(".tab-cross").classList.remove("active");
        }
        dropButton.querySelector(".tab-text").textContent = item.querySelector(".tab-text").textContent;
        item.querySelector(".tab-cross").classList.toggle("active");
    })
}