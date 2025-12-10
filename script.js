// Array
const hobbies = ["Футбол ойнойм", "Китеп окуйм", "Сайтжасайм", "Сүрөт тартам"];

// For цикли менен сайтка чыгаруу
const hobbyList = document.getElementById("hobbyList");
for(let i = 0; i < hobbies.length; i++){
    const li = document.createElement("li");
    li.textContent = hobbies[i];
    hobbyList.appendChild(li);
}

// Object
const myInfo = {
    name: "Майрамбек",
    age: 13,
    country: "Кыргызстан"
};

document.getElementById("info").textContent = 
`Менин атым ${myInfo.name}, жашым ${myInfo.age}, мен ${myInfo.country}да жашаймын.`;

// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/hasanbaevmajrambek4-design/mai.git
// git push -u origin main