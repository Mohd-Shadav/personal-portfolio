// skills: names from skills.js. The skills section uses them to show what you also teach.
export const topics = [
  { name: 'C++ programming', skills: ['C++'] },
  { name: 'Python programming', skills: ['Python'] },
  { name: 'HTML, CSS and JavaScript', skills: ['HTML5', 'CSS3', 'JavaScript'] },
  { name: 'React.js', skills: ['React.js'] },
  { name: 'Node.js and Express.js', skills: ['Node.js', 'Express.js'] },
  { name: 'MongoDB', skills: ['MongoDB'] },
  { name: 'Full stack web development', skills: [] },
  { name: 'Interview preparation', skills: [] },
  { name: 'Practical debugging and development workflows', skills: [] },
]

// A short worked example. Swap in one of your own lessons whenever you like.
const loop = (keyword) => [
  `for (${keyword} i = 0; i < 3; i++) {`,
  '  setTimeout(() => {',
  '    console.log(i)',
  '  }, 100)',
  '}',
]

export const lesson = {
  title: 'What does this loop print?',
  steps: [
    {
      code: loop('var'),
      focus: [0, 1, 2, 3, 4],
      output: null,
      note: 'Read it before you run it. The loop counts 0, 1, 2, so that is what it should print. Write your guess down.',
    },
    {
      code: loop('var'),
      focus: [2],
      output: '3 3 3',
      note: 'Now run it. The guess was wrong, which is useful: something in our picture of the code is missing.',
    },
    {
      code: loop('var'),
      focus: [1, 3],
      output: '3 3 3',
      note: 'Each log waits 100 ms. The loop does not wait. By the time the first log runs, the loop has finished and i is 3.',
    },
    {
      code: loop('var'),
      focus: [0],
      output: '3 3 3',
      note: 'And var makes only one i. All three logs look at that same variable.',
    },
    {
      code: loop('let'),
      focus: [0],
      output: '0 1 2',
      note: 'With let, every turn of the loop gets its own i. One word changes, and now you know why it works.',
    },
  ],
}
