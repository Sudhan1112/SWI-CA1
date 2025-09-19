// Demonstrating GitHub Copilot's response to different prompt styles
// This file showcases how prompt refinement affects code generation

// 1. Text Formatter - Initial ambiguous prompt
// Format text for display
function simpleTextFormat(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

// Refined prompt with specific requirements
// Format text by capitalizing the first letter of each word, removing extra spaces,
// and ensuring proper sentence casing for common abbreviations (e.g., NASA, USA)
function enhancedTextFormat(text) {
    const abbreviations = ['NASA', 'USA', 'UK', 'EU'];
    return text
        .toLowerCase()
        .split(' ')
        .filter(word => word)
        .map(word => {
            const upperWord = word.toUpperCase();
            return abbreviations.includes(upperWord) ? upperWord : word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(' ');
}
/* Prompt Improvement Explanation:
 * The refined prompt improved output by:
 * 1. Specifying exact capitalization rules
 * 2. Adding handling for special cases (abbreviations)
 * 3. Including input cleaning (removing extra spaces)
 */

// 2. Number Validator - Initial ambiguous prompt
// Check if number is valid
function checkNumber(num) {
    return !isNaN(num);
}

// Refined prompt with specific requirements
// Validate that a number is:
// - A positive integer
// - Within range 1-1000
// - Not a decimal or scientific notation
function validateNumber(input) {
    const num = Number(input);
    return Number.isInteger(num) && 
           num > 0 && 
           num <= 1000 && 
           /^\d+$/.test(input);
}
/* Prompt Improvement Explanation:
 * The refined prompt improved output by:
 * 1. Defining exact validation criteria
 * 2. Handling different input types
 * 3. Adding range constraints
 */

// 3. Array Filter - Initial ambiguous prompt
// Filter array items
const simpleFilter = (arr) => arr.filter(Boolean);

// Refined prompt with specific requirements and pattern continuation
// Filter and transform an array of product objects:
// - Remove items with missing required fields (name, price)
// - Ensure prices are valid numbers
// - Add formatted price string
const products = [
    { name: 'Laptop', price: 999.99, category: 'Electronics' },
    { name: 'Mouse', price: 29.99, category: 'Electronics' }
];

function enhancedFilter(products) {
    return products
        .filter(item => item.name && typeof item.price === 'number')
        .map(item => ({
            ...item,
            formattedPrice: `$${item.price.toFixed(2)}`
        }));
}

// Pattern continuation - Copilot generated these additional test cases
const moreProducts = [
    { name: 'Keyboard', price: 89.99, category: 'Electronics' },
    { name: 'Monitor', price: 299.99, category: 'Electronics' },
    { name: 'Headphones', price: 159.99, category: 'Electronics' }
];

// 4. Date Formatter - Initial ambiguous prompt
// Format date nicely
const simpleDateFormat = (date) => date.toLocaleDateString();

// Refined prompt with specific requirements
// Format a date with the following requirements:
// - Accept both Date objects and ISO strings
// - Return in format: "September 19, 2025 (Friday)"
// - Handle invalid dates gracefully
function enhancedDateFormat(input) {
    try {
        const date = input instanceof Date ? input : new Date(input);
        if (isNaN(date.getTime())) throw new Error('Invalid date');
        
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        }).replace(/,\s([0-9]{4})/, ' ($1)').replace(',', '');
    } catch {
        return 'Invalid date';
    }
}
/* Prompt Improvement Explanation:
 * The refined prompt improved output by:
 * 1. Specifying exact output format
 * 2. Adding error handling
 * 3. Supporting multiple input types
 */

// Test all functions with sample inputs
console.log('\n--- Text Formatter Tests ---');
console.log('Simple:', simpleTextFormat('hello world'));
console.log('Enhanced:', enhancedTextFormat('hello world from NASA and the USA'));

console.log('\n--- Number Validator Tests ---');
console.log('Simple:', checkNumber('123'));
console.log('Enhanced:', validateNumber('123'));
console.log('Enhanced (invalid):', validateNumber('1001'));

console.log('\n--- Array Filter Tests ---');
console.log('Simple:', simpleFilter([1, null, 2, undefined, 3]));
console.log('Enhanced:', enhancedFilter([...products, ...moreProducts]));

console.log('\n--- Date Formatter Tests ---');
console.log('Simple:', simpleDateFormat(new Date()));
console.log('Enhanced:', enhancedDateFormat(new Date()));
console.log('Enhanced (ISO):', enhancedDateFormat('2025-09-19'));
console.log('Enhanced (invalid):', enhancedDateFormat('invalid'));

/* Summary of Effective Prompt Techniques
 * 
 * 1. Specificity: The most effective prompts provided exact requirements and
 *    expected output formats. This eliminated ambiguity and improved accuracy.
 * 
 * 2. Context: Providing example data and use cases helped Copilot understand
 *    the intended functionality and generate more relevant code.
 * 
 * 3. Pattern Continuation: Especially effective in the array filter example,
 *    where Copilot could follow the established pattern to generate additional
 *    test cases.
 * 
 * 4. Error Handling: Including error scenarios in prompts led to more robust
 *    code generation with proper validation and error handling.
 * 
 * 5. Descriptive Names: Using clear, intention-revealing names helped Copilot
 *    generate more appropriate implementations.
 */