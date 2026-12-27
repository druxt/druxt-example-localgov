import { DESIGNS } from '.'

/**
 * The choice of design, as the example tools draw it: in a row in a wide bar,
 * and in a menu in a narrower one. The same pages from the same Drupal, drawn
 * by another government's design system. With no JavaScript the choice is in
 * the page's address, as `?design=`.
 */
export default {
  title: 'Design',
  heading: 'Same Drupal, drawn as',
  name: 'design',
  choices: DESIGNS.map(({ country, id, name }) => ({ id, title: country, detail: name })),
  current: ({ $design }) => $design.id,
  choose: (id, { $design }) => $design.choose(id),
}
