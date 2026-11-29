
const styles = `
#root {
  width: 100%;
  max-width: 414px;
}

.back {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.link-btn {
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
}

.home-box {
  text-align: center;
  padding-top: 200px;
}

.home-box h1 {
  margin-top: 20px;
}
`;

const styleElement = document.createElement("style");
styleElement.textContent = styles;
document.head.appendChild(styleElement);

export {};
