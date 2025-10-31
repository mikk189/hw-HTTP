function fetchCountries(name) {
    const url = `https://restcountries.com/v2/name/${name}`;
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Country not found');
            }
            return response.json();
        });
}

window.fetchCountries = fetchCountries;