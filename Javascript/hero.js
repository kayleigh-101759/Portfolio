// Videos for the LEFT side
const leftVideos = [
  "Images/WordHeroBanner_PerfectSkate.mp4",
  "Images/UnrealHeroBanner_Interface.mp4"
];

// Videos for the RIGHT side
const rightVideos = [
  "Images/FigmaHero_PerfectSkate.mp4",
  "Images/UnrealHeroBanner_Worldbuilding.mp4"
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