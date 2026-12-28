(() => {
  "use strict";
  const buildFooter = () => {
    const footer = document.querySelector("footer");
    if (!footer || footer.querySelector(".beyond-footer-navigation")) return;
    const groups = [
      {title:"Explore",links:[
        ["Home","index.html"],["About the Book","about-book.html"],["Table of Contents","table-of-contents.html"],
        ["Introduction","introduction.html"],["Resources","resources.html"],["About the Author","about-author.html"],
        ["Instructor Access","instructor-access.html"],["Contact","contact.html"]
      ]},
      {title:"The Journey",links:[
        ["Part One","part-one.html"],["Part Two","part-two.html"],["Part Three","part-three.html"],["Part Four","part-four.html"],
        ["Chapter 1","chapter-1.html"],["Chapter 1 Study Guide","chapter-1-study.html"],
        ["Chapter 2","chapter-2.html"],["Chapter 2 Study Guide","chapter-2-study.html"],
        ["Chapter 3","chapter-3.html"],["Chapter 3 Study Guide","chapter-3-study.html"],
        ["Chapter 4","chapter-4.html"],["Chapter 4 Study Guide","chapter-4-study.html"],
        ["Chapter 5","chapter-5.html"],["Chapter 5 Study Guide","chapter-5-study.html"],
        ["Chapter 6","chapter-6.html"],["Chapter 6 Study Guide","chapter-6-study.html"],
        ["Chapter 7","chapter-7.html"],["Chapter 7 Study Guide","chapter-7-study.html"],
        ["Chapter 8","chapter-8.html"],["Chapter 8 Study Guide","chapter-8-study.html"],
        ["Conclusion","conclusion.html"]
      ]},
      {title:"Publication",links:[
        ["Copyright","copyright.html"],["Privacy","privacy.html"],["Terms","terms.html"]
      ]}
    ];
    const nav = document.createElement("nav");
    nav.className = "beyond-footer-navigation";
    nav.setAttribute("aria-label","Book, study, and publication navigation");
    const current = location.pathname.split("/").pop() || "index.html";
    groups.forEach(group => {
      const section = document.createElement("section");
      section.className = "beyond-footer-group";
      const heading = document.createElement("h2");
      heading.textContent = group.title;
      section.appendChild(heading);
      const list = document.createElement("div");
      list.className = "beyond-footer-links";
      group.links.forEach(([label,href]) => {
        if ([...footer.querySelectorAll("a")].some(existing => existing.getAttribute("href") === href)) return;
        const a = document.createElement("a");
        a.href = href;
        a.textContent = label;
        if (current === href) a.setAttribute("aria-current","page");
        list.appendChild(a);
      });
      section.appendChild(list);
      nav.appendChild(section);
    });
    footer.appendChild(nav);
    const style = document.createElement("style");
    style.textContent = `
      .beyond-footer-navigation{flex:1 0 100%;width:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:26px 34px;margin:22px 0 4px;padding-top:24px;border-top:1px solid rgba(216,183,106,.5);text-align:left}
      .beyond-footer-group h2{margin:0 0 12px;color:#d8b76a;font:700 .75rem/1.4 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}
      .beyond-footer-links{display:flex;flex-direction:column;align-items:flex-start;gap:8px}
      .beyond-footer-links a{color:#f5ead4;font: .9rem/1.5 Arial,sans-serif;text-decoration:none}
      .beyond-footer-links a:hover,.beyond-footer-links a:focus-visible{color:#f0d99d;text-decoration:underline;text-underline-offset:3px}
      .beyond-footer-links a[aria-current="page"]{font-weight:700;color:#f0d99d}
      @media(max-width:650px){.beyond-footer-navigation{grid-template-columns:1fr 1fr;gap:22px 18px}.beyond-footer-group h2{font-size:.7rem}.beyond-footer-links a{font-size:.85rem}}
      @media(max-width:390px){.beyond-footer-navigation{grid-template-columns:1fr}}
    `;
    document.head.appendChild(style);
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",buildFooter,{once:true});
  else buildFooter();
})();