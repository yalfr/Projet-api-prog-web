const Url = 'https://jourtempo.fr/api/v1/tempo.json';

function fetchData() {
    fetch(Url)
        .then((response) => response.json())
        .then(date => {
            console.log(date);
            document.getElementById('date-du-jour').innerHTML = date.aujourdhui.date;
        })
        .catch(error => {
            console.error('Erreur :', error);
        });
}

fetchData();