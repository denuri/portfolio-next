import { site } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer theme-choc">
      <div className="wrapper footer-inner">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
