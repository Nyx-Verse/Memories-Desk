
// 1. Grab the glass, objects and stage
const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

// 2. Remember where the glass is
let x = 0;
let y = 0;

// 3. All drawer states
const drawerStates = [
    "open-website",
    "open-drawing",
    "open-map",
    "open-list",
    "open-song"
];

// 4. Listen for keyboard input
document.addEventListener("keydown", function (event) {

    // Ignore keys that aren't arrow keys
    if (!event.key.startsWith("Arrow")) return;

    event.preventDefault();

    // 5. Update the glass position
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // 6. Keep the glass within the desk
    x = Math.max(0, Math.min(x, 600));
    y = Math.max(0, Math.min(y, 300));

    // 7. Move the magnifying glass
    glass.style.left = (x - 10) + "px";
    glass.style.top = (y - 10) + "px";

    // 8. Close all previously opened drawers
    stage.classList.remove(...drawerStates);

    // 9. Reset all candy sizes
    candies.forEach(candy => {
        candy.classList.remove("big");
    });

    // 10. Calculate magnifying glass boundaries
    const glassLeft = x - 10;
    const glassRight = glassLeft + 120;
    const glassTop = y - 10;
    const glassBottom = glassTop + 120;

    // 11. Check every candy for overlap
    for (const candy of candies) {

        const candyLeft = candy.offsetLeft;
        const candyRight = candyLeft + candy.offsetWidth;

        const candyTop = candy.offsetTop;
        const candyBottom = candyTop + candy.offsetHeight;

        const overlapping =
            glassLeft < candyRight &&
            glassRight > candyLeft &&
            glassTop < candyBottom &&
            glassBottom > candyTop;

        if (overlapping) {

            // Magnify the candy
            candy.classList.add("big");

            // Open its matching drawer
            stage.classList.add("open-" + candy.id);

            // Stop after finding the first matching candy
            break;
        }
    }

});