import type { Story } from '../stories'

export const enkode: Story = {
  slug: 'enkode',
  title: 'Enkode',
  chapters: [
    {
      id: 'enkode',
      title: 'Enkode',
      passages: [
        {
          scene: 'enkode',
          size: 'cover',
          lead: 'Enkode',
          text: 'Think Google Classroom, built for computer science.'
        }
      ]
    },
    {
      id: 'problem',
      title: 'The Problem',
      passages: [
        {
          scene: 'classroom',
          lead: 'I was a *teaching assistant* for a few computer science classes.',
          text: 'As a student, I’d only ever seen one side of a programming assignment. As a TA, I got to see both.'
        },
        {
          scene: 'handoff',
          above: 'A teacher wanted to give everyone a few files to get them started. A student wanted to open those files, write some code and turn it in.',
          lead: 'Then the teacher needed to be able to *run it.*'
        },
        {
          scene: 'clutter',
          theme: 'peach',
          lead: 'I figured that was *the bare minimum.*',
          text: 'Somehow, the software we used was incredibly complicated for teachers and students alike, and it could barely do those three things.'
        },
        {
          scene: 'shutdown',
          theme: 'night',
          lead: 'Then Replit shut down *Teams for Education.*',
          text: 'We’d been using it in our classes. All of a sudden, we had to find something else.'
        },
        {
          scene: 'alternatives',
          above: 'Every alternative we looked at had its own set of problems. As we scrambled to find a replacement, we kept coming back to the same question.',
          lead: 'Could we *make this work* for our classes?'
        }
      ]
    },
    {
      id: 'building',
      title: 'Building Enkode',
      passages: [
        {
          scene: 'newProject',
          above: 'Somewhere along the way, I had a thought.',
          lead: 'What if I just *built it myself?*',
          text: 'That’s how I came up with Enkode.'
        },
        {
          scene: 'runButton',
          lead: 'I had the idea before AI got *really good at writing code.*',
          text: 'Take the Run button. I knew how to run my own programs. How was I going to let an entire class run code I’d never seen, all at once?'
        },
        {
          scene: 'workspace',
          lead: 'I started with *the assignment.*',
          text: 'A teacher could put together a set of starter files once. The moment a student opened the assignment, they’d have their own copy, ready to go.'
        }
      ]
    },
    {
      id: 'technology',
      title: 'What I Built',
      passages: [
        {
          scene: 'editor',
          theme: 'night',
          lead: 'I built the editor *right into the assignment.*',
          text: 'Students could write and run Python or Java in their browser. When they hit Submit, their teacher could open the same files and run the program right there.'
        },
        {
          scene: 'tests',
          theme: 'night',
          lead: 'Then there was *grading.*',
          text: 'If a teacher wanted to see how everyone’s program handled three different inputs, they’d have to try those inputs over and over again. I built an autograder so they could enter them once.'
        },
        {
          scene: 'history',
          theme: 'night',
          lead: 'I also wanted teachers to see *how a student got there.*',
          text: 'So I built an edit history. A teacher could go back to a particular change and see the student’s code before and after, side by side.'
        }
      ]
    },
    {
      id: 'stack',
      title: 'The Tech Stack',
      passages: [
        {
          scene: 'frontend',
          lead: 'Back to that *Run button.*',
          text: 'Here’s how it works in Enkode today. I built the classroom in TypeScript with React and Next.js. I embedded Monaco, the code editor, so students could work right alongside the instructions.'
        },
        {
          scene: 'backend',
          lead: 'Say you fix a typo and *immediately hit Run.*',
          text: 'I used Convex to autosave each student’s work. But the last save might still have that typo. So I made the editor send the latest version of every file along with the Run request.'
        },
        {
          scene: 'sandbox',
          lead: 'What if somebody writes a loop that *never ends?*',
          text: 'I used Piston to run each program in its own sandbox. I set a two-second limit on execution. That way, I could stop one student’s runaway program while everyone else kept working.'
        },
        {
          scene: 'testBuilder',
          lead: 'I eventually found a use for *AI in Enkode,* too.',
          text: 'I built a tool that uses Gemini to suggest test cases from the assignment. The teacher picks which ones to keep. Enkode runs the code and checks the results against those answers.'
        }
      ]
    },
    {
      id: 'impact',
      title: 'The Impact',
      passages: [
        {
          scene: 'teacher',
          above: 'I still remember showing one of my teachers how Enkode could run his tests on every submission in the class.',
          lead: 'I wish you could’ve seen *how happy he was.*'
        },
        {
          scene: 'hours',
          theme: 'mint',
          above: 'He could finally stop fighting the software and checking the same answers over and over.',
          lead: 'He could spend that time *teaching.*',
          figures: [{ value: '10+ hours', label: 'Per teacher per week, estimated' }]
        },
        {
          scene: 'feedback',
          lead: 'Students could get feedback *while they were still writing the program.*',
          text: 'If a test failed, they could see what their program printed next to what their teacher expected. They could change a line and try again, right then and there.'
        },
        {
          scene: 'hello',
          above: 'It comes back to what I wanted for the students I worked with as a TA.',
          lead: 'The hardest part of a programming assignment should be *the programming.*'
        }
      ]
    }
  ]
}
