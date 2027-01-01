// The local Python preview server serves whole files. A Blob lets the browser
// seek the 10-second sample even when HTTP byte ranges are unavailable.
for(const movie of document.querySelectorAll('video[data-movie]')){
 const path=movie.dataset.movie;
 fetch(path).then(response=>{
  if(!response.ok)throw new Error(response.statusText);
  return response.blob();
 }).then(blob=>{
  const url=URL.createObjectURL(blob);
  movie.preload='auto';
  movie.src=url;
  movie.load();
  window.addEventListener('pagehide',event=>{
   if(!event.persisted)URL.revokeObjectURL(url);
  });
 }).catch(()=>movie.src=path);
}
