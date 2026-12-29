// The site's own words, for its buttons and its labels. Everything else a reader
// sees is Drupal's. A component has them as $words.
const WORDS = {
  alert: { hide: 'Hide', less: 'Less', more: 'More' },
  find: {
    button: 'Find a service',
    found: (count) => (count === 1 ? '1 service' : `${count} services`),
    go: 'Search',
    none: 'No service has that name.',
    question: 'What are you looking for?',
  },
  menu: 'Menu',
  news: { all: 'All news', related: 'Related news' },
  page: { contents: 'On this page', tasks: 'Popular tasks' },
  steps: {
    all: (count) => `All ${count} steps are done`,
    back: 'Back to the guide',
    done: 'Done',
    following: 'The guide you are following',
    here: 'You are here',
    mark: 'Mark as done',
    next: (title) => `Next: ${title}`,
    nextStep: (number, title) => `Next is step ${number}: ${title}`,
    of: (guide, number, count) => `${guide}: step ${number} of ${count}`,
    progress: (done, count) => `${done} of ${count} done`,
    stop: 'Stop following this guide',
    title: 'Step by step',
    todo: 'To do',
    unmark: 'Mark as not done',
  },
}

export default (context, inject) => {
  inject('words', WORDS)
}
