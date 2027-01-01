// Stream MP4s directly: GitHub Pages supports HTTP Range and the clips are faststart.
// Avoids fetch-blob double downloads and lets the browser fetch bytes on demand.
for(const movie of document.querySelectorAll('video[data-movie]')){
 const path=movie.dataset.movie;
 movie.preload='metadata';
 if(movie.getAttribute('src')!==path)movie.src=path;
 movie.load();
}
