const links = document.getElementById("links");
const EMAIL = "amourezel@ukr.net";

const LINKS = [
  {
    label: "ArtStation",
    hint: "Портфоліо робіт",
    url: "https://www.artstation.com/amourezel",
    color: "#ff2d2d",
    icon: "AS"
  },
  {
    label: "LinkedIn",
    hint: "Профіль",
    url: "https://www.linkedin.com/in/ihor-lohvenyuk-1107463a9/",
    color: "#0a66c2",
    icon: "IN"
  },
  {
    label: "Email",
    hint: EMAIL,
    url: `mailto:${EMAIL}`,
    color: "#7a5aff",
    icon: "@",
  },
];

LINKS.forEach(item=>{
  const a=document.createElement("a");
  a.className="linkBtn";
  a.href=item.url;
  a.target="_blank";
  a.rel="noreferrer";
  a.style.setProperty("--stripe",item.color);

  const left=document.createElement("div");
  left.className="left";

  const icon=document.createElement("div");
  icon.className="icon";
  icon.textContent=item.icon;

  const texts=document.createElement("div");
  texts.className="texts";

  const label=document.createElement("div");
  label.className="label";
  label.textContent=item.label;

  const hint=document.createElement("div");
  hint.className="hint";
  hint.textContent=item.hint;

  texts.appendChild(label);
  texts.appendChild(hint);
  left.appendChild(icon);
  left.appendChild(texts);

  const arrow=document.createElement("div");
  arrow.className="arrow";
  arrow.textContent="→";

  a.appendChild(left);
  a.appendChild(arrow);

  links.appendChild(a);
});

document.getElementById("year").textContent=new Date().getFullYear();