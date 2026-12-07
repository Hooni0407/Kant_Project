// 문제 1
// 1-1
const menuTitle = document.querySelector("#cafe-title");
const menuList = document.querySelectorAll(".menu");
// 1-2
console.log(menuTitle.textContent);
console.log(menuList.length);

// 1-3
menuList.forEach((menu, index) => {
  console.log(`${index + 1}. ${menu.textContent}`);
});

// 1-4
// 완료

// 1-5
menuList[1].classList.add("best");

// 1-6
menuList[3].classList.toggle("soldout");
console.log(`녹차라떼 품절 여부: ${menuList[3].classList.contains("soldout")}`);

// 1-7
const menuListEl = document.querySelector(".menu-list");

const newMenu = document.createElement("li");
newMenu.className = "menu";
newMenu.textContent = "아이스티";
menuListEl.append(newMenu);

// 1-8
menuList[2].remove();

// 1-9
const notice = document.querySelector("#notice");
notice.innerHTML = "<b>New<b> 아이스티 출시!";

// 1-10
const finalMenus = document.querySelectorAll(".menu");
console.log(`최종 메뉴 수: ${finalMenus.length}`);
