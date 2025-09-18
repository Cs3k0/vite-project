fetch ("./done.json")
  .then(response => response.json())
  .then(data => {
    const output = document.getElementById('output');
    if (!output) return;  
      output.innerHTML = data.map((Game: any) => `
      <div>
        <h2>${Game.name} <small>Rating:${Game.rate}⭐</small></h2>
      </div>
    `).join('');
  });












function Main() {
    
}

Main();