POND OF MEMORIES — REBUILT WEBSITE

HOW TO OPEN
1. Extract this ZIP file.
2. Open the extracted "fishing-for-memories-rebuilt" folder in Visual Studio Code.
3. Open index.html and run it with Live Preview.
4. Click CAST YOUR LINE. You can also click a fish directly in the pond to collect it.
5. Collect all five fish to unlock the Elementary School page.
6. Use the navigation links on each life-stage page to visit the other stages.

FILES
- index.html: fishing homepage
- elementary.html, middle.html, high.html, college.html: the four life-stage pages
- style.css: visual design
- script.js: fishing game and museum unlock
- memories.js: all memory titles, descriptions, and image filenames
- pond.js: displays the memories on each page
- images/: all fish and memory photos

HOW TO EDIT A MEMORY
Open memories.js. Each memory has a title, image, and description. Change the text between quotation marks.
The image filename must exactly match a file in the images folder.
To add a memory, copy one memory object inside the appropriate category array and separate objects with commas.

NOTE
The fishing game saves collected fish in this browser's localStorage. If you want to restart the game, open the browser developer console and run:
localStorage.removeItem("memoryFishCaught");
localStorage.removeItem("museumUnlocked");
Then refresh index.html.
