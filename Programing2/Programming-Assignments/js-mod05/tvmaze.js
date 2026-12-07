'use strict';

const form = document.querySelector('#search-form');
const queryInput = document.querySelector('#query');
const resultsDiv = document.querySelector('#results');

form.addEventListener('submit', async function (evt) {
  evt.preventDefault();

  const searchValue = queryInput.value;
  const url = 'https://api.tvmaze.com/search/shows?q=' + searchValue;

  const response = await fetch(url);
  const data = await response.json();

  console.log(data);

  resultsDiv.innerHTML = '';

  for (let i = 0; i < data.length; i++) {
    const tvShow = data[i].show;

    const article = document.createElement('article');

    const h2 = document.createElement('h2');
    h2.innerText = tvShow.name;

    const link = document.createElement('a');
    link.href = tvShow.url;
    link.innerText = tvShow.url;
    link.target = '_blank';

    const img = document.createElement('img');
    if (tvShow.image) {
      img.src = tvShow.image.medium;
    } else {
      img.src = 'https://placehold.co/210x295?text=Not%20Found';
    }
    img.alt = tvShow.name;

    const summaryDiv = document.createElement('div');
    if (tvShow.summary) {
      summaryDiv.innerHTML = tvShow.summary;
    }

    article.appendChild(h2);
    article.appendChild(link);
    article.appendChild(img);
    article.appendChild(summaryDiv);

    resultsDiv.appendChild(article);
  }
});
