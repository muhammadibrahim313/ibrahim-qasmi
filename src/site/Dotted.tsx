import { Fragment } from 'react';

/** A heading in which the dot of every i is one of my dots. The text stays normal text for search engines and screen readers. */
const Dotted = ({ children }: { children: string }) => (
  <>{children.split(/([ij])/).map((part, n) => (n % 2 ? <span className="i" key={n}>{part}</span> : <Fragment key={n}>{part}</Fragment>))}</>
);
export default Dotted;
