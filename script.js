function switchTheme() {
    let cards = document.getElementsByClassName('card');
    let element = document.body;
    let navbar = document.getElementById('navbar')
    let table = document.getElementById('table')
    let footer = document.getElementById('footer')
    let header = document.getElementById('title')
    let btn = document.getElementById('themeSwitch')
    element.classList.toggle("bg-dark");
    // document.querySelector(".navbar-nav").classList.toggle("navbar-dark bg-dark")
    let cardContainer = document.getElementById("rezist")
    // x.style.display = "block";
    console.log(navbar)
    if (cardContainer.style.display === "block"){
        cardContainer.style.display = "flex"
    }
    else{
        cardContainer.style.display = "block"
    }

    if (element.style.color !== "white"){
        element.style.color = "white"
    }
    else{
        element.style.color = "black"
    }

    navbar.classList.toggle('navbar-dark');

    navbar.classList.toggle('bg-dark');

    for (let card of cards){
        card.classList.toggle('text-white');
        card.classList.toggle('bg-dark');
        card.classList.toggle('border-light');
    }

    if (table.style.color !== "white"){
        table.style.color = "white"
    }
    else {
        table.style.color = "black"
    }
    table.classList.toggle('table-striped')

    footer.classList.toggle('navbar-footer')

    if (header.innerText === 'This is the Light theme'){
        header.innerText = 'This is the Dark theme';
    }
    else{
        header.innerText = 'This is the Light theme';
    }

    if (btn.innerText === 'Activate Dark Theme'){
        btn.innerText = 'Activate Light Theme'
    }
    else {
        btn.innerText = 'Activate Dark Theme'
    }

}






switchTheme();