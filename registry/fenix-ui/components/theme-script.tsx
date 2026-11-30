const THEME_CSS_KEY = "fenix-theme-css";
const THEME_STYLE_ID = "fenix-theme";

const source = `(function(){try{var c=localStorage.getItem("${THEME_CSS_KEY}");if(!c)return;var s=document.createElement("style");s.id="${THEME_STYLE_ID}";s.textContent=c;document.head.appendChild(s)}catch(e){}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: source }} />;
}

export { THEME_CSS_KEY, THEME_STYLE_ID };
