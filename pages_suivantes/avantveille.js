const URL = 'https://science.nasa.gov/wp-json/wp/v2/apod-basic';

function recup_donnees() {
    fetch(URL)
        .then((response) => response.json())
        .then(data => {

            const image = data[2];

            document.getElementById('image-principale').src = image.hdurl;
            document.getElementById('image-miniature').src = image.hdurl;
            document.getElementById('image-bas').src = image.hdurl;
            document.getElementById('lien-telecharger').href = image.url;

            document.getElementById('titre-image').innerHTML = image.title;

            document.getElementById('texte-description').innerHTML = image.explanation;

            document.getElementById('date-image').innerHTML = image.date;
            document.getElementById('legende-banniere').innerHTML = image.date;

            document.getElementById('auteurs-image').innerHTML = image.credit;

            console.log(image);


        })
        .catch(error => {
            console.error('Erreur :', error);
        });
}

recup_donnees();
