const Section = ({ children, className = '', id = '', ...props }) => {
  return (
    <section id={id} className={`py-20 px-4 md:px-8 lg:px-16 ${className}`} {...props}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
};

export default Section;
