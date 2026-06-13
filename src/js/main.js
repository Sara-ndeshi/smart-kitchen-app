import { renderPantryChip } from '../pantry/pantry.js';
import { saveToStorage, getFromStorage } from './storage.js';

const STATE_KEYS = { PANTRY: 'sk_pantry_items' };
let pantryIngredients = getFromStorage(STATE_KEYS.PANTRY) || [];

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Smart Kitchen Workspace Active.');

    // Corrected partial routes pointing to the new /src/partials folder
    loadHtmlPartial('header-include', '/src/partials/header.html');
    loadHtmlPartial('footer-include', '/src/partials/footer.html');

    const ingredientForm = document.getElementById('ingredient-form');
    const ingredientInput = document.getElementById('ingredient-input');
    const tagContainer = document.getElementById('ingredient-tags');
    const resultsGrid = document.getElementById('recipe-results-grid');
    const detailContent = document.getElementById('active-recipe-content');

    if (resultsGrid) resultsGrid.innerHTML = '<p class="placeholder-text">Add ingredients to discover recipes.</p>';
    if (detailContent) detailContent.innerHTML = '<p class="placeholder-text">Select a recipe to view cooking steps.</p>';

    renderPantryTags();

    ingredientForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = ingredientInput.value.trim().toLowerCase();
        if (!value || pantryIngredients.includes(value)) {
            ingredientInput.value = '';
            return;
        }
        pantryIngredients.push(value);
        saveToStorage(STATE_KEYS.PANTRY, pantryIngredients);
        renderPantryTags();
        ingredientInput.value = '';
    });

    tagContainer?.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-tag-btn')) {
            const tagElement = e.target.closest('.ingredient-tag');
            const targetIndex = parseInt(tagElement.dataset.index, 10);
            pantryIngredients.splice(targetIndex, 1);
            saveToStorage(STATE_KEYS.PANTRY, pantryIngredients);
            renderPantryTags();
        }
    });

    function renderPantryTags() {
        if (!tagContainer) return;
        tagContainer.innerHTML = pantryIngredients
            .map((item, index) => renderPantryChip(item, index))
            .join('');
    }
});

async function loadHtmlPartial(elementId, filePath) {
    const element = document.getElementById(elementId);
    if (!element) return;
    try {
        const response = await fetch(filePath);
        if (response.ok) {
            element.innerHTML = await response.text();
        }
    } catch (err) {
        console.error(`Failed to load partial: ${filePath}`, err);
    }
}
