import { useParams, Navigate } from 'react-router-dom';
import { DECKS, DECK_ALIASES } from '../data/decks/index.js';
import KambrelDeckPage from '../kambrel/KambrelDeckPage.jsx';

export default function PitchDeckPage() {
  const { deckId } = useParams();
  const deck = DECKS[DECK_ALIASES[deckId] || deckId];
  if (!deck) return <Navigate to="/pitch" replace />;
  return <KambrelDeckPage key={deck.id} deck={deck} />;
}
