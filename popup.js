const api = globalThis.browser ?? globalThis.chrome;

const champTitre = document.getElementById("titre");
const champDomaine = document.getElementById("domaine");
const message = document.getElementById("message");

async function afficher() {
  let onglet;
  try {
    const onglets = await api.tabs.query({ active: true, currentWindow: true });
    onglet = onglets[0];
  } catch (erreur) {
    onglet = undefined;
  }

  // Sur une page interne, l'URL peut être absente ou non http(s).
  let url = null;
  try {
    url = new URL(onglet?.url);
  } catch (erreur) {
    url = null;
  }

  if (!url || (url.protocol !== "http:" && url.protocol !== "https:")) {
    champTitre.textContent = "Non disponible";
    champDomaine.textContent = "Non disponible";
    message.textContent =
      "Cette page est interne au navigateur (chrome://, about:, boutique d'extensions...). " +
      "Ouvrez un site en http ou https dans l'onglet, puis cliquez de nouveau sur l'icône de l'extension.";
    return;
  }

  const titre = (onglet.title ?? "").trim();
  champTitre.textContent = titre || "Titre indisponible";
  champDomaine.textContent = url.hostname;
}

afficher();
