const input = document.querySelector('#search-input');
const results = document.querySelector('#results');

const handleInput = debounce(() => {
  const query = input.value.trim();
  if (!query) {
    results.innerHTML = ''; 
    return;
  }

  fetchCountries(query)
    .then(countries => {
      results.innerHTML = ''; 
      if (countries.length > 10) {
        notice({ text: 'Занадто багато результатів. Уточніть запит!' });
      } else if (countries.length >= 2 && countries.length <= 10) {

        results.innerHTML = `<ul>${countries
          .map(c => `<li>${c.name}</li>`)
          .join('')}</ul>`;
      } else if (countries.length === 1) {

        const c = countries[0];
        results.innerHTML = `
          <h2>${c.name}</h2>
          <p>Capital: ${c.capital}</p>
          <p>Population: ${c.population}</p>
          <p>Languages: ${c.languages.map(l => l.name).join(', ')}</p>
          <img src="${c.flag}" alt="flag" width="100">
        `;
      }
    })
    .catch(() => {
      results.innerHTML = '';
      notice({ text: 'Країну не знайдено!' });
    });
}, 500);

input.addEventListener('input', handleInput);