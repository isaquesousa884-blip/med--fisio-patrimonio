let items = [];

// Função para abrir o modal
function openModal(action, itemIndex = null) {
  const modal = document.getElementById('modal');
  const form = document.getElementById('item-form');
  const title = modal.querySelector('h2');

  if (action === 'add') {
    title.innerText = 'Adicionar Item de Patrimônio';
    form.reset();
  } else if (action === 'edit' && itemIndex !== null) {
    title.innerText = 'Editar Item de Patrimônio';
    const item = items[itemIndex];
    form.elements['item-name'].value = item.name;
    form.elements['item-brand'].value = item.brand;
    form.elements['item-serial'].value = item.serial;
    form.elements['item-patrimony-number'].value = item.patrimonyNumber;
    form.elements['item-location'].value = item.location;
  }

  modal.style.display = 'flex';
}

// Fechar o modal
function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

// Função para adicionar ou editar o item
document.getElementById('item-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = e.target['item-name'].value;
  const brand = e.target['item-brand'].value;
  const serial = e.target['item-serial'].value;
  const patrimonyNumber = e.target['item-patrimony-number'].value;
  const location = e.target['item-location'].value;
  const photo = e.target['item-photo'].files[0];

  const newItem = {
    name,
    brand,
    serial,
    patrimonyNumber,
    location,
    photo: photo ? URL.createObjectURL(photo) : null,
  };

  items.push(newItem);
  renderItems();
  closeModal();
});

// Renderizar a lista de itens
function renderItems() {
  const tbody = document.querySelector('table tbody');
  tbody.innerHTML = '';
  
  items.forEach((item, index) => {
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.brand}</td>
      <td>${item.serial}</td>
      <td>${item.patrimonyNumber}</td>
      <td>${item.location}</td>
      <td><img src="${item.photo}" alt="Foto do item" style="width: 50px; height: auto;"></td>
      <td>
        <button onclick="openModal('edit', ${index})">Editar</button>
        <button onclick="deleteItem(${index})">Excluir</button>
      </td>
    `;
    
    tbody.appendChild(row);
  });
}

// Função para excluir o item
function deleteItem(index) {
  items.splice(index, 1);
  renderItems();
}

renderItems();
