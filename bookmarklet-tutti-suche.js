javascript: (() => {
  let csv = ``;
  document.querySelectorAll(`div h2 a`).forEach((a) => {
    let plz = a.parentNode.previousSibling.innerText.split(`,`)[1].trim();
    let url = a.href.trim();
    if (plz.length === 4 && url !== ``) {
      csv += `${plz},${url}\n`;
    }
  });
  let blob = new Blob([csv], { type: `text/csv` });
  let a = document.createElement(`a`);
  a.href = URL.createObjectURL(blob);
  a.download = `daten.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
})();


