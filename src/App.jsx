// Importe les hooks React : useState pour gérer l'état, useEffect pour les effets de bord
import { useEffect, useState } from "react";
// Importe la fonction getUser qui récupère un utilisateur depuis l'API
import { getUser } from "./getUser";

function App() {
  // Déclare un state 'user' initialisé à null
  // 'user' contiendra les données de l'utilisateur récupéré
  const [user, setUser] = useState(null);

  // useEffect s'exécute une seule fois au montage du composant ([])
  useEffect(() => {
    // Fonction asynchrone pour charger l'utilisateur
    async function loadUser() {
      // Appelle getUser() et attend que la promesse se résolve
      const u = await getUser();
      // Met à jour le state 'user' avec les données récupérées
      setUser(u);
    }

    // Appelle la fonction loadUser()
    loadUser();
  }, []); // tableau vide = effet exécuté uniquement au montage

  // Si user est null, afficher un message de chargement
  if (!user) {
    return <div>Chargement...</div>;
  }

  // Si user est défini, afficher les informations de l'utilisateur
  return (
    <div>
      <h1>Utilisateur chargé :</h1>

      {/* Photo de l'utilisateur */}
      <img src={user.picture.large} alt="User" />

      {/* Nom complet */}
      <p>{user.name.first} {user.name.last}</p>

      {/* Email */}
      <p>Email : {user.email}</p>

      {/* Pays */}
      <p>Pays : {user.location.country}</p>
    </div>
  );
}

// On exporte le composant App pour l'utiliser
export default App;
