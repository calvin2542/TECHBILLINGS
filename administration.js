// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // Example: Function to toggle user status between Online and Offline
    const statusDot = document.getElementById("userStatus");
    
    function setStatus(isOnline) {
        if (isOnline) {
            statusDot.classList.remove("offline");
            statusDot.classList.add("online");
            statusDot.title = "Online";
        } else {
            statusDot.classList.remove("online");
            statusDot.classList.add("offline");
            statusDot.title = "Offline";
        }
    }

    // Currently set to true (Online). Change to false to see the red offline dot.
    setStatus(true); 

});


