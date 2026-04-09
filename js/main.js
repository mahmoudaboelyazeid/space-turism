let content = document.getElementById("content");
showHome();

let links = document.querySelectorAll(".nav-link");

links.forEach(link => {

  link.addEventListener("click", () => {
    // نشيل active من العنصر الي اضغط عليه
    links.forEach(l => l.classList.remove("active"));

    // نحط active علي العنصر الي اضغط عليه
    link.classList.add("active");

  });
});

const overlay = document.querySelector(".overlay");

function changeBackground(url) {
  overlay.style.opacity = 0;

  setTimeout(() => {
    overlay.style.backgroundImage = `url('${url}')`;
    overlay.style.opacity = 1;
  }, 300);
}



let destinationsData;
let crewData;
let technoData;

function showHome() {
  content.innerHTML = `
  <div class="smile animate__animated animate__backInLeft">

      <div class="left-content">

        <div class="content">
          <p>So, you want to travel to</p>
          <h1 class="text-uppercase">space</h1>
          <p> Let’s face it; if you want to go to space, you might as well genuinely go to
            outer space and not hover kind of on the edge of it. Well sit back, and relax
            because we’ll give you a truly out of this world experience!</p>
        </div>
      </div>

      <div class="right-content">
        <div class="exp">
          <p class="text-uppercase">explore</p>
        </div>
      </div>
  </div>
  `;
}




async function getData() {


  try {

    let response = await fetch("./data.json")
    let data = await response.json();
    destinationsData = data.destinations;
    crewData = data.crew;
    technoData = data.technology

  } catch (error) {
    console.log(error);
  };


}




function details_Destination(data) {


  // عرض أول كوكب
  showPlanet(data, 0);

  function showPlanet(data, index) {

    let element = data[index];

    content.innerHTML = `
    <div class="smile-2 animate__animated animate__backInLeft">
    
        <div class="l-content">
        <div class="content-2">
        <img class="rounded" src="${"./space-tourism-website-main/starter-code/" + element.images.webp.replace("./", "")}" alt="photo">
        </div>
        </div>
        
      <div class="heading">
        
        <div class="names d-flex justify-content-between align-items-center text-white text-capitalize">
        <div class="moon">Moon</div>
        <div class="mars">Mars</div>
        <div class="europa">Europa</div>
        <div class="titan">Titan</div>
        </div>
        
        <div class="text-content text-white animate__animated animate__bounceInDown">
        <div class = "fs-4">${element.description}</div>
        </div>
        
        <hr class="text-white">
        
        <div class="info animate__animated animate__bounceInDown d-flex justify-content-between text-white text-center">
          <div class="distance">
          <p> Avg. distance</p>
          <p class = "fs-2">${element.distance}</p>
          </div>

          <div class="travel-time">
            <div>
              <p>Est. travel time</p>
              <p class = "fs-2">${element.travel}</p>
            </div>
          </div>

        </div>
    
          
      </div>
    </div>
          `;

    document.querySelector(".moon").onclick = () => showPlanet(data, 0);
    document.querySelector(".mars").onclick = () => showPlanet(data, 1);
    document.querySelector(".europa").onclick = () => showPlanet(data, 2);
    document.querySelector(".titan").onclick = () => showPlanet(data, 3);
  }
}


function details_crew(data) {

  // عرض اول عامل
  showstaff(data, 0);

  function showstaff(data, index) {

    let element = data[index];
    content.innerHTML = `
      <div class="smile-2 animate__backInLeft  animate__animated">
  
        <div class="l-content order">
          <div class="content-3">
            <p class ="fs-2">${element.role}</p>
            <p class="fs-1">${element.name}</p>
            <div class="text-crew">
            ${element.bio}
          </div>
          <div class="div-round">
            <p class="round"></p>
            <p class="round"></p>
            <p class="round"></p>
            <p class="round"></p>
          </div>
  
        </div>
        </div>
        <div class="div-img">
          <div>
            <img src="${"./space-tourism-website-main/starter-code/" + element.images.webp.replace("./", "")}" alt="">
          </div>
        </div>
  
      </div>
      `
    const dots = document.querySelectorAll(".round");

    dots.forEach((dot, i) => {
      dot.onclick = () => {
        showstaff(data, i);

        // نشيل active من الكل
        dots.forEach(d => d.classList.remove("active-dot"));

        // نضيف active للي اتضغط عليه
        dot.classList.add("active-dot");
      };
    });
    document.querySelectorAll(".round")[index].classList.add("active-dot");
  }
}



function details_technology(data) {
  showtech(data, 0);

  function showtech(data, index) {
    let element = data[index];

    content.innerHTML = `
  <div class="smile-2 animate__backInLeft animate__animated">


      <div class="paginations d-flex gap-4 text-white">
        <div class="numbers">
          <p class="one pag">1</p>
          <p class="two pag">2</p>
          <p class="three pag">3</p>
        </div>

        <div>
          <p class = "fs-1">${element.name}</p>
          <p>${element.description}</p>
        </div>
      </div>

      <div>
        <div>
          <img class = "rounded" src="${"./space-tourism-website-main/starter-code/" + element.images.portrait.replace("./", "")}" alt="">
            </div>
      </div>

    </div>
`

    let paginations = document.querySelectorAll(".pag");

    paginations.forEach((num, i) => {

      num.onclick = () => {
        showtech(data, i);
        paginations.forEach(x => x.classList.remove("tech-active"));
        num.classList.add("tech-active");
      }
    })
    document.querySelectorAll(".pag")[index].classList.add("tech-active");
  }
}


getData();



document.getElementById("home").addEventListener('click', (e) => {
  e.preventDefault();
  changeBackground('../space-tourism-website-main/starter-code/assets/home/background-home-desktop.jpg');
  showHome();
})


document.getElementById("Destination").addEventListener('click', (e) => {
  e.preventDefault();

  changeBackground('../space-tourism-website-main/starter-code/assets/destination/background-destination-desktop.jpg');

  if (destinationsData) {
    details_Destination(destinationsData);
  } else {
    Swal.fire({
      title: "Wait",
      text: "Loading data...",
      icon: "info",
      didOpen: () => {
        Swal.showLoading();
      }
    });
  }
});

document.getElementById("content").addEventListener("click", (e) => {
  if (e.target.closest(".right-content")) {
    document.getElementById("Destination").click();
  }
});

document.getElementById("Crew").addEventListener('click', (e) => {
  e.preventDefault();
  changeBackground('../space-tourism-website-main/starter-code/assets/crew/background-crew-desktop.jpg');
  if (crewData) {
    details_crew(crewData);
  } else {
    Swal.fire({
      title: "Wait",
      text: "Loading data...",
      icon: "info",
      didOpen: () => {
        Swal.showLoading();
      }
    });
  }
})

document.getElementById("Technology").addEventListener('click', (e) => {
  e.preventDefault();
  changeBackground('../space-tourism-website-main/starter-code/assets/technology/background-technology-desktop.jpg');
  if (technoData) {
    details_technology(technoData);
  } else {
    Swal.fire({
      title: "Wait",
      text: "Loading data...",
      icon: "info",
      didOpen: () => {
        Swal.showLoading();
      }
    });
  }
})
