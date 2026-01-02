// const rightArrow = document.querySelector(".ri-arrow-right-s-line");
// const accord = document.querySelector(".hasright");

// accord.addEventListener("click", () => {
//   rightArrow.classList.toggle("arrow-rotate");
// });

var options = {
  series: [
    {
      name: "Actual",
      group: "budget",
      data: [
        32500, 29500, 40000, 40500, 28000, 44500, 20000, 16000, 32500, 29500,
        40000, 40500,
      ],
    },
    {
      name: "Projection",
      group: "budget",
      data: [
        44500, 20000, 16000, 32500, 29500, 40000, 40500, 28000, 44500, 20000,
        32500, 29500,
      ],
    },
  ],
  chart: {
    type: "bar",
    height: 260,
    stacked: true,
  },
  responsive: [
    {
      breakpoint: 1518,
      options: {
        chart: {
          height: 308,
        },
      },
    },
  ],

  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "20%",
    },
  },
  xaxis: {
    categories: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
  },
  fill: {
    opacity: 1,
  },
  colors: ["#727cf5", "#dee2e6"],
  yaxis: {
    labels: {
      formatter: (val) => {
        return val / 500 + "K";
      },
    },
  },
  legend: {
    position: "top",
    horizontalAlign: "left",
  },
  dataLabels: {
    enabled: false,
  },
};

var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();

// ================ Second Chart =======================

var options = {
  series: [
    {
      name: "series1",
      data: [10, 20, 15, 25, 20, 30, 20],
    },
    {
      name: "series2",
      data: [0, 15, 10, 30, 15, 35, 25],
    },
  ],
  chart: {
    height: 353,
    zoom: {
      enabled: false,
    },
  },
  dataLabels: {
    enabled: false,
  },
  colors: ["rgb(114, 124, 245)", "rgb(10, 207, 151)"],
  stroke: {
    curve: "smooth",
  },
  xaxis: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  yaxis: {
    labels: {
      formatter: function (value) {
        return (value * 9) / 10 + "K";
      },
    },
  },
  grid: {
    show: true,
    borderColor: "#dee2e6",
  },
};

var chart = new ApexCharts(document.querySelector("#second-chart"), options);
chart.render();

// =============== Map Js =================

var map = new jsVectorMap({
  selector: "#map",
  map: "world",
  zoomOnScroll: false,
  markers: [
    {
      name: "New York",
      coords: [40.73061, -73.935242],
      style: {
        initial: {
          fill: "rgb(114, 124, 245)",
        },
      },
    },
    {
      name: "Singapore",
      coords: [1.29027, 103.851959],
      style: {
        initial: {
          fill: "rgb(114, 124, 245)",
        },
      },
    },
    {
      name: "Sydney",
      coords: [-33.865143, 151.2099],
      style: {
        initial: {
          fill: "rgb(114, 124, 245)",
        },
      },
    },
    {
      name: "San Francisco",
      coords: [37.77493, -122.41942],
      style: {
        initial: {
          fill: "rgb(114, 124, 245)",
        },
      },
    },
  ],
});

var markers = [
  { coords: [26.8206, 30.8025], offsets: [14, 10] },
  { coords: [56.1304, 106.3468], offsets: [7, -7] },
  { coords: [48.379433, 31.16558] },
];

//   ============== Circle Chart JS ==================

var options = {
  series: [44, 55, 41, 17],
  chart: {
    type: "donut",
    height: 222,
    width: 250,
  },
  colors: ["#727cf5", "#10cd98", "#fa5c7c", "#ffbc00"],
  // responsive: [{
  //   breakpoint: 480,
  //   options: {
  //     chart: {
  //       width: 337
  //     },

  //     legend: {
  //       position: 'bottom'
  //     }
  //   }
  // }]
};

var chart = new ApexCharts(document.querySelector("#circle-chart"), options);
chart.render();

// ================= Hmaburger Js =======================

const sideNav = document.querySelector(".desktop-side-nav");
const hamburger = document.querySelector(".hamburger");
const main = document.querySelector(".main-box");
const topNav = document.querySelector(".top-nav");
const mobileNav = document.querySelector(".mobile-side-nav");
const crossIcon = document.querySelector(".cross");


hamburger.addEventListener("click", () => {
  sideNav.classList.toggle("hide");
  if (sideNav.classList.contains("hide")) {
    topNav.style.marginLeft = "70px";
    main.style.marginLeft = "70px";
    console.log("desktop nav close and mobile is open");
  } else {
    topNav.style.marginLeft = "260px";
    main.style.marginLeft = "260px";
    console.log("mobile nav close and desktop is open");
  }
  mobileNav.classList.toggle("hide");
});

crossIcon.addEventListener("click" , ()=>{
  sideNav.classList.toggle("hide");
})

window.addEventListener("resize" , ()=>{
  if(window.innerWidth > 1141){
    sideNav.classList.remove("hide");
    mobileNav.classList.add("hide");
    if (sideNav.classList.contains("hide")) {
      topNav.style.marginLeft = "70px";
      main.style.marginLeft = "70px";
      console.log("desktop nav close and mobile is open");
    } else {
      topNav.style.marginLeft = "260px";
      main.style.marginLeft = "260px";
      console.log("mobile nav close and desktop is open");
    }
  }
  else if(window.innerWidth < 1141){
    mobileNav.classList.remove("hide");
    sideNav.classList.add("hide");
    if (sideNav.classList.contains("hide")) {
      topNav.style.marginLeft = "70px";
      main.style.marginLeft = "70px";
      console.log("desktop nav close and mobile is open");
    } else {
      topNav.style.marginLeft = "260px";
      main.style.marginLeft = "260px";
      console.log("mobile nav close and desktop is open");
    }
  }
})



const country = document.querySelector(".english-country");
const moreCountry = document.querySelector(".more-country");
const apps = document.querySelector(".apps-icon");
const appsBox = document.querySelector(".apps-dropdown");


country.addEventListener("click", () => {
      moreCountry.classList.toggle("country-effect");
});

apps.addEventListener("click", () => {
    appsBox.classList.toggle("apps-effect");
});


document.addEventListener("click" , (e)=>{
  if (!country.contains(e.target) && e.target !== moreCountry) {
    moreCountry.classList.remove("country-effect");
  }
   if(!apps.contains(e.target) && e.target !== appsBox){
    appsBox.classList.remove("apps-effect");
  }

})