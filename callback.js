/**
 * Displays a greeting message with the given name.
 * @param {string} name - The name to display in the greeting.
 */
function displayMessage(name) {
  console.log(`Hello, ${name}`);
}

/**
 * Simulates retrieving a username asynchronously and calls a callback function with the name.
 * @param {function(string): void} callback - The function to call with the retrieved username.
 */
function getUserInput(callback) {
  // Simulate fetching a username ("Alice") after 1 second
  setTimeout(() => {
    const username = "Alice";
    callback(username);
  }, 1000);
}getUserInput(displayMessage);