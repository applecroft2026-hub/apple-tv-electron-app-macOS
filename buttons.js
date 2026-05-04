const { ipcRenderer } = require('electron');

document.querySelector('.close').addEventListener('click', () => {
  ipcRenderer.send('window-action', 'close');
});
document.querySelector('.minimize').addEventListener('click', () => {
  ipcRenderer.send('window-action', 'minimize');
});
document.querySelector('.maximize').addEventListener('click', () => {
  ipcRenderer.send('window-action', 'maximize');
});
