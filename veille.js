const baseUrl = 'https://science.nasa.gov/wp-json/wp/v2/apod-basic';

function fetchData() {
    fetch(baseUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erreur HTTP, statut : ${response.status}`);
            }
            return response.json();
        })
        .then(data => {

            const image = Array.isArray(data) ? data[1] : data;
            document.getElementById('image-principale').src = image.hdurl;
            document.getElementById('image-miniature').src = image.hdurl;
            document.getElementById('image-bas').src = image.hdurl;
            document.getElementById('lien-telecharger').href = image.url;

            document.getElementById('titre-image').innerText = image.title;

            document.getElementById('texte-description').innerHTML = image.explanation;

            document.getElementById('date-image').innerHTML = image.date;
            document.getElementById('legende-banniere').innerHTML = image.date;


            document.getElementById('auteurs-image').innerHTML = image.credit;



        })
        .catch(error => {
            console.error('Erreur :', error);
        });
}

fetchData();