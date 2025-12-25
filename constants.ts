
import { CourseModule } from './types';

export const COURSE_OUTLINE: CourseModule[] = [
  {
    id: 'part1',
    title: 'Part 1: Sentences by Purpose (Function)',
    parts: [
      { id: 'assertive', title: 'Assertive / Declarative Sentences', isCompleted: false },
      { id: 'interrogative', title: 'Interrogative Sentences', isCompleted: false },
      { id: 'imperative', title: 'Imperative Sentences', isCompleted: false },
      { id: 'exclamatory', title: 'Exclamatory Sentences', isCompleted: false }
    ]
  },
  {
    id: 'part2',
    title: 'Part 2: Sentences by Structure',
    parts: [
      { id: 'simple-sentences', title: 'Simple Sentences', isCompleted: false },
      { id: 'compound-sentences', title: 'Compound Sentences', isCompleted: false },
      { id: 'complex-sentences', title: 'Complex Sentences', isCompleted: false },
      { id: 'compound-complex', title: 'Compound-Complex Sentences', isCompleted: false }
    ]
  },
  {
    id: 'part3',
    title: 'Part 3: Sentences by Voice',
    parts: [
      { id: 'active-passive', title: 'Active & Passive Voice', isCompleted: false }
    ]
  },
  {
    id: 'part4',
    title: 'Part 4: Sentences by Tense',
    parts: [
      { id: 'present-tenses', title: 'Present Tenses (All types)', isCompleted: false },
      { id: 'past-tenses', title: 'Past Tenses (All types)', isCompleted: false },
      { id: 'future-tenses', title: 'Future Tenses (All types)', isCompleted: false }
    ]
  },
  {
    id: 'part5',
    title: 'Part 5: Sentences by Meaning & Use',
    parts: [
      { id: 'affirmative-negative', title: 'Affirmative & Negative', isCompleted: false },
      { id: 'conditionals', title: 'Conditional Sentences (0-3)', isCompleted: false },
      { id: 'modals', title: 'Modal Sentences (Can, Should...)', isCompleted: false },
      { id: 'causative', title: 'Causative Sentences (Have/Get)', isCompleted: false }
    ]
  },
  {
    id: 'part6',
    title: 'Part 6: Special & Advanced Types',
    parts: [
      { id: 'advanced-structures', title: 'Emphatic, Inverted & Elliptical', isCompleted: false },
      { id: 'relative-clauses', title: 'Relative & Noun Clauses', isCompleted: false }
    ]
  }
];
