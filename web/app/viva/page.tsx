import type { Metadata } from 'next';
import VivaDeck from '@/components/VivaDeck';
export const metadata: Metadata = { title: 'Viva cards', description: 'Practise vivas and essays: answer out loud, reveal the marking points, mark yourself honestly.' };
export default function Viva() {
  return (
    <main>
      <h1>Viva cards</h1>
      <p className="lead">Read the question. Answer <span className="hl">out loud</span>. Then reveal the marking points and tick what you actually said.</p>
      <VivaDeck />
    </main>
  );
}
