import type { CourseDay } from '../types';
import { COURSE } from './course';

/**
 * Single source of truth for the content of the five days: one object per day,
 * with its agenda, its materials and its coding exercises. The calendar and its
 * export follow from it.
 *
 * WHERE IT COMES FROM
 * The timetable of the course, read on 31 December 2026: a change of a topic or an
 * hour goes there first, then here. The coding hours of days 4 and 5 have no topic
 * in it yet, so their title is empty and their rows say "CX".
 */

/**
 * Name of a public repository in this iteration's GitHub organisation, e.g.
 * 'd1-cx-public'. A typo is a dead link at runtime, not a build error, so paste
 * names, do not type them.
 */
export type PublicRepo = string;

/** Direct file link into a public repo. GitHub serves it as plain content. */
export const raw = (repo: PublicRepo, path: string): string =>
  `https://raw.githubusercontent.com/${COURSE.org}/${repo}/main/${path}`;

/** Notebook in a public repo, opened in Google Colab. */
export const colab = (repo: PublicRepo, path: string, branch = 'main'): string =>
  `https://colab.research.google.com/github/${COURSE.org}/${repo}/blob/${branch}/${path}`;

/** File shown in GitHub's own viewer. */
export const github = (repo: PublicRepo, path: string): string =>
  `https://github.com/${COURSE.org}/${repo}/blob/main/${path}`;

/**
 * Placeholder for material that is not uploaded yet. Renders greyed out as
 * "Soon" instead of a link.
 */
export const SOON = '#';

/**
 * Files this site serves itself, from public/. Decks and visualizations are
 * built in private repositories, so the site carries copies of them, and the
 * browser saves a file of the same origin instead of opening it. BASE_URL keeps
 * the links right under the /HN-PAGE/ subpath.
 */
const served = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

/** A lecture deck, public/slides/d<n>/<file>. */
export const deck = (n: number, file: string): string => served(`slides/d${n}/${file}`);

/** A page to click through, the folder public/viz/d<n>/<name>/. '#live' opens it at its live coding. */
export const viz = (n: number, name: string, page = 'index.html'): string =>
  served(`viz/d${n}/${name}/${page}`);

/** An exercise Colab cannot carry (a browser game, a local notebook), public/exercises/d<n>/<file>. */
export const exercise = (n: number, file: string): string => served(`exercises/d${n}/${file}`);

