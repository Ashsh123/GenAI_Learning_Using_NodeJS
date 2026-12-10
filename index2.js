/**
 * JavaScript Closures and Event Delegation Examples
 * 
 * 1. Closures
 * A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment).
 * In JavaScript, closures are created every time a function is created, at function creation time.
 */

// Example 1: Private Counter using Closure
function createCounter() {
    let count = 0; // This variable is private to the outer function

    return {
        increment: function() {
            count++;
            console.log(`Current count: ${count}`);
        },
        decrement: function() {
            count--;
            console.log(`Current count: ${count}`);
        },
        getCount: function() {
            return count;
        }
    };
}

const myCounter = createCounter();
console.log("--- Closure Example ---");
myCounter.increment(); // Output: Current count: 1
myCounter.increment(); // Output: Current count: 2
myCounter.decrement(); // Output: Current count: 1
console.log(`Final Count: ${myCounter.getCount()}`); // Output: Final Count: 1


/**
 * 2. Event Delegation
 * Event delegation is a technique involving adding an event listener to a parent element 
 * instead of adding listeners to multiple child elements. It relies on event bubbling.
 */

// Example 2: Event Delegation (Simulated Browser Environment)
// In a browser, you would typically attach this to a <ul> or container element.

/*
// HTML structure:
// <ul id="item-list">
//     <li class="item">Item 1</li>
//     <li class="item">Item 2</li>
//     <li class="item">Item 3</li>
// </ul>

// JavaScript implementation:
const list = document.getElementById('item-list');

list.addEventListener('click', function(event) {
    // Check if the clicked element matches our target child
    if (event.target && event.target.matches('li.item')) {
        console.log(`Clicked on: ${event.target.textContent}`);
        
        // Example action: toggle a completed class
        event.target.classList.toggle('completed');
    }
});

// Advantages of Event Delegation:
// 1. Memory efficiency: Fewer event listeners are attached.
// 2. Dynamic elements: Automatically works for elements added later without re-attaching listeners.
*/

console.log("\n--- Event Delegation Concept ---");
console.log("Event delegation allows handling events at a higher level in the DOM tree.");
