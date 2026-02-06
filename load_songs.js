let json_response;

(function() {
    
    const URL = "https://api.jamendo.com/v3.0/users/tracks/?client_id=a64da5d4&format=jsonpretty&limit=20&order=rating_desc+updatedate_desc&id=972174"
    fetch(URL)
    .then(response => {
        if(!response.ok) {
            throw new Error("Failed to get response",response.status);
        }
        return response.json();
    })
    .then(data => {
        console.log('Fetching data:',data);
        json_response = data;
        let ul = document.querySelector("#songs-collection");
        let tracks = data.results[0].tracks;
        tracks.forEach((track) => {
            let li = document.createElement("li");
            let img = document.createElement("img");
            img.src = track.album_image;
            
            let span = document.createElement("span");
            span.innerText = track.name;

            let track_url = track.audio;
            img.alt = track_url;
            img.addEventListener("click", playSong);

          
            
            
    })
    .catch(error => {
        console.error("Failed to load data",error);
    })
})();
})
