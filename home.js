document.querySelector(".play-btn")
.addEventListener("click", () => {

    document
    .getElementById("episodios")
    .scrollIntoView({
        behavior:"smooth"
    });

});

function toggleProfileMenu(event){

    event.stopPropagation();

    document
        .getElementById("profileMenu")
        .classList
        .toggle("active");
}

function changeProfile(){

    window.location.href = "index.html";
}

function openSac(){

    const numero = "5551985491076";

    const mensagem =
        "Olá, preciso de ajuda com a nossa história ❤️";

    window.open(
        `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`,
        "_blank"
    );
}

document.addEventListener("click", () => {

    const menu =
        document.getElementById("profileMenu");

    if(menu){
        menu.classList.remove("active");
    }
});

function openStoryModal(){

    document
        .getElementById("storyModal")
        .classList
        .add("active");
}

function closeStoryModal(){

    document
        .getElementById("storyModal")
        .classList
        .remove("active");
}

document.addEventListener("click", function(e){

    const storyModal =
        document.getElementById("storyModal");

    const episode4Modal =
        document.getElementById("episode4Modal");

    if(e.target === storyModal){
        closeStoryModal();
    }

    if(e.target === episode4Modal){
        closeEpisode4Modal();
    }
});

function openEpisode4Modal(){

    document
        .getElementById("episode4Modal")
        .classList
        .add("active");
}

function closeEpisode4Modal(){

    document
        .getElementById("episode4Modal")
        .classList
        .remove("active");
}

function openVideoModal(videoPath){

    const modal =
        document.getElementById("videoModal");

    const video =
        document.getElementById("episodeVideo");

    video.src = videoPath;

    modal.classList.add("active");

    video.load();
    video.play();
}

function closeVideoModal(){

    const modal =
        document.getElementById("videoModal");

    const video =
        document.getElementById("episodeVideo");

    video.pause();
    video.currentTime = 0;

    modal.classList.remove("active");
}