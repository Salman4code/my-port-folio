const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer>
      <p>© {year} Salman Khan. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
