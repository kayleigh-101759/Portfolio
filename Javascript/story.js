document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".Spotlight").forEach((project) => {

    const buttons = project.querySelectorAll(".StoryButtons button");
    const texts = project.querySelectorAll(".StoryText");
    const mediaItems = project.querySelectorAll(".MediaItem");
    const prevButton = project.querySelector(".MediaPrev");
    const nextButton = project.querySelector(".MediaNext");

    let currentItem = 0; // which image/video is showing

    // Shows only the current image/video
    function showMedia() {
      mediaItems.forEach((item, index) => {
        if (item.tagName === "VIDEO") item.pause(); // stop videos that get hidden
        item.classList.toggle("active", index === currentItem);
      });
    }

    // Story buttons: change the text AND jump to the matching image/video
    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        texts.forEach((t) => t.classList.remove("active"));

        button.classList.add("active");
        texts[index].classList.add("active");

        if (index < mediaItems.length) { // only if there is a matching item
          currentItem = index;
          showMedia();
        }
      });
    });

    // Arrows: go through all images/videos
    if (nextButton) {
      nextButton.addEventListener("click", () => {
        currentItem = (currentItem + 1) % mediaItems.length;
        showMedia();
      });
    }

    if (prevButton) {
      prevButton.addEventListener("click", () => {
        currentItem = (currentItem - 1 + mediaItems.length) % mediaItems.length;
        showMedia();
      });
    }

    // Hide the arrows if there is only 1 (or 0) image/video
    if (mediaItems.length <= 1) {
      if (prevButton) prevButton.style.display = "none";
      if (nextButton) nextButton.style.display = "none";
    }
  });
});