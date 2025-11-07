/////////////////function to update clock/////////////////////

function updateClock() {





//////////////////////////////////////////////

    const date = new Date(); // Creates a Date object for the current date and time
    const options = { weekday: 'long' }; // Specifies to get the full weekday name
    const dayName = date.toLocaleDateString('en-US', options); // 'en-US' for English (United States) locale
    console.log(dayName); // Example output: "Friday
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();
    
//////////////////////////returning the html structure/////////////////////
    return`
    <div class="date">

    <p class="heading">DIGITAL CLOCK</p>


    <h1 class="time"> ${hours}:${minutes}:${seconds} </h1>


     <p class="date-month"> ${month} : ${day} : ${year} </p>
        <p class="day"> ${dayName} </p>
    </div>
    `;


}


////////////////////////////////printing////////////////////////////////////////////
setInterval(() => {
    document.getElementById('clock').innerHTML = updateClock();
}, 1000);
document.getElementById('clock').innerHTML = updateClock();