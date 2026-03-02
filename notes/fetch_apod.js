// this is where you will be copying the api here.

let apodTitle = document.querySelector('#apod-title')
let apodDescription = document.querySelector('#apod-explanation')
let apodImage = document.querySelector('#apod-image')
let apodVideo = document.querySelector('#apod-video')

let apodApiUrl = 'https://api.nasa.gov/planetary/apod?api_key=xa1JN3r68abB2byFwP6GXxUMW0JEK7ZRxbgDSQHf&date=2026-02-27'

// this will fetch the data from an API.. this will return a promise.
fetch(apodApiUrl)
    .then(response => {
        return response.json() // this will resolve the promise.
    })
    .then(data => { // this will response to the data.
        console.log(data)
        let title = data.title
        apodTitle.innerHTML = title // this will be given a title.

        let explanation = data.explanation
        apodDescription.innerHTML = explanation // this will provide a descript to the apod.

        let mediaType = data.media_type
        let url = data.url
        if (mediaType === 'image') { // this will display the image on the web-page.
            apodImage.src = url
            apodImage.style.display = 'block'
        }
        else if (mediaType === 'video') { // this will display the video on the web-page.
            apodVideo.src = url
            apodVideo.style.display = 'block' // this is key in order to display the src type.
        }
        else {
            alert('Unknown media type') // this will comeback if there was an error on the code.
        }
        // this will see if the promise has been successful.
    })
    .catch(error => {
        console.log(error)
        apodDescription.innerHTML = "Sorry, this wouldn't fetch any planets. "
    }) // if there was a problem with the fetch, a catch will be called and will catch the error.