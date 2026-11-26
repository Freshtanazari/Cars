
// dark toggle
let body = document.querySelector("body");
let themeButton = document.querySelector(".themebtn");

themeButton.addEventListener("click", function () {
  body.classList.toggle("dark");
});

// stop the search form from reloading the page for now
let searchForm = document.getElementById("search-form");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let searchInput = document.getElementById("search-input");
  let results = searchMovie(movies, searchInput.value);

  displayView("list");
  displayCards(results);
});

// listen for clicks on the view buttons
let menuItems = document.querySelectorAll(".menu-item");

for (let i = 0; i < menuItems.length; i = i + 1) {
  menuItems[i].addEventListener("click", function () {
    let viewName = menuItems[i].id;
    displayView(viewName);
  });
}

//this will be their home work:

// display one view and hide the other views
function displayView(viewName) {
  let views = document.querySelectorAll(".view");
  let menuItems = document.querySelectorAll(".menu-item");

  for (let i = 0; i < views.length; i = i + 1) {
    if (views[i].id === "view-" + viewName) {
      views[i].classList.remove("hidden");
    } else {
      views[i].classList.add("hidden");
    }
  }

  for (let i = 0; i < menuItems.length; i = i + 1) {
    if (menuItems[i].id === viewName) {
      menuItems[i].classList.add("active");
    } else {
      menuItems[i].classList.remove("active");
    }
  }
}

// show the first view and the movie cards
displayView("dashboard");
displayCards(movies);


// variables
let counter; // declare 

counter = 0; // give it a value

const email = "freshtanazari@gmail" // use const

counter++; // increasing by 1

console.log(counter);


// string 
let fullname = "hamida";

// number
let age = 64

// boolean
let isOn = false;
let hasFollow = true;

// undefined 
// null
let bio = null;



console.log(typeof isOn) // type of a variable

let profileInfo1 = {
    fullName : "FN",
    userName : "FN",
    followerCount : 12,
    followingCount : 235,
    postsCount : 23,
    verfied : true,
    picture : "pic.jpg" ,
    // posts : [post1],
    isOnline : false, 
    // friends : [friend1, friend]
}
let profileInfo2 = {
    fullName : "FN",
    userName : "FN",
    followerCount : 12,
    followingCount : 235,
    postsCount : 23,
    verfied : true,
    picture : "pic.jpg" ,
    // posts : [post1],
    isOnline : true, 
    // friends : [friend1, friend]
}
let profileInfo = {
    fullName : "FN",
    userName : "FN",
    followerCount : 12,
    followingCount : 235,
    postsCount : 23,
    verfied : true,
    picture : "pic.jpg" ,
    // posts : [post1],
    isOnline : false, 
    friends : [profileInfo1, profileInfo2]
}


console.log(profileInfo.postsCount)


// postsIncremetor . profileInfo
// access teh posts count
// add one to the osts count
// return

function postsIncrementor(profileInfo){
    profileInfo.postsCount++;
}
postsIncrementor(profileInfo)
console.log(profileInfo.postsCount)


// psuedo code

// displayFriends takes friendsList as input
// empty list
// for loop : loop through the friends list
// take that friendprofile 
// check if they are online
// if true : add a green circle 
// return the whole list

function displayFriends(friends){
    let friendsList = [];
    for(let i = 0; i < friends.length; i++){
        if(friends[i].isOnline == true){
            console.log("added the green circle");
        }
        friendsList.push(friends[i]);
    }
    return friendsList;
}

console.log(displayFriends(profileInfo.friends));

