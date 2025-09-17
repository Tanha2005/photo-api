const imgContainer = document.querySelector('#image-container');
// lorem picsum api
const urlAPI='https://picsum.photos/v2/list';

const getPicture = () => {
    fetch(urlAPI)
    .then(data => data.json())
    .then(item => {
        console.log(item);
        item.forEach(function (photoObject){
            const newContainer = document.createElement('div');
            newContainer.classList.add('image-container-item');

            const newImg = document.createElement('img');
            newContainer.appendChild(newImg);
              
            newImg.src = photoObject.download_url;
            const newAuthor = document.createElement('p');
            newAuthor.textContent = photoObject.author;

            newContainer.appendChild(newAuthor);
            imgContainer.appendChild(newContainer);
        });
    });
};
getPicture();