
// ========================================
// FISHING FOR MEMORIES - GAME SCRIPT
// ========================================

// Find the fish and game elements.
const fishTargets = Array.from(
    document.querySelectorAll(".fish-target")
);

const fishButton = document.getElementById("fishButton");
const message = document.getElementById("message");
const counter = document.getElementById("counter");
const doorMessage = document.getElementById("doorMessage");
const museumDoor = document.getElementById("museumDoor");

const totalFish = fishTargets.length;

// Start every page visit with no fish caught.
let caughtFish = [];

// Make sure all fish start visible.
fishTargets.forEach(fish => {
    fish.classList.remove("caught");
    fish.disabled = false;
    fish.removeAttribute("style");
});

// Update the counter and museum door.
function updateGame() {

    counter.textContent =
        `${caughtFish.length}/${totalFish} fish collected`;

    if (caughtFish.length === totalFish) {

        message.textContent =
            "All five fish have been collected. The museum awaits!";

        doorMessage.textContent =
            "You found every fish. The museum is open!";

        museumDoor.textContent = "ENTER THE MUSEUM";

        museumDoor.classList.remove("locked");
        museumDoor.classList.add("unlocked");

        museumDoor.setAttribute("aria-disabled", "false");

    } else {

        doorMessage.textContent = "The door is locked.";

        museumDoor.textContent = "LOCKED";

        museumDoor.classList.remove("unlocked");
        museumDoor.classList.add("locked");

        museumDoor.setAttribute("aria-disabled", "true");
    }
}

// Catch a fish and hide it.
function catchFish(index) {

    if (caughtFish.includes(index)) {
        return;
    }

    caughtFish.push(index);

    const fish = fishTargets[index];

    fish.classList.add("caught");
    fish.disabled = true;

    message.textContent = "You caught a memory fish!";

    updateGame();
}

// Cast the fishing line.
fishButton.addEventListener("click", function () {

    const remainingFish = fishTargets
        .map((fish, index) => index)
        .filter(index => !caughtFish.includes(index));

    if (remainingFish.length === 0) {
        message.textContent =
            "All five fish have been collected. The museum awaits!";
        return;
    }

    const randomPosition = Math.floor(
        Math.random() * remainingFish.length
    );

    const chosenIndex = remainingFish[randomPosition];

    catchFish(chosenIndex);
});

// Allow visitors to click individual fish.
fishTargets.forEach((fish, index) => {

    fish.addEventListener("click", function () {
        catchFish(index);
    });

});

// Keep the museum locked until all fish are caught.
museumDoor.addEventListener("click", function (event) {

    if (caughtFish.length < totalFish) {
        event.preventDefault();

        message.textContent =
            "The museum is still locked. Catch all five fish first.";
    }

});

// Start the game.
updateGame();
