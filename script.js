const container = document.querySelector('.image-wrapper');
const imageMain = document.querySelector('.image-main');

container.addEventListener('mousemove', onMouseMove);

function onMouseMove(e) {
  const offsetX = e.offsetX;
  const offsetY = e.offsetY;

  imageMain.style.setProperty('--x', `${offsetX}px`);
  imageMain.style.setProperty('--y', `${offsetY}px`);
}
