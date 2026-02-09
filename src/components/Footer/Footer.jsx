import "./Footer.scss";

function Footer() {
  const getYear = () => {
    return new Date().getFullYear();
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__wrap">
          <p>© {getYear()} Авторские права на текст</p>
          <a className="footer__link" href="https://t.me/ndwmnt">
            https://t.me/ndwmnt
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
