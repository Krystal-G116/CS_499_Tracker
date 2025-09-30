/* 
    This function is used to add a dynamic showing and hiding of
    a dropdown element for use in the search component
*/
function showParams() {
    // Select a single element referenced by the class name (currently unique)
    var content = document.getElementsByClassName('search_params')[0];

    // if content is currently expanded (not null or 0)
    if (content.style.maxHeight) {
        // collapse exposed content
        content.style.maxHeight = null;
    } else {
        // otherwise, set the content to the full height
        content.style.maxHeight = content.scrollHeight + 'px';
    }
}