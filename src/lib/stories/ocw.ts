import type { Story } from '../stories'

export const ocw: Story = {
  slug: 'ocw',
  title: 'OpenCourseWare',
  chapters: [
    {
      id: 'ocw',
      title: 'OCW',
      passages: [
        {
          scene: 'cover',
          size: 'cover',
          lead: 'OCW',
          text: 'I co-founded OpenCourseWare to give students everywhere free study materials made for the classes at their own schools.'
        },
        {
          scene: 'origin',
          lead: 'It didn’t start quite *that ambitiously.*'
        }
      ]
    },
    {
      id: 'problem',
      title: 'The Problem',
      passages: [
        {
          scene: 'study',
          lead: 'I love *self-studying.*',
          text: 'It’s how I taught myself to code, and throughout high school, it often led me to study the contents of courses I never had the opportunity to take.'
        },
        {
          scene: 'notes',
          above: 'I’d ask friends who were taking those classes to send me their assignments, notes, and study materials.',
          lead: 'Over time, I developed a bit of a reputation for having an *absurd collection* of resources from just about every class my high school offered.'
        },
        {
          scene: 'question',
          theme: 'night',
          lead: 'One late spring evening, a friend asked me if I had any resources for *precalculus.*',
          text: 'He was hoping to teach himself the material over summer break, test out of the class, and go straight into AP Calculus.'
        },
        {
          scene: 'missing',
          theme: 'night',
          lead: 'Surprisingly, *I didn’t.*',
          text: 'So I asked around, and just about everyone gave me the same answer.'
        },
        {
          scene: 'tuition',
          theme: 'peach',
          lead: '“Enroll in this tutoring program.”',
          text: 'As it turned out, a former teacher at my high school had left to start a private tutoring company.'
        },
        {
          scene: 'price',
          theme: 'peach',
          lead: 'For *a few thousand dollars*, you could get access to materials specifically tailored to the courses offered at my school.',
          text: 'Plenty of students paid for these programs, giving them a significant advantage when it came time to take the placement exams.'
        },
        {
          scene: 'refuse',
          theme: 'peach',
          lead: 'This *didn’t sit right* with me.',
          text: 'I’ve always believed that education should be a level playing field. Whether my friend could take AP Calculus the following year shouldn’t have anything to do with whether his parents could afford to spend a few thousand dollars on a summer course.'
        },
        {
          scene: 'idea',
          above: 'I spent the next few days learning about all the educational resources students at my school could buy their way into.',
          lead: 'Then came *an idea.*'
        }
      ]
    },
    {
      id: 'building',
      title: 'Building OCW',
      passages: [
        {
          scene: 'free',
          theme: 'mint',
          above: 'Over the next few years, I took on what seemed, at the time, like a monumental undertaking. I wanted to put together the single best collection of educational resources available anywhere on the internet for students at my school.',
          lead: 'And I wanted to make it *entirely free.*'
        },
        {
          scene: 'team',
          lead: 'I started approaching some of the *smartest people* I knew.',
          text: 'The friends who were years ahead of their peers in math and had already exhausted the course offerings at our school.'
        },
        {
          scene: 'write',
          lead: '*One by one,* I convinced them to join me.',
          text: 'They agreed to work with faculty, write original materials, and curate the best resources they could find for the classes they’d taken.'
        },
        {
          scene: 'equal',
          above: 'The goal was simple.',
          lead: '*No student* at our school should ever be at an academic disadvantage because they couldn’t afford a course.'
        },
        {
          scene: 'library',
          lead: 'What started as a small group of friends writing resources for math classes gradually expanded into other subjects, and eventually, *other schools.*',
          text: 'We brought teachers from our own school and others into the initiative, too.'
        }
      ]
    },
    {
      id: 'technology',
      title: 'What I Built',
      passages: [
        {
          scene: 'spread',
          lead: 'As the initiative grew, so did the challenge of managing and *distributing* everything we were creating.'
        },
        {
          scene: 'site',
          theme: 'night',
          lead: 'As lead developer, *I built the site* our contributors used to publish their work.',
          text: 'I set up role-based permissions so contributors could manage their own courses. I also built a custom content delivery network to get their materials to students.',
          link: { title: 'See the code on GitHub', href: 'https://github.com/not-ani/ocw-rewrite' }
        },
        {
          scene: 'code',
          theme: 'night',
          above: 'This was before the advent of modern AI coding tools.',
          lead: 'I was still in high school, figuring out how to build much of this *as I went.*'
        }
      ]
    },
    {
      id: 'impact',
      title: 'The Impact',
      passages: [
        {
          scene: 'network',
          theme: 'mint',
          lead: 'OCW grew from one school to *five.*',
          figures: [
            { value: '4,000+', label: 'users' },
            { value: '20,000+', label: 'views' }
          ],
          link: { title: 'See the partner schools', href: 'https://www.ocwproject.org/' }
        },
        {
          scene: 'end',
          above: 'I used to ask friends to send me their notes.',
          lead: 'With OCW, you didn’t have to *know someone* in the class.',
          text: 'At Cherry Creek, a student could spend the summer working through our AP Calculus materials for free, before the first day of class.',
          link: { title: 'How we brought OCW to more schools', href: '/writing/ocw-is-changing' }
        }
      ]
    }
  ]
}
