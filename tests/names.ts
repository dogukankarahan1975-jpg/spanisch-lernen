// Eigennamen, die in spanischen Texten ohne Einführung vorkommen dürfen (Personen, Städte).
export const NAMES = new Set(
  [
    // Spanische Vor- und Nachnamen
    'Carmen', 'Lucía', 'María', 'Ana', 'José', 'Javier', 'Pablo', 'Pedro', 'Sergio', 'Elena', 'Laura', 'Miguel',
    'Juan', 'Isabel', 'Marta', 'Carlos', 'Sofía', 'Lucas', 'Pilar', 'Antonio', 'Manuel', 'Raúl', 'Alba', 'Diego',
    'García', 'López', 'Martínez', 'Fernández', 'Rodríguez', 'Sánchez', 'Pérez', 'Gómez',
    // Deutsche Namen
    'Anna', 'Thomas', 'Lena', 'Peter', 'Julia', 'Max', 'Weber', 'Müller', 'Schmidt', 'Fischer', 'Klaus', 'Sabine',
    // Spanische Städte
    'Madrid', 'Barcelona', 'Sevilla', 'Valencia', 'Málaga', 'Bilbao', 'Granada', 'Toledo', 'Salamanca', 'Zaragoza', 'Córdoba', 'Cádiz', 'Alicante',
    // Spanische Regionen und Inseln
    'Andalucía', 'Galicia', 'Asturias', 'Mallorca', 'Canarias',
    // Deutschsprachige Städte
    'Viena', 'Zúrich', 'Fráncfort',
    // Deutsche Städte (deutsche und spanische Schreibung)
    'Berlin', 'München', 'Hamburg', 'Köln', 'Berlín', 'Múnich', 'Hamburgo', 'Colonia',
  ].map((n) => n.toLowerCase()),
);
