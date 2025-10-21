
const images = [
  './assets/image-content/hellokittysprite1.png',
  './assets/image-content/hellokittysprite2.png',
  './assets/image-content/hellokittysprite1.png',
  './assets/image-content/hellokittysprite2.png',
  './assets/image-content/hellokittysprite3.png',
];


const loveImages = [
  './assets/love-content/loveicon1.png',
  './assets/love-content/loveicon2.png',
  './assets/love-content/loveicon3.png',
  './assets/love-content/loveicon4.png',
  './assets/love-content/loveicon5.png',
];
//html
const imageContent = document.querySelector('.image-content');
const loveContent = document.querySelector('.love-content');
const mainButton = document.getElementById('main-button');
const retryButton = document.getElementById('retry-button');
const finalMessage = document.querySelector('.final-message');

const shrinkBtn = document.getElementById('shrink-btn');
const closeBtn = document.getElementById('close-btn');
const container = document.querySelector('.container');

const restoreBtn = document.getElementById('restore-btn');


let currentIndex = 0;


function updateImage() {
  imageContent.style.opacity = 0;
  loveContent.style.opacity = 0;


  const img = new Image();
  img.src = images[currentIndex];
  img.onload = () => {
    imageContent.style.backgroundImage = `url('${images[currentIndex]}')`;
    imageContent.style.opacity = 1;
  };

  const icon = new Image();
  icon.src = loveImages[currentIndex];
  icon.onload = () => {
    loveContent.style.backgroundImage = `url('${loveImages[currentIndex]}')`;
    loveContent.style.opacity = 1;
  };
}


updateImage();


mainButton.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < images.length) {
    updateImage();
  }

  if (currentIndex === images.length) {
    mainButton.style.display = 'none';
    finalMessage.style.display = 'block';
    retryButton.style.display = 'flex';
  }
});

retryButton.addEventListener('click', () => {
  imageContent.style.opacity = 0;
  loveContent.style.opacity = 0;

  setTimeout(() => {
    currentIndex = 0;
    updateImage();
    retryButton.style.display = 'none';
    finalMessage.style.display = 'none';
    mainButton.style.display = 'flex';
  }, 300);
});
// ✨ Shrink / minimize the window
shrinkBtn.addEventListener('click', () => {
  container.style.transform = 'scale(0.1)';
  container.style.opacity = '0';
  container.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
  setTimeout(() => {
    container.style.display = 'none';
    restoreBtn.style.display = 'flex';  // show the Restore button
  }, 300);
});
// ✨ Close the window
closeBtn.addEventListener('click', () => {
  container.style.opacity = '0';
  container.style.transition = 'opacity 0.3s ease';
  
  setTimeout(() => {
    container.style.display = 'none';
    restoreBtn.style.display = 'flex'; // show restore

    // 👇 RESET IMAGES WHEN CLOSING
    currentIndex = 0;
    updateImage();
    mainButton.style.display = 'flex';
    finalMessage.style.display = 'none';
    retryButton.style.display = 'none';
  }, 300);
});

// 🪄 Restore the window
restoreBtn.addEventListener('click', () => {
  container.style.display = 'flex';
  container.style.opacity = '1';
  container.style.transform = 'scale(1)';
  restoreBtn.style.display = 'none';    // hide the Restore button again
});