export const days: CourseDay[] = [
  {
    id: 'd1',
    number: 1,
    block: 1,
    title: 'Programming foundations',
    theme: 'Python, classes, linear algebra, statistics',
    dateISO: '2027-03-01',
    summary:
      'The day starts from the beginning: what a program is, then Python. Linear algebra and statistics follow in code.',
    // The pages are copies, made by scripts/copy-materials.sh.
    agenda: [
      {
        time: '09:00',
        title: 'Introduction to programming in Python',
        type: 'lecture',
        links: [
          {
            label: 'The square root of 47',
            url: viz(1, 'square-root'),
            description:
              'An old method for the square root: guess, check, correct, repeat. Each step becomes a line of Python.',
          },
          {
            label: 'Live coding: the square root',
            url: viz(1, 'square-root', 'index.html#live'),
            description:
              'The whole program, written and run in the browser step by step, with nothing to install.',
          },
        ],
      },
      {
        time: '09:30',
        title: 'Python constructs',
        type: 'lecture',
        links: [
          {
            label: 'The cat and Diophantus',
            url: viz(1, 'two-puzzles'),
            description:
              'How heavy is the cat, and how old is Diophantus? Two puzzles that need functions, lists and loops.',
          },
          {
            label: 'Live coding: the age of Diophantus',
            url: viz(1, 'two-puzzles', 'index.html#live'),
            description: 'A list, a loop and a function, written and run step by step.',
          },
        ],
      },
      { time: '10:00', title: 'Coffee break, until 10:30', type: 'break' },
      { time: '10:30', title: 'Programming in Python', type: 'exercise' },
      {
        time: '11:30',
        title: 'Classes',
        type: 'lecture',
        links: [
          {
            label: 'Achilles and the tortoise',
            url: viz(1, 'achilles-and-tortoise'),
            description:
              'Plato, Aristotle and an old riddle: does Achilles ever catch up with the tortoise? Two runners, one class.',
          },
          {
            label: 'Live coding: the race',
            url: viz(1, 'achilles-and-tortoise', 'index.html#live'),
            description: 'The class, the two runners and the race, second by second.',
          },
        ],
      },
      { time: '12:00', title: 'Lunch break, until 13:00', type: 'break' },
      {
        time: '13:00',
        title: 'Vectors, matrices, and linear algebra',
        type: 'lecture',
        links: [
          {
            label: 'Anna and Marco go shopping',
            url: viz(1, 'products'),
            description:
              'What do two purchases cost, and how much do they weigh? The inner product, the matrix-vector product and the matrix-matrix product.',
          },
          {
            label: 'Live coding: the three products',
            url: viz(1, 'products', 'index.html#live1'),
            description:
              'Each product written as a loop, then with NumPy. This is the first of three live codings; the menu of the page leads to the others.',
          },
        ],
      },
      { time: '14:00', title: 'Classes and linear algebra', type: 'exercise' },
      {
        time: '15:00',
        title: 'Statistics for AI: averages, variances, and correlations',
        type: 'lecture',
        links: [
          {
            label: 'Train or car?',
            url: viz(1, 'way-to-work'),
            description:
              'Five days to work by train, five by car, and the same average. The variance shows the difference, the correlation what the drive has to do with the traffic jam.',
          },
          {
            label: 'Live coding: the way to work',
            url: viz(1, 'way-to-work', 'index.html#live'),
            description: 'Average and variance as Python functions, then the same with NumPy.',
          },
        ],
      },
      { time: '15:30', title: 'Coffee break, until 16:00', type: 'break' },
      { time: '16:00', title: 'Statistics', type: 'exercise' },
      { time: '17:00', title: 'End of the day', type: 'break' },
    ],
    resources: [
      { group: 'Visualizations', label: 'Python: the square root of 47', url: viz(1, 'square-root') },
      { group: 'Visualizations', label: 'Python: the cat and Diophantus', url: viz(1, 'two-puzzles') },
      {
        group: 'Visualizations',
        label: 'Classes: Achilles and the tortoise',
        url: viz(1, 'achilles-and-tortoise'),
      },
      {
        group: 'Visualizations',
        label: 'Linear algebra: Anna and Marco go shopping',
        url: viz(1, 'products'),
      },
      { group: 'Visualizations', label: 'Statistics: train or car?', url: viz(1, 'way-to-work') },
    ],
    // Empty: no notebook is out yet. The links above get their colours and descriptions.
    exercises: [],
  },
  {
    id: 'd2',
    number: 2,
    block: 1,
    title: 'How models learn',
    theme: 'Neural networks, empirical risk minimization, gradient descent, PyTorch, coding agents',
    dateISO: '2027-03-02',
    agenda: [
      {
        time: '09:00',
        title: 'Neural networks',
        type: 'lecture',
        links: [
          {
            label: 'The carrier’s fee',
            url: viz(2, 'carriers-fee'),
            description:
              'First a refresher on prices and weights. Then the fee of a carrier becomes a neural network, and curves of everyday life get networks of their own.',
          },
          {
            label: 'Optional live coding: the carrier’s network',
            url: viz(2, 'carriers-fee', 'index.html#live'),
            description:
              'Both networks with NumPy, written and run in the browser step by step.',
          },
          {
            label: 'Optional live coding: pandas',
            url: viz(2, 'carriers-fee', 'index.html#tables'),
            description:
              'From a file to a table, from the table to a matrix, and back to a file: what the exercises need.',
          },
        ],
      },
      {
        time: '09:30',
        title: 'Empirical risk minimization; gradient descent, part 1',
        type: 'lecture',
        links: [
          {
            label: 'The grasshopper and the chocolate shop',
            url: viz(2, 'boxes-for-tomorrow'),
            description:
              'A grasshopper looks for the lowest point of a landscape. Then it finds out how many boxes of chocolates the shop of a museum has to order.',
          },
          {
            label: 'Live coding: the grasshopper',
            url: viz(2, 'boxes-for-tomorrow', 'index.html#live'),
            description:
              'A look ahead, a slope, a jump, again and again: gradient descent with one number.',
          },
        ],
      },
      { time: '10:00', title: 'Coffee break, until 10:30', type: 'break' },
      { time: '10:30', title: 'Neural networks, gradient descent', type: 'exercise' },
      {
        time: '11:30',
        title: 'Gradient descent, part 2',
        type: 'lecture',
        links: [
          {
            label: 'A map of guesses',
            url: viz(2, 'map-of-guesses'),
            description:
              'The shop of the museum with two days and two numbers, on a map. Then with six days and five numbers.',
          },
          {
            label: 'Optional live coding: gradient descent',
            url: viz(2, 'map-of-guesses', 'index.html#live'),
            description:
              'The code of the grasshopper, now with vectors.',
          },
        ],
      },
      { time: '12:00', title: 'Lunch break, until 13:00', type: 'break' },
      {
        time: '13:00',
        title: 'Training neural networks with PyTorch',
        type: 'lecture',
        links: [
          {
            label: 'One minute ahead',
            url: viz(2, 'one-minute-ahead'),
            description:
              'Where does the price move next? The Kaggle competition of a trading firm, a network with three layers and its PyTorch code line by line.',
          },
        ],
      },
      { time: '14:00', title: 'PyTorch', type: 'exercise' },
      {
        time: '15:00',
        title: 'Claude Code and coding agents',
        type: 'lecture',
        links: [
          {
            label: 'An agent at work',
            url: viz(2, 'agent-at-work'),
            description:
              'From a chat to an agent: what Claude Code reads, changes and runs, what the model sees, and how to check its work.',
          },
        ],
      },
      { time: '15:30', title: 'Coffee break, until 16:00', type: 'break' },
      { time: '16:00', title: 'Kaggle competition with Claude Code', type: 'exercise' },
      { time: '17:00', title: 'End of the day', type: 'break' },
    ],
    resources: [
      {
        group: 'Visualizations',
        label: 'Neural networks: the carrier’s fee',
        url: viz(2, 'carriers-fee'),
      },
      {
        group: 'Visualizations',
        label: 'Empirical risk and gradient descent: the grasshopper and the chocolate shop',
        url: viz(2, 'boxes-for-tomorrow'),
      },
      {
        group: 'Visualizations',
        label: 'Gradient descent: a map of guesses',
        url: viz(2, 'map-of-guesses'),
      },
      {
        group: 'Visualizations',
        label: 'PyTorch: one minute ahead',
        url: viz(2, 'one-minute-ahead'),
      },
      {
        group: 'Visualizations',
        label: 'Coding agents: an agent at work',
        url: viz(2, 'agent-at-work'),
      },
    ],
    // Empty: no notebook is out yet. The links above get their colours and descriptions.
    exercises: [],
  },
  {
    id: 'd3',
    number: 3,
    block: 1,
    title: 'Validation',
    theme:
      'Statistical and information-theoretic validation, uncertainty quantification, out-of-distribution detection',
    dateISO: '2027-03-03',
    agenda: [
      { time: '09:00', title: 'Statistical validation', type: 'lecture' },
      {
        time: '09:30',
        title: 'Information theory; maximum entropy distributions',
        type: 'lecture',
      },
      { time: '10:00', title: 'Coffee break, until 10:30', type: 'break' },
      { time: '10:30', title: 'Minimum description length', type: 'lecture' },
      { time: '11:00', title: 'Entropy, description length', type: 'exercise' },
      { time: '11:30', title: 'Information-theoretic model validation', type: 'lecture' },
      { time: '12:00', title: 'Lunch break, until 13:00', type: 'break' },
      { time: '13:00', title: 'Uncertainty quantification; Bayesian methods', type: 'lecture' },
      { time: '14:00', title: 'Bayesian neural networks', type: 'exercise' },
      { time: '15:00', title: 'Information-theoretic active learning', type: 'lecture' },
      { time: '15:30', title: 'Coffee break, until 16:00', type: 'break' },
      {
        time: '16:00',
        title: 'Lightweight uncertainty quantification; out-of-distribution detection',
        type: 'lecture',
      },
      { time: '16:30', title: 'Out-of-distribution detection', type: 'exercise' },
      { time: '17:00', title: 'End of the day', type: 'break' },
    ],
    resources: [],
  },
  {
    id: 'd4',
    number: 4,
    block: 2,
    title: 'Foundation models',
    theme: 'Large language models, vision transformers, validation of foundation models',
    dateISO: '2027-03-22',
    agenda: [
      {
        time: '09:00',
        title: 'Attention mechanisms',
        type: 'lecture',
        links: [
          {
            label: 'A cat, a duck and a fish',
            url: viz(4, 'wuggish'),
            description:
              'A sentence in a made-up language: every word looks for the words that fit it. This becomes the attention matrix, and then the whole attention mechanism.',
          },
        ],
      },
      {
        time: '09:30',
        title: 'Transformers',
        type: 'lecture',
        links: [
          {
            label: 'Which word comes next?',
            url: viz(4, 'next-word'),
            description:
              'A small writer for the made-up language first. Then what real sentences need beyond attention, until the whole transformer stands in one diagram.',
          },
        ],
      },
      { time: '10:00', title: 'Coffee break, until 10:30', type: 'break' },
      { time: '10:30', title: 'Large language models, part 1', type: 'lecture' },
      { time: '11:00', title: '', type: 'exercise' },
      {
        time: '11:30',
        title: 'Large language models, part 2; tabular foundation models',
        type: 'lecture',
      },
      { time: '12:00', title: 'Lunch break, until 13:00', type: 'break' },
      { time: '13:00', title: 'Validation of foundation models', type: 'lecture' },
      { time: '14:00', title: '', type: 'exercise' },
      { time: '15:00', title: 'Mixture of experts and efficient inference', type: 'lecture' },
      { time: '15:30', title: 'Coffee break, until 16:00', type: 'break' },
      { time: '16:00', title: 'Vision transformers', type: 'lecture' },
      { time: '16:30', title: '', type: 'exercise' },
      { time: '17:00', title: 'End of the day', type: 'break' },
    ],
    resources: [
      {
        group: 'Visualizations',
        label: 'Attention: a cat, a duck and a fish',
        url: viz(4, 'wuggish'),
      },
      {
        group: 'Visualizations',
        label: 'Transformers: which word comes next?',
        url: viz(4, 'next-word'),
      },
    ],
    // Empty: no notebook is out yet. The links above get their colours and descriptions.
    exercises: [],
  },
  {
    id: 'd5',
    number: 5,
    block: 2,
    title: 'Agents',
    theme: 'RLHF, reasoning models, agentic AI, distributed training, validation of agents',
    dateISO: '2027-03-23',
    agenda: [
      { time: '09:00', title: 'Post-training of foundation models: RLHF', type: 'lecture' },
      { time: '10:00', title: 'Coffee break, until 10:30', type: 'break' },
      {
        time: '10:30',
        title: 'Reasoning models',
        type: 'lecture',
        links: [
          {
            label: 'The shell game',
            url: viz(5, 'shell-game'),
            description:
              'Which cup hides the ball? A robot imitates people who mostly guess. Then a small program checks its answers, and it learns to think before it answers.',
          },
        ],
      },
      { time: '11:00', title: '', type: 'exercise' },
      {
        time: '11:30',
        title: 'Agentic AI',
        type: 'lecture',
        links: [
          {
            label: 'The stolen recipe: a game',
            url: viz(5, 'stolen-recipe'),
            description:
              'A robot spy looks for a stolen fondue recipe in a hotel. Play the spy yourself, then watch a language model do it.',
          },
          {
            label: 'Inside the robot',
            url: viz(5, 'inside-the-robot'),
            description:
              'We open the robot spy of the game: a language model that reads and writes, and a program that looks, asks and acts. Then the same agent with mail and calendar, and its code.',
          },
        ],
      },
      { time: '12:00', title: 'Lunch break, until 13:00', type: 'break' },
      {
        time: '13:00',
        title: 'Distributed training across GPUs',
        type: 'lecture',
        links: [
          {
            label: 'Reply all',
            url: viz(5, 'reply-all'),
            description:
              'What does an e-mail to all colleagues cost? An inner product, then a matrix product, cut into pieces for many computers.',
          },
          {
            label: 'The laundry room',
            url: viz(5, 'laundry-room'),
            description:
              'A laundry room explains a supercomputer: what it computes at once, how the numbers travel, how a job gets its turn, and what it costs.',
          },
          {
            label: 'One board, two children',
            url: viz(5, 'one-board-two-children'),
            description:
              'How many minutes does each part of a cupboard take? Linear regression with gradient descent, cut into pieces for 24 computers.',
          },
          {
            label: 'Please find attached',
            url: viz(5, 'please-find-attached'),
            description:
              'An assistant learns to write e-mails. Its network is trained on many computers: copies that add their gradients in a ring, and layers on an assembly line.',
          },
        ],
      },
      { time: '14:00', title: '', type: 'exercise' },
      { time: '15:00', title: 'Validation of agents', type: 'lecture' },
      { time: '15:30', title: 'Coffee break, until 16:00', type: 'break' },
      { time: '16:00', title: '', type: 'exercise' },
      { time: '17:00', title: 'End of the day', type: 'break' },
    ],
    resources: [
      {
        group: 'Visualizations',
        label: 'Reasoning models: the shell game',
        url: viz(5, 'shell-game'),
      },
      {
        group: 'Visualizations',
        label: 'Agentic AI: the stolen recipe, a game',
        url: viz(5, 'stolen-recipe'),
      },
      {
        group: 'Visualizations',
        label: 'Agentic AI: inside the robot',
        url: viz(5, 'inside-the-robot'),
      },
      {
        group: 'Visualizations',
        label: 'Distributed training: reply all',
        url: viz(5, 'reply-all'),
      },
      {
        group: 'Visualizations',
        label: 'Distributed training: the laundry room',
        url: viz(5, 'laundry-room'),
      },
      {
        group: 'Visualizations',
        label: 'Distributed training: one board, two children',
        url: viz(5, 'one-board-two-children'),
      },
      {
        group: 'Visualizations',
        label: 'Distributed training: please find attached',
        url: viz(5, 'please-find-attached'),
      },
    ],
    exercises: [
      {
        time: '11:00',
        title: 'The shell game',
        summary:
          'Train the robot of the lecture to think, four tasks: write the check of its answers, compute the weights of its texts, put them into the loss, fill in one round of the training.',
        url: colab('d5-cx-public', 'shell-game/shell_game.ipynb'),
        level: 'easy',
        rank: 1,
      },
      {
        time: '14:00',
        title: 'The stolen recipe: build an agent',
        summary:
          'Build the robot spy of the game with a small language model, three tasks: write the four steps of its loop, take something away and look at what the robot does, write a mission of your own.',
        url: colab('d5-cx-public', 'stolen-recipe/stolen_recipe.ipynb'),
        level: 'easy',
        rank: 2,
      },
    ],
  },
];

export const getDay = (id: string): CourseDay | undefined => days.find((d) => d.id === id);

export const daysOfBlock = (block: number): CourseDay[] => days.filter((d) => d.block === block);
