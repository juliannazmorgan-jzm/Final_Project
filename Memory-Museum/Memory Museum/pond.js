
// ========================================
// MEMORY POND - MEMORY DISPLAY SCRIPT
// ========================================

// Find the memory collection on the current page.
const memoryGrid = document.getElementById("memoryGrid");

// Identify which life stage this page displays.
const currentPond = document.body.dataset.pond;

// Get the memories for this life stage.
const currentMemories = memories[currentPond];

// Display the memories.
if (memoryGrid && currentMemories) {

    currentMemories.forEach(memory => {

        // Create a memory card.
        const memoryCard = document.createElement("article");
        memoryCard.classList.add("memory-card");

        // Create the memory photo.
        const memoryImage = document.createElement("img");
        memoryImage.src = `images/${memory.image}`;
        memoryImage.alt = memory.title;
        memoryImage.classList.add("memory-photo");

        // Create the memory title.
        const memoryTitle = document.createElement("h3");
        memoryTitle.textContent = memory.title;

        // Create the description.
        const memoryDescription = document.createElement("p");
        memoryDescription.textContent = memory.description;

        // Put the photo, title, and description into the card.
        memoryCard.appendChild(memoryImage);
        memoryCard.appendChild(memoryTitle);
        memoryCard.appendChild(memoryDescription);

        // Add the card to the memory collection.
        memoryGrid.appendChild(memoryCard);

    });

}
