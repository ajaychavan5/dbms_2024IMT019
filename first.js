    const API = 'https://dummyjson.com/recipes?limit=110&skip=0';
    const container = document.getElementById('recipes');
    const searchInput = document.getElementById('search');
    let recipes = [];

    fetch(API)
      .then(res => res.json())
      .then(data => {
        recipes = data.recipes;
        display(recipes);
      });

    function display(list) {
      container.innerHTML = '';
      list.forEach(r => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <img src="${r.image}" alt="${r.name}">
          <h3>${r.name}</h3>
          <p>Meal Type: ${r.mealType ? r.mealType.join(', ') : 'N/A'}</p>
          <p>Tags: ${r.tags ? r.tags.join(', ') : 'None'}</p>
        `;
        container.appendChild(card);
      });
    }

    searchInput.addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      const filtered = recipes.filter(r =>
        r.name.toLowerCase().includes(q)
      );
      display(filtered);
    });