$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){
		var vw;
		$(window).resize(function(){
			 vw = $(window).width()/2;
			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
			$('#b11').animate({top:240, left: vw-350},500);
			$('#b22').animate({top:240, left: vw-250},500);
			$('#b33').animate({top:240, left: vw-150},500);
			$('#b44').animate({top:240, left: vw-50},500);
			$('#b55').animate({top:240, left: vw+50},500);
			$('#b66').animate({top:240, left: vw+150},500);
			$('#b77').animate({top:240, left: vw+250},500);
		});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}
	function loopEight() {
	var randleft = 1000 * Math.random();
	var randtop = 500 * Math.random();
	$('#b8').animate({ left: randleft, bottom: randtop }, 10000, function () {
		loopEight();
	});
}

function loopNine() {
	var randleft = 1000 * Math.random();
	var randtop = 500 * Math.random();
	$('#b9').animate({ left: randleft, bottom: randtop }, 10000, function () {
		loopNine();
	});
}


	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7,#b9').addClass('balloons-rotate-behaviour-one');
$('#b2,#b3,#b6,#b8').addClass('balloons-rotate-behaviour-two');

		// $('#b3').addClass('balloons-rotate-behaviour-two');
		// $('#b4').addClass('balloons-rotate-behaviour-one');
		// $('#b5').addClass('balloons-rotate-behaviour-one');
		// $('#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b7').addClass('balloons-rotate-behaviour-one');
		loopOne();
loopTwo();
loopThree();
loopFour();
loopFive();
loopSix();
loopSeven();
loopEight();
loopNine();

		
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});	

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

		
	$('#wish_message').click(function(){
		startConfetti();

		$('#bg-overlay').addClass('active');
		 vw = $(window).width()/2;

		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7,#b8,#b9').stop();
		$('#b1').attr('id','b11');
$('#b2').attr('id','b22');
$('#b3').attr('id','b33');
$('#b4').attr('id','b44');
$('#b5').attr('id','b55');
$('#b6').attr('id','b66');
$('#b7').attr('id','b77');
$('#b8').attr('id','b88');
$('#b9').attr('id','b99');

if ($(window).width() <= 600) {
	$('#b11').animate({top:310, left: vw-160},500);
	$('#b22').animate({top:310, left: vw-120},500);
	$('#b33').animate({top:310, left: vw-80},500);
	$('#b44').animate({top:310, left: vw-40},500);
	$('#b55').animate({top:310, left: vw},500);
	$('#b66').animate({top:310, left: vw+40},500);
	$('#b77').animate({top:310, left: vw+80},500);
	// $('#b88').animate({top:310, left: vw+120},500);
	// $('#b99').animate({top:310, left: vw+160},500);

} else {
	$('#b11').animate({top:240, left: vw-400},500);
	$('#b22').animate({top:240, left: vw-300},500);
	$('#b33').animate({top:240, left: vw-200},500);
	$('#b44').animate({top:240, left: vw-100},500);
	$('#b55').animate({top:240, left: vw},500);
	$('#b66').animate({top:240, left: vw+100},500);
	$('#b77').animate({top:240, left: vw+200},500);
	$('#b88').animate({top:240, left: vw+300},500);
	$('#b99').animate({top:240, left: vw+400},500);
}

		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});
	
	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});
		
		var i;

		function msgLoop (i) {
			$("p:nth-child("+i+")").fadeOut('slow').delay(800).promise().done(function(){
			i=i+1;
			$("p:nth-child("+i+")").fadeIn('slow').delay(1000);
			if(i==50){
				$("p:nth-child(49)").fadeOut('slow').promise().done(function () {
					$('.cake').fadeIn('fast');
				});
				
			}
			else{
				msgLoop(i);
			}			

		});
			// body...
		}
		
		msgLoop(0);
		
	});
});

function startConfetti() {
	const canvas = document.getElementById('confetti-canvas');
	const ctx = canvas.getContext('2d');
	canvas.width = window.innerWidth;
	canvas.height = window.innerHeight;

	let particles = [];

	for (let i = 0; i < 150; i++) {
		particles.push({
			x: Math.random() * canvas.width,
			y: Math.random() * canvas.height - canvas.height,
			r: Math.random() * 6 + 4,
			d: Math.random() * 150,
			color: `hsl(${Math.random() * 360}, 100%, 50%)`,
			tilt: Math.random() * 10 - 10
		});
	}

	function draw() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		particles.forEach(p => {
			ctx.beginPath();
			ctx.fillStyle = p.color;
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
			ctx.fill();
		});
		update();
	}

	function update() {
		particles.forEach(p => {
			p.y += Math.cos(p.d) + 3;
			p.x += Math.sin(p.d);
			if (p.y > canvas.height) {
				p.y = -10;
			}
		});
	}

	let interval = setInterval(draw, 20);

	setTimeout(() => {
		clearInterval(interval);
		ctx.clearRect(0, 0, canvas.width, canvas.height);
	}, 6000);
}



//alert('hello');