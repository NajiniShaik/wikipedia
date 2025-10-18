let searchResultsEl = document.getElementById("searchResults");

let searchInputEl = document.getElementById("searchInput");

let spinnerEl = document.getElementById("spinner");


// Create and Append Fun

function createAndAppendSearchResult(result) {

    let {
        title,
        link,
        description
    } = result;


    // div 

    let resultItemEl = document.createElement("div");

    resultItemEl.classList.add("result-item");

    searchResultsEl.appendChild(resultItemEl);


    // a 

    let resultTitleEl = document.createElement("a");

    resultTitleEl.href = link;
    resultTitleEl.target = "_blank";
    resultTitleEl.textContent = title;

    resultTitleEl.classList.add("result-title");

    resultItemEl.appendChild(resultTitleEl);


    // br 

    let breakEl1 = document.createElement("br");

    resultItemEl.appendChild(breakEl1);


    // a 

    let resultUrlEl = document.createElement("a");

    resultUrlEl.href = link;
    resultUrlEl.textContent = link;
    resultUrlEl.target = "_blank";

    resultUrlEl.classList.add("result-url");

    resultItemEl.appendChild(resultUrlEl);


    // br 

    let breakEl2 = document.createElement("br");

    resultItemEl.appendChild(breakEl2);


    // p 

    let linkDescriptionEl = document.createElement("p");

    linkDescriptionEl.textContent = description;

    linkDescriptionEl.classList.add("link-description");

    resultItemEl.appendChild(linkDescriptionEl);
}



// Display Fun

function displayResults(searchResults) {

    spinnerEl.classList.add("d-none");

    for (let eachResult of searchResults) {

        createAndAppendSearchResult(eachResult);
    }
}



// Seach Fun

function searchWikipedia(event) {
    if (event.key === "Enter") {

        spinnerEl.classList.remove("d-none");

        let searchInput = searchInputEl.value;

        let url = "https://apis.ccbp.in/wiki-search?search=" + searchInput;

        let options = {
            method: "GET",
        }

        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {

                console.log(jsonData);

                let {
                    search_results
                } = jsonData;

                displayResults(search_results);
            });
    }
}

searchInputEl.addEventListener("keydown", searchWikipedia);