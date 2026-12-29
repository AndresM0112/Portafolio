import "../../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
        <div className="footer__container">
            <p>© {new Date().getFullYear()} Andrés Murillo</p>
            <a href="#inicio" className="footer__top">Volver arriba</a>
        </div>
    </footer>
  )
}

export default Footer
