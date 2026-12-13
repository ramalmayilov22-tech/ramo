let currentProduct = {
    name: '',
    basePrice: 0,
    selectedPrice: 0,
    optionsText: ''
};

function openModalFromElement(el) {
    const name = el.getAttribute('data-name');
    const basePrice = parseFloat(el.getAttribute('data-price'));
    const desc = el.getAttribute('data-desc');
    const img = el.getAttribute('data-img');

    // Modaldakı elementləri doldur
    if(document.getElementById('modalTitle')) document.getElementById('modalTitle').innerText = name;
    if(document.getElementById('modalDescription')) document.getElementById('modalDescription').innerText = desc;
    if(document.getElementById('modalImg')) document.getElementById('modalImg').src = img;

    currentProduct.name = name;
    currentProduct.basePrice = basePrice;
    currentProduct.selectedPrice = basePrice;

    const container = document.getElementById('modalOptionsContainer');
    if (container) {
        container.innerHTML = '';

        // Pizza növləri
        if (el.hasAttribute('data-pizzas')) {
            let items = el.getAttribute('data-pizzas').split(',');
            let html = '<div class="option-group"><label class="option-title">Pizza Növü:</label><select id="pizzaSelect" class="option-select" onchange="updateModalPrice()">';
            items.forEach(item => {
                let [pName, pPrice] = item.split(':');
                html += `<option value="${pPrice}" data-name="${pName}">${pName} - ${parseFloat(pPrice).toFixed(2)} AZN</option>`;
            });
            html += '</select></div>';
            container.innerHTML += html;
        }

        // Ölçülər
        if (el.hasAttribute('data-sizes')) {
            let items = el.getAttribute('data-sizes').split(',');
            let html = '<div class="option-group"><label class="option-title">Ölçü Seçin:</label><select id="sizeSelect" class="option-select" onchange="updateModalPrice()">';
            items.forEach(item => {
                let [sName, sPrice] = item.split(':');
                html += `<option value="${sPrice}" data-name="${sName}">${sName} (${parseFloat(sPrice) > 0 ? '+' + parseFloat(sPrice).toFixed(2) + ' AZN' : ''})</option>`;
            });
            html += '</select></div>';
            container.innerHTML += html;
        }

        // Siroplar
        if (el.hasAttribute('data-syrups')) {
            let items = el.getAttribute('data-syrups').split(',');
            let html = '<div class="option-group"><label class="option-title">Əlavə Sirop:</label><select id="syrupSelect" class="option-select" onchange="updateModalPrice()"><option value="0" data-name="">Siropsuz</option>';
            items.forEach(item => {
                let [syName, syPrice] = item.split(':');
                html += `<option value="${syPrice}" data-name="${syName}">${syName} (+${parseFloat(syPrice).toFixed(2)} AZN)</option>`;
            });
            html += '</select></div>';
            container.innerHTML += html;
        }

        // Əlavələr / Növ
        if (el.hasAttribute('data-extras')) {
            let items = el.getAttribute('data-extras').split(',');
            let html = '<div class="option-group"><label class="option-title">Əlavə Seçim:</label><select id="extraSelect" class="option-select" onchange="updateModalPrice()"><option value="0" data-name="">Standart</option>';
            items.forEach(item => {
                let [exName, exPrice] = item.split(':');
                html += `<option value="${exPrice}" data-name="${exName}">${exName} (${parseFloat(exPrice) > 0 ? '+' + parseFloat(exPrice).toFixed(2) + ' AZN' : ''})</option>`;
            });
            html += '</select></div>';
            container.innerHTML += html;
        }
    }

    updateModalPrice();
    const modal = document.getElementById('productModal');
    if (modal) modal.style.display = 'flex';
}

function updateModalPrice() {
    let total = currentProduct.basePrice;
    let extraText = [];

    const pizzaSel = document.getElementById('pizzaSelect');
    if (pizzaSel) {
        total = parseFloat(pizzaSel.value);
        extraText.push(pizzaSel.options[pizzaSel.selectedIndex].getAttribute('data-name'));
    }

    const sizeSel = document.getElementById('sizeSelect');
    if (sizeSel) {
        let sizeVal = parseFloat(sizeSel.value);
        if (pizzaSel) total += sizeVal;
        else total = sizeVal;
        extraText.push(sizeSel.options[sizeSel.selectedIndex].getAttribute('data-name'));
    }

    const syrupSel = document.getElementById('syrupSelect');
    if (syrupSel && parseFloat(syrupSel.value) > 0) {
        total += parseFloat(syrupSel.value);
        extraText.push(syrupSel.options[syrupSel.selectedIndex].getAttribute('data-name') + " siropu");
    }

    const extraSel = document.getElementById('extraSelect');
    if (extraSel && parseFloat(extraSel.value) > 0) {
        total += parseFloat(extraSel.value);
        extraText.push(extraSel.options[extraSel.selectedIndex].getAttribute('data-name'));
    }

    currentProduct.selectedPrice = total;
    currentProduct.optionsText = extraText.join(', ');

    if(document.getElementById('modalTotalPrice')) {
        document.getElementById('modalTotalPrice').innerText = total.toFixed(2) + ' AZN';
    }

    const addBtn = document.getElementById('modalAddBtn');
    if (addBtn) {
        addBtn.onclick = function() {
            let finalName = currentProduct.name;
            if (currentProduct.optionsText) finalName += ` (${currentProduct.optionsText})`;
            
            if (typeof addToCart === 'function') {
                addToCart(finalName, currentProduct.selectedPrice);
            }
            closeProductModal();
        };
    }
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) modal.style.display = 'none';
}