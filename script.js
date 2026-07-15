function uploadMovie(){

    let video = document.getElementById("videoFile").files[0];
    let image = document.getElementById("imageFile").files[0];

    let title = document.getElementById("movieName").value;
    let description = document.getElementById("description").value;
    let category = document.getElementById("category").value;


    let formData = new FormData();


    formData.append("video", video);
    formData.append("image", image);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);



    fetch("http://localhost:5000/upload",{

        method:"POST",
        body:formData

    })


    .then(res=>res.json())

    .then(data=>{

        alert("Movie Uploaded Successfully");

        console.log(data);

    })

    .catch(error=>{

        console.log(error);

        alert("Upload Failed");

    });


}



// Show movies
function searchMovies(){

    let input = document.getElementById("searchBox").value.toLowerCase();

    let cards = document.getElementsByClassName("card");


    for(let i=0; i<cards.length; i++){

        let title = cards[i]
        .getElementsByTagName("h3")[0]
        .innerText
        .toLowerCase();


        if(title.includes(input)){

            cards[i].style.display="block";

        }
        else{

            cards[i].style.display="none";

        }

    }

}
let movieList = document.getElementById("movieList");


if(movieList){


fetch("http://localhost:5000/movies")

.then(response=>response.json())

.then(movies=>{


movies.forEach(movie=>{


movieList.innerHTML += `

<div class="card">

<img src="http://localhost:5000/uploads/images/${movie.image}"
width="250">


<h2>${movie.title}</h2>

<p>${movie.description}</p>

<p>Category: ${movie.category}</p>


<video width="400" controls>

<source src="http://localhost:5000/uploads/videos/${movie.video}" type="video/mp4">

</video>


<br>

<a href="http://localhost:5000/download/${encodeURIComponent(movie.video)}">

<button>⬇ Download</button>

</a>

</div>

`;

});


});


}