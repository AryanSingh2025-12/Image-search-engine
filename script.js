const accessKey = "cli4Ze7wG_rACdJtTvddb1o0zhdgTS4M9pojHPFgI2w";

const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");
const imageResults = document.getElementById("image-results");
const modal = document.getElementById("image-modal");
const fullImage = document.getElementById("full-image");
const closeBtn = document.getElementById("close-btn");

closeBtn.addEventListener("click", ()=>{
    modal.style.display = "none";
})

let keywords = "";
let page = 1;



    async function searchImages(){
    keywords = searchBox.value;
    const url = `https://api.unsplash.com/search/collections?page=${page}&query=${keywords}&client_id=cli4Ze7wG_rACdJtTvddb1o0zhdgTS4M9pojHPFgI2w`;

    const response = await fetch(url);
    const data = await response.json();

    if(page === 1){
        imageResults.innerHTML ="";
    }

    const results = data.results;
    console.log(results);
    results.forEach(result => {
        console.log(result.cover_photo.urls.small);
        const image = document.createElement("img");
        image.src = result.cover_photo.urls.small;
        // full Image
        image.addEventListener("click", ()=>{
            modal.style.display = "flex";
            fullImage.src = result.cover_photo.urls.full;
        })

        imageResults.appendChild(image);
    });
    showMoreBtn.style.display = "block"
}

searchForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    page = 1;
    keywords = searchBox.value;
    imageResults.innerHTML = "";
    showMoreBtn.style.display = "none";
    searchImages();
})

showMoreBtn.addEventListener("click", () =>{
    page++;
    searchImages();
})