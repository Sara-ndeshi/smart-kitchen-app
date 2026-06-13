// pantry.js - Isolated feature script managing ingredient markup layout

/**
 * Builds HTML string layout representing an active ingredient tag component.
 * @param {string} item - Ingredient label name.
 * @param {number} index - Index tracking position.
 * @returns {string} HTML Template.
 */
export function renderPantryChip(item, index) {
    return `
        <div class="ingredient-tag" data-index="${index}">
            <span>${item}</span>
            <button type="button" class="remove-tag-btn" aria-label="Remove ${item}">&times;</button>
        </div>
    `;
}
