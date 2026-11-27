import { Unit } from '../types';

export const UNITS_DATA: Unit[] = [
  {
    id: 'unit_1',
    title: 'Основы языка',
    description: 'Приветствия, базовые слова и знакомство с алфавитом',
    color: 'bg-emerald-500',
    badgeIcon: 'Sparkles',
    lessons: [
      {
        id: 'l_1_1',
        unitId: 'unit_1',
        title: 'Приветствия и вежливость',
        description: 'Научитесь говорить привет, спасибо и до свидания',
        icon: 'Hand',
        xpReward: 15,
        coinReward: 10,
        order: 1,
        questions: [
          {
            id: 'q_1_1_1',
            type: 'translate_choice',
            prompt: 'Как переводится слово "Hello"?',
            targetWord: 'Hello',
            audioText: 'Hello',
            correctAnswer: 'Привет',
            options: ['Привет', 'Пока', 'Спасибо', 'Пожалуйста'],
            explanation: '"Hello" — это стандартное вежливое приветствие на английском языке.'
          },
          {
            id: 'q_1_1_2',
            type: 'listening',
            prompt: 'Прослушайте аудио и выберите правильный перевод:',
            audioText: 'Thank you very much',
            targetWord: 'Thank you very much',
            correctAnswer: 'Большое спасибо',
            options: ['До свидания', 'Большое спасибо', 'Доброе утро', 'Приятно познакомиться'],
            explanation: '"Thank you very much" означает "Большое спасибо".'
          },
          {
            id: 'q_1_1_3',
            type: 'sentence_builder',
            prompt: 'Составьте предложение: "Привет, как дела?"',
            correctAnswer: ['Hello', 'how', 'are', 'you'],
            options: ['Hello', 'how', 'are', 'you', 'good', 'morning', 'thanks'],
            explanation: 'Правильный порядок слов в вопросе: "Hello, how are you?"'
          },
          {
            id: 'q_1_1_4',
            type: 'fill_blank',
            prompt: 'Заполните пропуск: "Good ___, my friend!" (Утро)',
            targetWord: 'morning',
            audioText: 'Good morning',
            correctAnswer: 'morning',
            options: ['evening', 'morning', 'night', 'afternoon'],
            explanation: 'Утро на английском — "morning".'
          }
        ]
      },
      {
        id: 'l_1_2',
        unitId: 'unit_1',
        title: 'Базовые фразы',
        description: 'Полезные выражения для ежедневного общения',
        icon: 'MessageSquare',
        xpReward: 20,
        coinReward: 15,
        order: 2,
        questions: [
          {
            id: 'q_1_2_1',
            type: 'translate_choice',
            prompt: 'Выберите перевод для "Yes, please":',
            targetWord: 'Yes, please',
            audioText: 'Yes, please',
            correctAnswer: 'Да, пожалуйста',
            options: ['Нет, спасибо', 'Да, пожалуйста', 'Конечно нет', 'Может быть'],
            explanation: '"Yes, please" переводится как "Да, пожалуйста".'
          },
          {
            id: 'q_1_2_2',
            type: 'word_match',
            prompt: 'Соотнесите слова с переводом:',
            pairs: [
              { word: 'Good', translation: 'Хороший' },
              { word: 'Yes', translation: 'Да' },
              { word: 'No', translation: 'Нет' },
              { word: 'Please', translation: 'Пожалуйста' }
            ],
            correctAnswer: 'matched',
            explanation: 'Базовые слова согласованы верно.'
          },
          {
            id: 'q_1_2_3',
            type: 'multiple_choice',
            prompt: 'Что означает фраза "Nice to meet you"?',
            targetWord: 'Nice to meet you',
            audioText: 'Nice to meet you',
            correctAnswer: 'Приятно познакомиться',
            options: ['До скорой встречи', 'Приятно познакомиться', 'Как дела?', 'Спокойной ночи'],
            explanation: 'Эту фразу говорят при первой встрече с человеком.'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_2',
    title: 'Знакомство',
    description: 'Расскажите о себе, своем имени, возрасте и откуда вы',
    color: 'bg-blue-500',
    badgeIcon: 'User',
    lessons: [
      {
        id: 'l_2_1',
        unitId: 'unit_2',
        title: 'Кто я и откуда',
        description: 'Научитесь представляться и называть свою страну',
        icon: 'Globe',
        xpReward: 25,
        coinReward: 20,
        order: 1,
        questions: [
          {
            id: 'q_2_1_1',
            type: 'translate_choice',
            prompt: 'Как переводится "My name is Alex"?',
            targetWord: 'My name is Alex',
            audioText: 'My name is Alex',
            correctAnswer: 'Меня зовут Алекс',
            options: ['Я живу в Лондоне', 'Меня зовут Алекс', 'Мне 25 лет', 'Я говорю по-английски'],
            explanation: '"My name is..." означает "Меня зовут...".'
          },
          {
            id: 'q_2_1_2',
            type: 'sentence_builder',
            prompt: 'Соберите фразу: "Я из России"',
            correctAnswer: ['I', 'am', 'from', 'Russia'],
            options: ['I', 'am', 'from', 'Russia', 'live', 'speak', 'is'],
            explanation: 'Конструкция "I am from..." используется для указания страны происхождения.'
          },
          {
            id: 'q_2_1_3',
            type: 'fill_blank',
            prompt: 'Заполните пропуск: "I ___ 25 years old." (Мне 25 лет)',
            targetWord: 'am',
            audioText: 'I am 25 years old',
            correctAnswer: 'am',
            options: ['is', 'are', 'am', 'be'],
            explanation: 'С местоимением "I" используется глагол-связка "am".'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_3',
    title: 'Семья и друзья',
    description: 'Опишите членов вашей семьи, родственников и близких друзей',
    color: 'bg-indigo-500',
    badgeIcon: 'Users',
    lessons: [
      {
        id: 'l_3_1',
        unitId: 'unit_3',
        title: 'Члены семьи',
        description: 'Мама, папа, брат, сестра и другие родственники',
        icon: 'Heart',
        xpReward: 25,
        coinReward: 20,
        order: 1,
        questions: [
          {
            id: 'q_3_1_1',
            type: 'translate_choice',
            prompt: 'Как переводится "Mother and father"?',
            targetWord: 'Mother and father',
            audioText: 'Mother and father',
            correctAnswer: 'Мать и отец',
            options: ['Брат и сестра', 'Мать и отец', 'Бабушка и дедушка', 'Сын и дочь'],
            explanation: '"Mother" — мама, "father" — папа.'
          },
          {
            id: 'q_3_1_2',
            type: 'word_match',
            prompt: 'Сопоставьте слова с переводом:',
            pairs: [
              { word: 'Sister', translation: 'Сестра' },
              { word: 'Brother', translation: 'Брат' },
              { word: 'Son', translation: 'Сын' },
              { word: 'Daughter', translation: 'Дочь' }
            ],
            correctAnswer: 'matched',
            explanation: 'Все пары родственников переведены верно.'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_4',
    title: 'Еда и напитки',
    description: 'Рестораны, продукты, любимые блюда и заказы',
    color: 'bg-amber-500',
    badgeIcon: 'Coffee',
    lessons: [
      {
        id: 'l_4_1',
        unitId: 'unit_4',
        title: 'В ресторане',
        description: 'Заказ блюд, меню и оплата счёта',
        icon: 'Utensils',
        xpReward: 30,
        coinReward: 25,
        order: 1,
        questions: [
          {
            id: 'q_4_1_1',
            type: 'translate_choice',
            prompt: 'Как сказать "Я хочу чашку кофе"?',
            targetWord: 'I want a cup of coffee',
            audioText: 'I want a cup of coffee',
            correctAnswer: 'Я хочу чашку кофе',
            options: ['Я люблю чай с молоком', 'Я хочу чашку кофе', 'Где находится ресторан?', 'Счет, пожалуйста'],
            explanation: '"I want a cup of coffee" — стандартная фраза для заказа.'
          },
          {
            id: 'q_4_1_2',
            type: 'multiple_choice',
            prompt: 'Что означает фраза "Check, please"?',
            targetWord: 'Check, please',
            audioText: 'Check, please',
            correctAnswer: 'Счет, пожалуйста',
            options: ['Меню, пожалуйста', 'Счет, пожалуйста', 'Приятного аппетита', 'Спасибо за помощь'],
            explanation: 'Эту фразу произносят официанту, когда хотят расплатиться.'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_5',
    title: 'Путешествия',
    description: 'Аэропорты, отели, ориентация в городе и билеты',
    color: 'bg-cyan-500',
    badgeIcon: 'Plane',
    lessons: [
      {
        id: 'l_5_1',
        unitId: 'unit_5',
        title: 'В аэропорту',
        description: 'Регистрация на рейс, паспортный контроль и багаж',
        icon: 'Compass',
        xpReward: 30,
        coinReward: 25,
        order: 1,
        questions: [
          {
            id: 'q_5_1_1',
            type: 'translate_choice',
            prompt: 'Как переводится "Where is the passport control?"',
            targetWord: 'Where is the passport control?',
            audioText: 'Where is the passport control?',
            correctAnswer: 'Где паспортный контроль?',
            options: ['Где паспортный контроль?', 'Когда вылетает самолет?', 'Где мой багаж?', 'Сколько стоит билет?'],
            explanation: 'Вопросительное слово "Where" означает "Где / Куда".'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_6',
    title: 'Работа и учеба',
    description: 'Профессии, офис, деловая переписка и навыки',
    color: 'bg-violet-500',
    badgeIcon: 'Briefcase',
    lessons: [
      {
        id: 'l_6_1',
        unitId: 'unit_6',
        title: 'Профессии',
        description: 'Инженер, врач, учитель, программист',
        icon: 'BookOpen',
        xpReward: 35,
        coinReward: 30,
        order: 1,
        questions: [
          {
            id: 'q_6_1_1',
            type: 'translate_choice',
            prompt: 'Как переводится "I am a software engineer"?',
            targetWord: 'I am a software engineer',
            audioText: 'I am a software engineer',
            correctAnswer: 'Я инженер-программист',
            options: ['Я врач в больнице', 'Я инженер-программист', 'Я учусь в университете', 'Я работаю менеджером'],
            explanation: '"Software engineer" — инженер-программист.'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_7',
    title: 'Общение и хобби',
    description: 'Свободное время, спорт, музыка, интересы и друзья',
    color: 'bg-pink-500',
    badgeIcon: 'Smile',
    lessons: [
      {
        id: 'l_7_1',
        unitId: 'unit_7',
        title: 'Мои увлечения',
        description: 'Музыка, книги, спорт и путешествия',
        icon: 'Music',
        xpReward: 35,
        coinReward: 30,
        order: 1,
        questions: [
          {
            id: 'q_7_1_1',
            type: 'translate_choice',
            prompt: 'Как сказать "Я люблю читать книги"?',
            targetWord: 'I love reading books',
            audioText: 'I love reading books',
            correctAnswer: 'Я люблю читать книги',
            options: ['Я люблю слушать музыку', 'Я люблю читать книги', 'Мне нравится играть в футбол', 'Я люблю путешествовать'],
            explanation: '"I love reading books" — я люблю читать книги.'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_8',
    title: 'Грамматика',
    description: 'Времена глаголов, модальные глаголы и сложные конструкции',
    color: 'bg-rose-500',
    badgeIcon: 'FileText',
    lessons: [
      {
        id: 'l_8_1',
        unitId: 'unit_8',
        title: 'Present Simple vs Continuous',
        description: 'Разница между регулярным действием и происходящим сейчас',
        icon: 'Sliders',
        xpReward: 40,
        coinReward: 35,
        order: 1,
        questions: [
          {
            id: 'q_8_1_1',
            type: 'fill_blank',
            prompt: 'Заполните правильную форму: "She ___ (to work) in a bank every day."',
            targetWord: 'works',
            audioText: 'She works in a bank every day',
            correctAnswer: 'works',
            options: ['work', 'works', 'working', 'worked'],
            explanation: 'В Present Simple с местоимениями he/she/it к глаголу добавляется окончание -s.'
          }
        ]
      }
    ]
  },
  {
    id: 'unit_9',
    title: 'Продвинутый уровень',
    description: 'Идиомы, бизнес-лексика, научные темы и свободная беседа',
    color: 'bg-purple-600',
    badgeIcon: 'Award',
    lessons: [
      {
        id: 'l_9_1',
        unitId: 'unit_9',
        title: 'Идиомы и устойчивые выражения',
        description: 'Популярные разговорные обороты носителей языка',
        icon: 'Star',
        xpReward: 50,
        coinReward: 50,
        order: 1,
        questions: [
          {
            id: 'q_9_1_1',
            type: 'multiple_choice',
            prompt: 'Что означает идиома "A piece of cake"?',
            targetWord: 'A piece of cake',
            audioText: 'A piece of cake',
            correctAnswer: 'Очень легко, проще простого',
            options: ['Кусочек вкусного торта', 'Очень легко, проще простого', 'Трудная задача', 'Дорогая покупка'],
            explanation: '"A piece of cake" переводится как пара пустяков, очень легко.'
          }
        ]
      }
    ]
  }
];
