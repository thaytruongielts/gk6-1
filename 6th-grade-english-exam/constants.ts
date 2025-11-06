
import { Question, QuestionType } from './types';

export const quizQuestions: Question[] = [
  {
    id: 'q1',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Students: "Why does everyone love the English teacher?" - Lily: "Because she teaches ____."',
    options: ['friendly', 'boringly', 'unfriendly', 'interestingly'],
    correctAnswer: 'interestingly',
  },
  {
    id: 'q2',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Kate: "Are there any swimming pools near here?" Charlie: "____, I\'m afraid not."',
    options: ["I'm afraid not.", 'We can go there on the weekend.', 'Don\'t worry!', 'It\'s so hot in the summer.'],
    correctAnswer: "I'm afraid not.",
  },
  {
    id: 'q3',
    type: QuestionType.MULTIPLE_CHOICE,
    prompt: '[Image: A sign that says "SALE 25% OFF"]\nWhat does the sign tell you to do?',
    question: '',
    options: ['You can buy cheaper things.', 'You can\'t buy cheaper things.', 'You can buy the cheapest things.', 'You can\'t buy the cheapest things.'],
    correctAnswer: 'You can buy cheaper things.',
  },
  {
    id: 'q4',
    type: QuestionType.MULTIPLE_CHOICE,
    prompt: '[Image: A sign that says "DO NOT ENTER"]\nWhat does the sign say?',
    question: '',
    options: ['You can come in.', 'You must enter if you see this.', 'You can\'t come in.', 'You can enter if allowed.'],
    correctAnswer: 'You can\'t come in.',
  },
  {
    id: 'q5',
    type: QuestionType.FILL_IN_THE_BLANK,
    prompt: 'Use the correct form of the word given in each sentence.',
    question: 'You shouldn\'t drink too much coffee because it is _____. (health)',
    correctAnswer: 'unhealthy',
  },
  {
    id: 'q6',
    type: QuestionType.FILL_IN_THE_BLANK,
    question: 'Lunar New Year is a big _____ in Vietnam. (celebrate)',
    correctAnswer: 'celebration',
  },
  {
    id: 'q7',
    type: QuestionType.FILL_IN_THE_BLANK,
    question: 'They wear _____ costumes during the festival. (colour)',
    correctAnswer: ['colourful', 'colorful'],
  },
  {
    id: 'q8',
    type: QuestionType.FILL_IN_THE_BLANK,
    question: 'I\'m the best person in the competition! I\'m the _____. (win)',
    correctAnswer: 'winner',
  },
  {
    id: 'q9',
    type: QuestionType.FILL_IN_THE_BLANK,
    question: 'How many hours does Charlie _____ sleep? (normal)',
    correctAnswer: 'normally',
  },
  {
    id: 'q10',
    type: QuestionType.FILL_IN_THE_BLANK,
    prompt: 'Look at the entry of the word "star" in a dictionary.\n\nstar (noun) /stɑː(r)/\n1. a large ball of burning gas in space...\n* under the stars\n2. a person who has the main part in a film, play, etc...\n3. a person or thing that is the best of a group...\n* The fireworks display was the star attraction...',
    question: 'The fireworks display is the _____ at the show. It hugely impresses the audience.',
    correctAnswer: 'star attraction',
  },
  {
    id: 'q11',
    type: QuestionType.FILL_IN_THE_BLANK,
    question: 'We spend the night camping _____ to enjoy the peaceful sky.',
    correctAnswer: 'under the stars',
  },
  {
    id: 'q12',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Which word has the underlined part pronounced differently from that of the others? a) pl<u>a</u>yers b) pl<u>a</u>nes c) str<u>ee</u>ts d) sh<u>o</u>ps',
    options: ['players', 'planes', 'streets', 'shops'],
    correctAnswer: 'streets'
  },
  {
    id: 'q13',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Which word has a different stress pattern from that of the others?',
    options: ['horrible', 'Vietnamese', 'interesting', 'popular'],
    correctAnswer: 'Vietnamese'
  },
  {
    id: 'q14',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Jane: "What is your sister\'s hobby?" - Chris: "She likes acting. She\'s going to join the _____ at school."',
    options: ['drama club', 'book club', 'dance club', 'tennis club'],
    correctAnswer: 'drama club'
  },
  {
    id: 'q15',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Sean: "Where is your mother?" - Minh: "My mother is in the _____ making breakfast for my family."',
    options: ['bathroom', 'living room', 'kitchen', 'bedroom'],
    correctAnswer: 'kitchen'
  },
  {
    id: 'q16',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Linh: "How much _____ those shoes over there?" - Assistant: "They\'re 40 dollars."',
    options: ['on', 'are', 'do', 'does'],
    correctAnswer: 'are'
  },
  {
    id: 'q17',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Neat: "We think this part of the city is very _____." - Joe: "I agree with you. I never feel scared here."',
    options: ['old', 'safe', 'clean', 'ugly'],
    correctAnswer: 'safe'
  },
  {
    id: 'q18',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Which word has the underlined part pronounced differently from that of the others? a) w<u>a</u>shes b) m<u>a</u>kes c) l<u>au</u>ghs d) st<u>o</u>ps',
    options: ['washes', 'makes', 'laughs', 'stops'],
    correctAnswer: 'washes'
  },
  {
    id: 'q19',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Which word has a different stress pattern from that of the others?',
    options: ['celebrate', 'organized', 'competitor', 'popular'],
    correctAnswer: 'competitor'
  },
  {
    id: 'q20',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Sue: Where is the pencil? - Smith: The pencil is _____ the book and the notebook.',
    options: ['on', 'at', 'into', 'between'],
    correctAnswer: 'between'
  },
  {
    id: 'q21',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Lan: How many _____ took part in the race? - Nga: There are twenty.',
    options: ['singers', 'competitors', 'actors', 'teachers'],
    correctAnswer: 'competitors'
  },
  {
    id: 'q22',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Kenny: What do you like doing in your free time? - Jane: I enjoy _____ video games with my friends.',
    options: ['play', 'plays', 'to play', 'playing'],
    correctAnswer: 'playing'
  },
  {
    id: 'q23',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Alex: How is the life in Ha Giang? - Lewis: Life in Ha Giang is _____ than that in Ho Chi Minh City.',
    options: ['comfortable', 'more comfortable', 'most comfortable', 'as comfortable'],
    correctAnswer: 'more comfortable'
  },
  {
    id: 'q24',
    type: QuestionType.MULTIPLE_CHOICE,
    question: 'Teacher: How often do you go to school? - Children: We _____ to school because our school is very close.',
    options: ['walk never', 'walk don\'t sometimes', 'don\'t rarely walk', 'usually walk'],
    correctAnswer: 'usually walk'
  },
  {
    id: 'q25',
    type: QuestionType.MULTIPLE_CHOICE,
    prompt: '[Image: A sign showing rules for a park, including no walking on grass.]\nWhat does the sign mean?',
    question: '',
    options: ['Do not water the grass.', 'Do not walk on the grass.', 'Do not pick flowers.', 'Do not grow vegetables.'],
    correctAnswer: 'Do not walk on the grass.'
  }
];
