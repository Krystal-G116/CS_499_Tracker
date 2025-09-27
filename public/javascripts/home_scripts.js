function showParams() {
    var content = document.getElementsByClassName('search_params')[0];

    if (content.style.maxHeight) {
        content.style.maxHeight = null;
    } else {
        content.style.maxHeight = content.scrollHeight + 'px';
    }
}