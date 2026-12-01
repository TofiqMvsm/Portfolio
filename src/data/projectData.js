import img1 from "../assets/images/blog (2).PNG"
import img2 from "../assets/images/third.PNG"
import img3 from "../assets/images/second.PNG"
import img4 from "../assets/images/fourth.PNG"
import img5 from "../assets/images/fifth.PNG"


export const projectData = [
  {
    id: 1,
    heading: "Mern Blog",
    techStack: [
      "React",
      "Axios",
      "Context Api",
      "React-Router",
      "React-Quill",
      "Node JS",
      "Express JS",
      "MongoDB",
      "CORS",
      "JWT",
    ],
    description:
      "The Mern Blog project is a full-stack web application built using the MERN stack (MongoDB, Express.js, React, Node.js). It provides users with functionalities to register, login, and logout. Authenticated users can create, edit, and delete their blog posts, which are displayed on their personal page. Visitors can view these posts and explore the site. Additionally, the project includes features such as user statistics and author profiles to enhance the user experience.",
    img: img1,
    href: "https://mern-blog-1-73kc.onrender.com/",
    source: "https://github.com/TofiqMvsm/mern-blog",
  },
  {
    id: 2,
    heading: "Netflix Clone",
    techStack: [
      "Firebase",
      "React",
      "Scss",
      "Axios",
      "Swiper Js",
      "Redux",
      "React-Player",
      "MUI",
      "Redux Toolkit",
    ],
    description:
      "The Netflix Clone project is a collaborative effort that replicates the popular streaming platform Netflix. Built using React and Firebase, it offers users a wide range of functionalities, including browsing and watching various movies and TV series fetched dynamically from the TMDb API. Users can interact with the application by liking their favorite content and exploring different categories such as films, series, TV shows, and cartoons. This project not only showcases technical skills but also demonstrates collaboration and learning experiences gained through teamwork.",
    img:img2,
    href: "https://netflixproject-n857.onrender.com",
    source: "https://github.com/nivrep1/netflixProject/tree/main",
  },
  {
    id: 3,
    heading: "Who Wants to Be a Millionaire?(Not Responsive)",
    techStack: ["React", "useSound", "Css"],
    description:
      "The Who Wants to Be a Millionaire project is an interactive quiz application developed using React. Users can participate in a quiz game where they answer questions to earn virtual money. Correct answers lead to progressively harder questions, while incorrect answers result in the end of the game. Future developments for this project include expanding the question database, implementing leaderboards to track top performers, and enhancing the user interface for a more engaging experience.",
    img: img3,
    href: "https://tofiq-quiz-app.netlify.app/",
    source: "https://github.com/TofiqMvsm/quiz-app",
  },
  {
    id: 4,
    heading: "Ecommerce Cards",
    techStack: ["HTML", "CSS", "Javascript"],
    description:
      "The Ecommerce Cards project is a JavaScript-based web application that simulates an e-commerce platform's product management system. Users can add items to their shopping cart, which dynamically updates the cart's contents and total price. The project provides insights into the behind-the-scenes functionality of e-commerce websites, allowing users to interact with product cards, manage quantities, and navigate between shopping and checkout processes.",
    img: img4,
    href: "https://tofiqmvsm.github.io/Eccomerce-Cards/index.html",
    source: "https://github.com/TofiqMvsm/Eccomerce-Cards",
  },
  {
    id: 5,
    heading: "Drum Kit",
    techStack: ["HTML", "CSS", "Javascript"],
    description:
      "The Drum Kit project is an interactive web application built using HTML, CSS, and JavaScript. It emulates a virtual drum kit where users can trigger different drum sounds by clicking on the corresponding buttons or pressing the associated keys on their keyboard. This project provides a fun and interactive way for users to explore music and learn about sound generation through web development techniques.",
    img: img5,
    href: "https://tofiqmvsm.github.io/Drum-Kit/",
    source: "https://github.com/TofiqMvsm/Drum-Kit",
  },
];
