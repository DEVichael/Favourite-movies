function addMovie() {
    alert("Dodaję Film")
    console.log("dodałem film log")
    var movieTitle = document.getElementById("title").value;
    var movieYear = document.getElementById("year").value;
    var movieActors = document.getElementById("actors").value;

    if (movieTitle == '') {
        alert("Movie title can not be empty")
        return
    }
    if (movieYear == '') {
        alert("Movie year can not be empty")
        return
    }
    if (movieActors == '') {
        alert("Movie actors can not be empty")
        return

    }

    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
    document.getElementById("moviesList").appendChild(li)
    document.getElementById("title").value = "";
    document.getElementById("year").value = "";
    document.getElementById("actors").value = "";
}