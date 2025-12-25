import React from "react";
import Home from "../pages/Home";
const App = () => {
  const profile = [
    {
      title: "Monkey D. Luffy",
      about:
        "Captain of the Straw Hat Pirates aiming to become the Pirate King.",
      likesCount: 52,
      postsCount: 128,
      viewsCount: 120,
      profilePic:
        "https://i.pinimg.com/736x/2a/9f/3a/2a9f3a77ad234d267c60cb5294993b20.jpg",
    },
    {
      title: "Roronoa Zoro",
      about: "Master swordsman and combatant of the Straw Hat Pirates.",
      likesCount: 48,
      postsCount: 96,
      viewsCount: 98,
      profilePic:
        "https://i.pinimg.com/736x/b8/25/56/b82556f1d42b334d7fef7aa60a8e308a.jpg",
    },
    {
      title: "Nami",
      about: "Navigator of the Straw Hats with exceptional map-making skills.",
      likesCount: 61,
      postsCount: 142,
      viewsCount: 150,
      profilePic:
        "https://i.pinimg.com/736x/bb/f5/1f/bbf51febe6164637a064f21db1ca0465.jpg",
    },
    {
      title: "Usopp",
      about:
        "Sniper of the Straw Hat Pirates known for creativity and bravery.",
      likesCount: 39,
      postsCount: 88,
      viewsCount: 72,
      profilePic:
        "https://i.pinimg.com/736x/fc/9c/88/fc9c887a750a0d284e50adf82cbf2d89.jpg",
    },
    {
      title: "Sanji",
      about: "Chef of the Straw Hats who fights using powerful kicks.",
      likesCount: 45,
      postsCount: 110,
      viewsCount: 102,
      profilePic:
        "https://i.pinimg.com/736x/2a/1d/61/2a1d614dda8e4549d8e28686abaa73d1.jpg",
    },
    {
      title: "Tony Tony Chopper",
      about: "Doctor of the Straw Hat Pirates and a lovable reindeer.",
      likesCount: 70,
      postsCount: 160,
      viewsCount: 180,
      profilePic:
        "https://i.pinimg.com/1200x/10/df/59/10df59308d9509b3d454f2d836362ae7.jpg",
    },
    {
      title: "Nico Robin",
      about: "Archaeologist of the Straw Hats seeking the true history.",
      likesCount: 53,
      postsCount: 104,
      viewsCount: 115,
      profilePic:
        "https://i.pinimg.com/736x/e3/7e/42/e37e4210a3dd55db23f9dbc9affd0c83.jpg",
    },
    {
      title: "Franky",
      about: "Shipwright of the Straw Hat Pirates and a cyborg.",
      likesCount: 36,
      postsCount: 76,
      viewsCount: 68,
      profilePic:
        "https://i.pinimg.com/736x/b1/45/28/b14528c261ec1b5377c7ffbe97247d2e.jpg",
    },
    {
      title: "Brook",
      about: "Musician of the Straw Hat Pirates with a soul-powered sword.",
      likesCount: 41,
      postsCount: 90,
      viewsCount: 83,
      profilePic:
        "https://i.pinimg.com/1200x/4d/13/fa/4d13fa22fa6ca67d5fba1c9b26d8c8df.jpg",
    },
    {
      title: "Jinbe",
      about: "Helmsman of the Straw Hat Pirates and master of Fish-Man Karate.",
      likesCount: 47,
      postsCount: 84,
      viewsCount: 91,
      profilePic:
        "https://i.pinimg.com/1200x/d0/d5/91/d0d59102cf996bdd113c54019099fea1.jpg",
    },
  ];

  return (
    <div className="px-12 py-5 min-h-screen w-vw flex gap-10 flex-wrap bg-gray-700">
      {profile.map((user, index) => (
        <Home key={index} user={user} />
      ))}
    </div>
  );
};

export default App;
