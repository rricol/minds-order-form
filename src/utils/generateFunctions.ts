import { getRawPrice, getResourcePricing, getShipping } from './getFunctions';
import { getLocalStorage } from './localStorage';
import type { Resource } from './types';

function generateSummaryRow(resource: Resource): HTMLElement {
  const { type, title, quantity } = resource;
  const row = document.createElement('tr');
  row.classList.add('table_row');
  row.innerHTML = `
    <td class="table_cell first">${title}</td>
    <td class="table_cell">${type}</td>
    <td class="table_cell">${quantity}</td>
    <td class="table_cell">${getResourcePricing(resource)}.-</td>
    `;
  return row;
}

export function generateSummary() {
  const orderList = getLocalStorage('orderList');
  const totalPrice = getRawPrice() + getShipping();
  const totalElement = document.querySelector('[ns-mindsorder-priceTotal]');

  if (totalElement) {
    totalElement.textContent = totalPrice.toString();
  }

  orderList.map((resource: Resource) => {
    const productElement = document.querySelector('[ns-mindsorder-summary]');
    const body = productElement?.querySelector('tbody');
    body?.appendChild(generateSummaryRow(resource));
  });
}

export function generateEmailContent() {
  const textarea = document.querySelector('[ns-mindsorder-textArea]') as HTMLTextAreaElement;
  const resources = getLocalStorage('orderList');

  const items = resources.map((product: Resource) => {
    const { type, title, quantity } = product;
    return `- ${title} (${type}) - Quantité : ${quantity} - Prix : ${getResourcePricing(product)}.-`;
  });

  const total = `Total : ${getRawPrice() + getShipping()}.- (frais de port inclus)`;
  const emailContent = [...items, '', total].join('\n');

  if (textarea) {
    textarea.value = emailContent;
    textarea.disabled = true;
  }
}

export function generateResourceItem(resource: Resource): HTMLElement {
  const productElement = document.createElement('div');
  productElement.innerHTML = `
      <div class="ns_resource-item" ns-mindsorder-resource ns-mindsorder-resourceTitle="${resource.title}" ns-mindsorder-resourceType="${resource.type}">
        <div class="ns_resource-header">  
          <span class="ns_resource-type">${resource.type}</span>
          <button class="ns_btn-remove" ns-mindsorder-btn="remove">Supprimer</button>
        </div>
        <h3 class="ns_resource-title">${resource.title}</h3>
        <div class="ns_resource-footer">
        <span>Quantité:</span>
            <div class="ns_input-group">
              <input class="ns_input" ns-mindsorder-input type="number" value="${resource.quantity}" min="1" />
              <button class="ns_input-button" ns-mindsorder-btn="decrease">-</button>
              <button class="ns_input-button" ns-mindsorder-btn="increase">+</button>
            </div>
        </div>
      </div>
    `;
  return productElement;
}
