import { m } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/** The one motion primitive on the site: a quiet fade-up as content enters view. */
const Reveal = ({ as = "div", delay = 0, className = "", children, ...rest }) => {
  const Component = m[as];
  return (
    <Component
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Reveal;
