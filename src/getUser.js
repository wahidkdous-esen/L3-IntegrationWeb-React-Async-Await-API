// Exporte une fonction fléchée asynchrone nommée getUser
// Cette fonction va faire des opérations asynchrones et renverra toujours une promesse
export const getUser = async () => { 
  try {
    // Envoie une requête HTTP à l'API Random User pour récupérer 1 utilisateur américain
    // await ne peut être utilisé que dans une fonction "async"
    // Il sert à attendre qu’une promesse soit résolue avant de continuer le code
    const response = await fetch("https://api.randomuser.me/?nat=US&results=1");
    // Transforme la réponse en JSON (objet JavaScript)
    const data = await response.json();
    // Retourne le premier utilisateur du tableau 'results'
    return data.results[0];
  } catch (error) {
    // Si une erreur se produit (réseau, JSON invalide...), affiche l'erreur dans la console
    console.error(error);
    // Retourne null pour indiquer qu'aucun utilisateur n'a été récupéré
    return null;
  }
};
