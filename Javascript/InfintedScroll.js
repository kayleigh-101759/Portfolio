window.addEventListener("load", () => {
    document.querySelectorAll(".InfiniteScroll").forEach((scroller) => {
        const originals = Array.from(scroller.children);
        if (originals.length === 0) return;

        let sets = 1;          // how many times the images are in the row
        let setWidth = 0;      // width of one full set of images
        let position = 0;      // where the row is now
        let dragging = false;  // are you holding an image?
        let startX = 0;        // where the mouse was when you grabbed
        let startPosition = 0; // where the row was when you grabbed

        // Adds a copy of all your images to the end of the row
        function addCopy() {
            originals.forEach((item) => {
                const copy = item.cloneNode(true);
                copy.setAttribute("aria-hidden", "true");
                scroller.appendChild(copy);
            });
            sets++;
        }

        // Moves the row and keeps the loop going in both directions
        function moveTo(newPosition) {
            if (setWidth <= 0) return;
            position = ((newPosition % setWidth) + setWidth) % setWidth;
            scroller.scrollLeft = position;
        }

        // Makes sure there are enough copies to fill the screen
        function setup() {
            if (sets === 1) addCopy();
            setWidth = scroller.children[originals.length].offsetLeft - originals[0].offsetLeft;
            if (setWidth <= 0) return;

            const needed = Math.ceil(scroller.clientWidth / setWidth) + 1;
            while (sets < needed) addCopy();
            moveTo(position);
        }

        // Grab
        scroller.addEventListener("pointerdown", (event) => {
            if (event.button !== 0) return; // only left mouse button or touch
            dragging = true;
            startX = event.clientX;
            startPosition = position;
            scroller.setPointerCapture(event.pointerId);
            scroller.classList.add("Dragging");
        });

        // Slide left or right
        scroller.addEventListener("pointermove", (event) => {
            if (!dragging) return;
            moveTo(startPosition - (event.clientX - startX));
        });

        // Let go
        function stopDragging() {
            dragging = false;
            scroller.classList.remove("Dragging");
        }
        scroller.addEventListener("pointerup", stopDragging);
        scroller.addEventListener("pointercancel", stopDragging);

        // Stops the browser from dragging the image file itself
        scroller.addEventListener("dragstart", (event) => event.preventDefault());

                setup();

        // Start with the second image in the center
        const second = scroller.children[1];
        const secondLeft = second.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
        moveTo(secondLeft + second.offsetWidth / 2 - scroller.clientWidth / 2);

        window.addEventListener("resize", setup);
    });
});