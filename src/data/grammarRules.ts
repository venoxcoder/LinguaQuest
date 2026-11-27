import { GrammarTopic } from '../types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'g_1',
    title: 'Личные местоимения и глагол "to be"',
    level: 'Beginner',
    summary: 'Как сказать "Я есть", "Ты есть" и строить базовые предложения.',
    content: 'В английском языке глагол-связка "to be" изменяется по лицам и числам: I am (я), You are (ты/вы), He/She/It is (он/она/оно), We are (мы), They are (они).',
    examples: [
      { foreign: 'I am a student.', translation: 'Я студент.' },
      { foreign: 'She is happy.', translation: 'Она счастлива.' },
      { foreign: 'We are friends.', translation: 'Мы друзья.' }
    ]
  },
  {
    id: 'g_2',
    title: 'Present Simple (Простое настоящее время)',
    level: 'Elementary',
    summary: 'Используется для регулярных, повторяющихся действий или фактов.',
    content: 'В утвердительной форме для he/she/it к глаголу добавляется окончание -s/-es. В вопросах и отрицаниях используются вспомогательные глаголы do / does.',
    examples: [
      { foreign: 'I work every day.', translation: 'Я работаю каждый день.' },
      { foreign: 'He speaks English fluently.', translation: 'Он бегло говорит по-английски.' },
      { foreign: 'Do you like coffee?', translation: 'Ты любишь кофе?' }
    ]
  },
  {
    id: 'g_3',
    title: 'Present Continuous (Настоящее длительное)',
    level: 'Elementary',
    summary: 'Действие, происходящее в момент речи.',
    content: 'Образуется с помощью вспомогательного глагола to be (am/is/are) и смыслового глагола с окончанием -ing.',
    examples: [
      { foreign: 'I am learning English now.', translation: 'Я учу английский сейчас.' },
      { foreign: 'They are playing football.', translation: 'Они играют в футбол.' }
    ]
  },
  {
    id: 'g_4',
    title: 'Модальные глаголы: Can, Must, Should',
    level: 'Intermediate',
    summary: 'Выражение возможности, необходимости и советов.',
    content: 'Модальные глаголы выражают отношение говорящего к действию. После них смысловой глагол ставится в начальной форме без частицы "to".',
    examples: [
      { foreign: 'I can swim very well.', translation: 'Я умею очень хорошо плавать.' },
      { foreign: 'You must finish this task.', translation: 'Ты должен закончить эту задачу.' },
      { foreign: 'You should rest more.', translation: 'Тебе следует больше отдыхать.' }
    ]
  }
];
