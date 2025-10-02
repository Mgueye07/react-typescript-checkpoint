// ============================================================================
// Conversion de Composants React de JavaScript vers TypeScript
// ============================================================================
// Ce document regroupe deux exemples : 
// 1. Composant fonctionnel (Greeting)
// 2. Composant de classe (Counter) + version moderne en hooks
// Chaque étape est expliquée en commentaire pour illustrer les bonnes pratiques
// ============================================================================

import React, { Component, useState } from 'react';

// ============================================================================
// EXEMPLE 1 : Composant Fonctionnel (Greeting)
// ============================================================================

// Original JavaScript code :
// const Greeting = ({ name }) => {
//   return <div>Hello, {name}!</div>;
// };
// export default Greeting;

// ---------------------- Conversion TypeScript ----------------------

// Étape 1 : Définir une interface pour les props
// Cela apporte la sécurité de type et l'autocomplétion
interface GreetingProps {
  name: string; // La prop "name" doit être une chaîne
}

// Étape 2 : Définir le type du composant
// React.FC<GreetingProps> permet d'inférer automatiquement les props et le type de retour
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Étape 3 : La logique du composant reste identique, mais maintenant typée
  return <div>Hello, {name}!</div>;
};

// Étape 4 : Export du composant (inchangé)
export default Greeting;

// ============================================================================
// EXEMPLE 2 : Composant de Classe (Counter)
// ============================================================================

// Original JavaScript code :
// class Counter extends Component {
//   state = { count: 0 };
//   increment = () => {
//     this.setState({ count: this.state.count + 1 });
//   };
//   render() {
//     return (
//       <div>
//         <p>Count: {this.state.count}</p>
//         <button onClick={this.increment}>Increment</button>
//       </div>
//     );
//   }
// }

// ---------------------- Conversion TypeScript ----------------------

// Étape 1 : Interface pour le state
// Cela permet de s'assurer que l'état reste toujours cohérent
interface CounterState {
  count: number; // le compteur est un nombre
}

// Étape 2 : Interface pour les props (vide dans ce cas)
// Bonne pratique même si le composant n'a pas de props
interface CounterProps {}

// Étape 3 : Définir la classe avec types génériques : Component<Props, State>
class Counter extends Component<CounterProps, CounterState> {
  // Étape 4 : Définir l'état avec typage explicite
  state: CounterState = {
    count: 0
  };

  // Étape 5 : Définir la méthode comme fonction fléchée
  // TypeScript infère "void" comme type de retour
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // Étape 6 : Typage explicite du rendu
  render(): React.ReactNode {
    // Étape 7 : Correction du return (erreur de syntaxe JS originale)
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Export du composant de classe
export { Counter };

// ============================================================================
// EXEMPLE 3 : Approche Moderne (Counter en Hooks)
// ============================================================================

// Version recommandée en TypeScript avec useState
// Plus simple et plus lisible que les classes

// Interface des props (vide ici, mais utile pour la scalabilité)
interface CounterHookProps {}

const CounterHook: React.FC<CounterHookProps> = () => {
  // useState avec typage explicite
  const [count, setCount] = useState<number>(0);

  // Fonction d'incrémentation
  const increment = (): void => {
    // utilisation de prevCount pour éviter les erreurs liées à l'état précédent
    setCount(prevCount => prevCount + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
};

// Export du composant fonctionnel moderne
export { CounterHook };

// ============================================================================
// FIN DU DOCUMENT
// ============================================================================
// Résumé :
// - Greeting illustre la conversion d'un composant fonctionnel simple
// - Counter (classe) illustre l'utilisation des interfaces Props/State
// - CounterHook montre la meilleure pratique moderne avec useState et TypeScript
// ============================================================================
