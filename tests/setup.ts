// Vor jeder Testdatei: alle Stufen-Pakete laden, damit die Registry gefüllt ist
// (in der App erledigt das main.tsx beim Start).
import { loadContent } from '../src/content';

await loadContent();
