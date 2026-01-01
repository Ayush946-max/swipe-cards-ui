// User data
let users = [
  {
    profilePic:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    displayPic:
      "https://plus.unsplash.com/premium_photo-1708271598439-2f5bb4311f5a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM4fHx8ZW58MHx8fHx8",
    pendingMessage: 4,
    location: "Bhopal, India",
    name: "Harshita",
    age: 21,
    interests: [
      { icon: `<i class="ri-music-2-fill"></i>`, interest: "music" },
      { icon: `<i class="ri-quill-pen-fill"></i>`, interest: "writing" },
    ],
    bio: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quasi provident exporro quo deleniti voluptatibus voluptates ipsa eveniet voluptatem earum.",
    isFriend: null,
  },
  {
    profilePic:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBvcnRyYWl0JTIwdGJlJTIwaGVmdGJhfGVufDB8fDB8fHww",
    displayPic:
      "https://images.unsplash.com/photo-1512646605205-78422b7c7896?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIzfHx8ZW58MHx8fHx8",
    pendingMessage: 6,
    location: "Delhi, India",
    name: "Aish",
    age: 24,
    interests: [
      { icon: `<i class="ri-music-2-fill"></i>`, interest: "music" },
      { icon: `<i class="ri-quill-pen-fill"></i>`, interest: "writing" },
    ],
    bio: "Lorem ipsum, ibus voluptates ipsa eveniet voluptatem earum.",
    isFriend: null,
  },
  {
    profilePic:
      "https://images.unsplash.com/photo-1494354145959-25cb82edf23d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI0fHx8ZW58MHx8fHx8",
    displayPic:
      "https://plus.unsplash.com/premium_photo-1681494630816-6711406f51f5?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pendingMessage: 2,
    location: "Bangalore, India",
    name: "Priyanka",
    age: 27,
    interests: [
      { icon: `<i class="ri-music-2-fill"></i>`, interest: "music" },
      { icon: `<i class="ri-quill-pen-fill"></i>`, interest: "writing" },
    ],
    bio: "Lorem ipsum, dolor sit provident exporro quo deleniti voluptatibus voluptates ipsa eveniet voluptatem earum.",
    isFriend: null,
  },
  {
    profilePic:
      "https://images.unsplash.com/photo-1515213038193-95fd9133fc29?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    displayPic:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    pendingMessage: 7,
    location: "Jaipur, India",
    name: "Jenny",
    age: 19,
    interests: [
      { icon: `<i class="ri-music-2-fill"></i>`, interest: "music" },
      { icon: `<i class="ri-quill-pen-fill"></i>`, interest: "writing" },
    ],
    bio: "Lorem ipsum, dolor si pisicing elit. Quasi provident exporro quo deleniti voluptatibus voluptates ipsa eveniet voluptatem earum.",
    isFriend: null,
  },
];

function select(elem) {
  return document.querySelector(elem);
}

let curr = 0;
let isAnimating = false;

// Update profile data
function setData(index) {
  select(".prfimg img").src = users[index].profilePic;
  select(".chaticon .badge").textContent = users[index].pendingMessage;
  select(".location h3").textContent = users[index].location;
  select(".name h1:nth-child(1)").textContent = users[index].name;
  select(".name h1:nth-child(2)").textContent = users[index].age;

  let clutter = "";
  users[index].interests.forEach(function (interest) {
    clutter += `<div class="tag flex items-center gap-2 font-regular bg-white/30 rounded-full px-3 py-1">
          ${interest.icon}
          <h3 class="capitalize text-sm">${interest.interest}</h3>
        </div>`;
  });
  select(".tags").innerHTML = clutter;

  select(".bio p").textContent = users[index].bio;
}

// Animate data smoothly
function animateData(nextIndex) {
  // Animate OUT - slide up and fade
  gsap.to(".details .element", {
    y: "-100%",
    opacity: 0,
    stagger: 0.04,
    duration: 0.5,
    ease: "power2.in",
    onComplete: function () {
      // Update data while invisible
      setData(nextIndex);

      // Animate IN - slide up from bottom and fade in
      gsap.fromTo(
        ".details .element",
        {
          y: "100%",
          opacity: 0,
        },
        {
          y: "0%",
          opacity: 1,
          stagger: 0.06,
          duration: 1,
          ease: "power4.out",
        }
      );
    },
  });
}

// Set initial data
(function setInitial() {
  select(".maincard img").src = users[0].displayPic;
  select(".incomingcard img").src = users[1].displayPic;
  setData(0);
})();

// Change image with smooth animation
function changeImage() {
  if (!isAnimating) {
    isAnimating = true;

    // Calculate next index
    let nextIndex = curr + 1;
    if (nextIndex === users.length) nextIndex = 0;

    // Start data animation
    animateData(nextIndex);

    // Card animation timeline
    let tl = gsap.timeline({
      onComplete: function () {
        isAnimating = false;
        let main = select(".maincard");
        let incoming = select(".incomingcard");

        // Swap z-index
        incoming.classList.remove("z-[2]");
        incoming.classList.add("z-[3]");
        incoming.classList.remove("incomingcard");

        main.classList.remove("z-[3]");
        main.classList.add("z-[2]");

        // Reset main card
        gsap.set(main, {
          scale: 1,
          opacity: 1,
        });

        // Update current index
        curr = nextIndex;

        // Set next card image
        let nextNextIndex = (curr + 1) % users.length;
        main.querySelector("img").src = users[nextNextIndex].displayPic;

        // Swap classes
        main.classList.remove("maincard");
        incoming.classList.add("maincard");
        main.classList.add("incomingcard");
      },
    });

    // Animate cards
    tl.to(
      ".maincard",
      {
        scale: 1.1,
        opacity: 0,
        ease: "circ.out",
        duration: 0.9,
      },
      "a"
    ).from(
      ".incomingcard",
      {
        scale: 0.9,
        opacity: 0,
        ease: "circ.out",
        duration: 1.1,
      },
      "a"
    );
  }
}

// Event listeners
let deny = select(".deny");
let allow = select(".allow");

deny.addEventListener("click", changeImage);
allow.addEventListener("click", changeImage);

// Create overflow containers for smooth animation
(function containerCreator() {
  document.querySelectorAll(".element").forEach(function (element) {
    const div = document.createElement("div");
    div.classList.add(`${element.classList[1]}container`, "overflow-hidden");
    div.appendChild(element);
    select(".details").appendChild(div);
  });
})();
