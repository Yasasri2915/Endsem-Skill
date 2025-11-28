
function filterStudents() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toLowerCase();
    const ul = document.getElementById('studentList');
    const li = ul.getElementsByTagName('li');
    for (let i = 0; i < li.length; i++) {
        const itemText = li[i].textContent.toLowerCase();
        if (itemText.includes(filter)) {
            li[i].style.display = ""; 
        } else {
            li[i].style.display = "none";
        }
    }
}