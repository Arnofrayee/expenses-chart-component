const $input = document.querySelector("input");
const $button = document.querySelector("button");
const $h2 = document.querySelector("h2");
const $show = document.querySelector(".show");

function adddepense() {}
$button.addEventListener("click", (e) => {
	e.preventDefault();
	const divdep = document.createElement("div");
	const delbtn = document.createElement("button");
	divdep.classList.add("div1");
	divdep.textContent = $input.value;
	delbtn.classList.add("delbtn");
	delbtn.textContent = "Supprimer";
	if ($input.value != "") {
		$h2.remove();
		console.log("hello world");
		$show.appendChild(divdep);
		divdep.appendChild(delbtn);
		delbtn.addEventListener("click", () => {
			divdep.remove();
		});
        
		$input.value = "";
	}
});
