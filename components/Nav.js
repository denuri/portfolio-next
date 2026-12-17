import { site } from "../data/content";

// "home" is "/" on other pages, so the links return to the homepage sections
export default function Nav({ home = "" }) {
  return (
    <nav className="nav theme-choc">
      <div className="nav-inner">
        <a href={home ? "/" : "#top"} className="nav-logo">{site.name}</a>
        {/* plain links on purpose: they jump to sections of the homepage */}
        <ul className="nav-links">
          <li><a href={`${home}#about`}>About</a></li>
          <li><a href={`${home}#skills`}>Skills</a></li>
          <li><a href={`${home}#work`}>UI/UX work</a></li>
          <li><a href={`${home}#playground`}>Creative work</a></li>
          <li><a href={`${home}#contact`}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
