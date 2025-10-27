const fileInput = document.getElementById('fileUpload');

fileInput.addEventListener('change', function() {
  const files = Array.from(this.files);
  const galeriaGrid = document.querySelector('.galeria-grid');

  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const div = document.createElement('div');
      div.classList.add('imagen-card');
      div.innerHTML = `
        <img src="${e.target.result}" alt="${file.name}">
        <h3>${file.name}</h3>
        <p>Imagen subida recientemente</p>
      `;
      galeriaGrid.prepend(div); // agrega al inicio
    };
    reader.readAsDataURL(file);
  });
});
