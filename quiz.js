import { QUIZ_CONFIG, QUIZ_QUESTIONS } from './quiz-data.js';

const quiz = document.querySelector('#quiz');
const find = name => quiz.querySelector(`[data-quiz-${name}]`);
const intro = find('intro');
const questionScreen = find('question');
const results = find('results');
const screens = [intro, questionScreen, results];
const prompt = find('prompt');
const options = find('options');
const feedback = find('feedback');
const next = find('next');
const notice = find('notice');
const greeting = find('greeting');
const progress = find('progress');
const total = QUIZ_QUESTIONS.length;
const required = Math.ceil(total * QUIZ_CONFIG.passPercentage / 100);
let answers = [];
let index = 0;

function show(screen) {
  screens.forEach(panel => { panel.hidden = panel !== screen; });
}

function displayQuestion() {
  const current = QUIZ_QUESTIONS[index];
  find('count').textContent = `Вопрос ${index + 1} из ${total}`;
  progress.value = index;
  prompt.textContent = current.question;
  feedback.textContent = '';
  feedback.removeAttribute('data-correct');
  next.disabled = true;
  next.textContent = index === total - 1 ? 'Посмотреть результат' : 'Следующий вопрос';
  options.replaceChildren(...current.options.map((label, choice) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.textContent = label;
    option.addEventListener('click', () => choose(choice));
    return option;
  }));
  prompt.focus();
}

function choose(choice) {
  if (answers.length !== index) return;
  const current = QUIZ_QUESTIONS[index];
  const correct = choice === current.correctIndex;
  answers.push(choice);
  progress.value = answers.length;
  const buttons = Array.from(options.children);
  buttons.forEach((button, optionIndex) => {
    const label = current.options[optionIndex];
    button.setAttribute('aria-disabled', 'true');
    if (optionIndex === current.correctIndex) {
      button.dataset.state = 'correct';
      button.textContent = `✓ ${label}`;
    } else if (optionIndex === choice) {
      button.dataset.state = 'incorrect';
      button.textContent = `✕ ${label}`;
    }
  });
  feedback.dataset.correct = String(correct);
  const result = correct ? 'Верно.' : `Правильный ответ — «${current.options[current.correctIndex]}».`;
  feedback.textContent = [result, current.explanation].filter(Boolean).join(' ');
  next.disabled = false;
}

function start() {
  answers = [];
  index = 0;
  notice.textContent = '';
  greeting.hidden = true;
  quiz.querySelector('details').open = false;
  show(questionScreen);
  displayQuestion();
}

function displayResults() {
  const score = answers.reduce((sum, choice, item) =>
    sum + Number(choice === QUIZ_QUESTIONS[item].correctIndex), 0);
  const passed = score >= required;
  const outcome = find('outcome');
  outcome.textContent = passed ? 'Тест пройден!' : 'Спасибо за участие!';
  find('score').textContent = `${score} из ${total} · ${Math.round(score * 100 / total)}%`;
  find('summary').textContent = passed
    ? 'С наступающим Новым годом и новых открытий!'
    : `Для зачёта нужно ${required} правильных ответов. Ниже — открытка за участие и разбор вопросов.`;
  find('prize').hidden = passed;

  find('review').replaceChildren(...QUIZ_QUESTIONS.map((item, itemIndex) => {
    const row = document.createElement('li');
    const heading = document.createElement('strong');
    heading.textContent = item.question;
    const answer = document.createElement('p');
    answer.textContent = `Ваш ответ — «${item.options[answers[itemIndex]]}». Правильный ответ — «${item.options[item.correctIndex]}».`;
    const explanation = document.createElement('p');
    explanation.textContent = item.explanation;
    row.append(heading, answer, explanation);
    return row;
  }));
  show(results);
  outcome.focus();
}

progress.max = total;
greeting.textContent = QUIZ_CONFIG.postcardText;
find('start').disabled = false;
find('start').addEventListener('click', start);
find('restart').addEventListener('click', start);
next.addEventListener('click', () => {
  if (answers.length !== index + 1) return;
  index += 1;
  if (index === total) displayResults();
  else displayQuestion();
});
find('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(`С наступающим Новым годом!\n\n${QUIZ_CONFIG.postcardText}`);
    notice.textContent = 'Поздравление скопировано.';
  } catch {
    greeting.hidden = false;
    notice.textContent = 'Буфер обмена недоступен. Выделите текст открытки и скопируйте его вручную.';
  }
});
