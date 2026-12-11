import { QUIZ_CONFIG } from './quiz-data.js';

export async function createPostcardPNG() {
  const background = new Image();
  background.src = new URL('./assets/quiz-postcard-warm.webp', import.meta.url).href;
  await background.decode();

  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 800;
  const context = canvas.getContext('2d');
  const center = canvas.width / 2;
  context.drawImage(background, 0, 0, canvas.width, canvas.height);

  context.textAlign = 'center';
  context.fillStyle = '#8e2636';
  context.font = 'bold 57px Georgia, serif';
  context.fillText('С Новым годом!', center, 304);

  context.strokeStyle = '#b78841';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(center - 81, 330);
  context.lineTo(center + 81, 330);
  context.stroke();

  context.fillStyle = '#31483c';
  context.font = '27px Arial, sans-serif';
  const lines = [];
  let line = '';
  for (const word of QUIZ_CONFIG.postcardText.split(' ')) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > 750) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  lines.push(line);
  lines.forEach((text, index) => context.fillText(text, center, 380 + index * 40));

  context.fillStyle = '#775322';
  context.font = 'italic 25px Georgia, serif';
  context.fillText('С теплом и верой в ваши открытия', center, 380 + lines.length * 40 + 26);

  return canvas.toDataURL('image/png');
}
