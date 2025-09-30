function addItem(event) {
    event.preventDefault();
    let input = document.querySelector('input[type="text"]').value
    
    if (input.trim() === "") return;

    const li = document.createElement('li');

    const label = document.createElement('label');
    const item = document.createElement('input');
    item.type = "checkbox"; // Define o tipo do input como checkbox
    label.appendChild(item); // Adiciona o item dentro do label
    label.appendChild(document.createTextNode(input)); // Adiciona o texto digitado dentro do label
    li.appendChild(label); // Adiciona o label dentro do li

    const deleteBtn = document.createElement('button');
    deleteBtn.className = "delete-btn"; // Adiciona a classe para o botão
    deleteBtn.setAttribute('onclick', 'removeItem(this)')
    const img = document.createElement('img');
    img.src = "assets/trash.svg"; // Define o caminho do ícone de lixeira
    deleteBtn.appendChild(img); // Adiciona a imagem dentro do botão
    li.appendChild(deleteBtn); // Adiciona o botão de deletar ao <li>
    
    
    document.querySelector('.item-list').appendChild(li); // Adiciona o <li> criado à lista de itens
    document.querySelector('input[type="text"]').value = ""; // Limpa o campo de texto
    
    console.log(input)
}

function removeItem(btn) {
    btn.parentElement.remove();
}