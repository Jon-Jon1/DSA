let interval;
let i=0
const red = document.getElementById('redLight')
const yellow = document.getElementById('yellowLight')
const green = document.getElementById('greenLight')

function stop(){
	clearInterval(interval)
}
function loopThingy() {
	
	interval = setInterval((e) => {
		i++
		changeLight();
		
	}, 500);
}

function changeLight(){
	if(i>3){
		i=1
	}
	if(i==0){
		red.classList.remove('active')
		yellow.classList.remove('active')
		green.classList.remove('active')
	}
	if(i==1){
		red.classList.add('active')
		green.classList.remove('active')
		yellow.classList.remove('active')
	}else if(i==3){
		yellow.classList.add('active')
		green.classList.remove('active')
		red.classList.remove('active')
	}else if(i==2){
		green.classList.add('active')
		red.classList.remove('active')
		yellow.classList.remove('active')
	}
}