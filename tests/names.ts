// Eigennamen, die in spanischen Texten ohne Einführung vorkommen dürfen (Personen, Städte).
export const NAMES = new Set(
  [
    // Spanische Vor- und Nachnamen
    'Carmen', 'Lucía', 'María', 'Ana', 'José', 'Javier', 'Pablo', 'Pedro', 'Sergio', 'Elena', 'Laura', 'Miguel',
    'Juan', 'Isabel', 'Marta', 'Carlos', 'Sofía', 'Lucas',
    'García', 'López', 'Martínez', 'Fernández', 'Rodríguez', 'Sánchez', 'Pérez', 'Gómez',
    // Deutsche Namen
    'Anna', 'Thomas', 'Lena', 'Peter', 'Julia', 'Max',
    // Spanische Städte
    'Madrid', 'Barcelona', 'Sevilla', 'Valencia', 'Málaga', 'Bilbao', 'Granada', 'Toledo', 'Salamanca',
    // Deutsche Städte (deutsche und spanische Schreibung)
    'Berlin', 'München', 'Hamburg', 'Köln', 'Berlín', 'Múnich', 'Hamburgo', 'Colonia',
  ].map((n) => n.toLowerCase()),
);
