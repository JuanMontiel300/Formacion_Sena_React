export const fallbackCountries = [
  'Antigua and Barbuda',
  'Argentina',
  'Bahamas',
  'Barbados',
  'Belize',
  'Bolivia',
  'Brazil',
  'Canada',
  'Chile',
  'Colombia',
  'Costa Rica',
  'Cuba',
  'Dominica',
  'Dominican Republic',
  'Ecuador',
  'El Salvador',
  'Grenada',
  'Guatemala',
  'Guyana',
  'Haiti',
  'Honduras',
  'Jamaica',
  'Mexico',
  'Nicaragua',
  'Panama',
  'Paraguay',
  'Peru',
  'Saint Kitts and Nevis',
  'Saint Lucia',
  'Saint Vincent and the Grenadines',
  'Suriname',
  'Trinidad and Tobago',
  'United States',
  'Uruguay',
  'Venezuela',
].map((name) => ({ name: { common: name } }));

export const fetchCountries = () =>
  fetch('https://restcountries.com/v3.1/region/americas')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`No fue posible cargar los países: ${response.status}`);
      }

      return response.json();
    })
    .then((countries) => {
      if (!Array.isArray(countries)) {
        throw new Error('La respuesta de países no tiene el formato esperado.');
      }

      return countries;
    });