/*
 * Name: Ricky Hicks
 * Date: November 9, 2025
 * Assignment: Favorite Singer
 * Purpose: Uses JSON to populate a table of favorite singers
 */


// Event listener to run function when page is loaded
document.addEventListener("DOMContentLoaded", pageStarted);


// Function to populate table with favorite singers
function pageStarted() {

    // JSON array of favorite singers
    const singers = [
        {
            "name": "Lady Gaga",
            "dob": "March 28, 1986",
            "songs": "Poker Face, Bad Romance, Alejandro"
        },

        {
            "name": "Andrew Prahlow",
            "dob": "March 5, 1988",
            "songs": "The River, Outer Wilds, Journey's End"
        },

        {
            "name": "Elton John",
            "dob": "March 25, 1947",
            "songs": "Bennie and the Jets, Rocket Man, Tiny Dancer"
        },

        {
            "name": "Stevie Nicks",
            "dob": "May 26, 1948",
            "songs": "The Chain, Edge of Seventeen, Go Your Own Way"
        }

    ];

    // Select table body to append rows to
    const tableCells = document.querySelector("#singerTable tbody");

    // Loop through each singer in the JSON array
    singers.forEach(singer => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${singer.name}</td>
            <td>${singer.dob}</td>
            <td>${singer.songs}</td> 
        `;

        // Append the row to the table body
        tableCells.appendChild(row);

    });

}