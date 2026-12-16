// Videos for the LEFT side
const leftVideos = [
  "Images/Coco_ColoringApp.mp4",
  "Images/Hackaton.mp4"
];

// Videos for the RIGHT side
const rightVideos = [
  "Images/CraftingV1.mp4",
  "Images/HauntedCaravanV2.mp4"
];

// This function makes one video element play through a list, forever
function setupVideoPlayer(videoElement, videoList) {
  let currentIndex = 0;

  function playVideo() {
    videoElement.src = videoList[currentIndex];
    videoElement.play().catch(() => {});
  }

  videoElement.addEventListener("ended", () => {
    currentIndex = (currentIndex + 1) % videoList.length;
    playVideo();
  });

  playVideo();
}

// Connect each video element to its own list
setupVideoPlayer(document.getElementById("leftVideo"), leftVideos);
setupVideoPlayer(document.getElementById("rightVideo"), rightVideos);