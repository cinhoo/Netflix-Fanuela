function selectProfile(){

    document.body.style.opacity = "0";

    setTimeout(() => {

        window.location.href = "home.html";

    }, 1000);
}

function showPlanMessage(){

    document.getElementById("modal").style.display = "flex";
}

function closeModal(){

    document.getElementById("modal").style.display = "none";
}

window.onclick = function(event){

    const modal = document.getElementById("modal");

    if(event.target === modal){

        modal.style.display = "none";
    }
}

function openManageProfile(){

    const currentName =
        document.getElementById("profileName").innerText;

    document.getElementById("newProfileName").value =
        currentName;

    document.getElementById("manageModal").style.display =
        "flex";
}

function closeManageProfile(){

    document.getElementById("manageModal").style.display =
        "none";
}

function saveProfileName(){

    const newName =
        document.getElementById("newProfileName")
        .value
        .trim();

    if(newName === ""){

        alert("Digite um nome válido.");

        return;
    }

    document.getElementById("profileName").innerText =
        newName;

    localStorage.setItem(
        "profileName",
        newName
    );

    closeManageProfile();
}

window.addEventListener("DOMContentLoaded", () => {

    const intro =
        document.getElementById("netflixIntro");

    if(intro){

        setTimeout(() => {

            intro.classList.add("is-hidden");

        }, 4600);
    }

    const savedName =
        localStorage.getItem("profileName");

    if(savedName){

        document.getElementById("profileName")
        .innerText = savedName;
    }
});

