// ───────────────────────────────────────────────────────────
// Scrollbar plugins
// ───────────────────────────────────────────────────────────
if (typeof Draggable !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger, Draggable);
} else {
	gsap.registerPlugin(ScrollTrigger);
}

if (navigator.userAgent.indexOf('Mac') > 0) {
	$('html').addClass('mac');
}

class ModalPlugin extends Scrollbar.ScrollbarPlugin {
	static pluginName = 'modal';

	static defaultOptions = {
		open: false,
	};

	transformDelta(delta) {
		return this.options.open ? { x: 0, y: 0 } : delta;
	}
}

class VelocityLimitPlugin extends Scrollbar.ScrollbarPlugin {
	static pluginName = 'velocityLimit';

	static defaultOptions = {
		maxVelocity: 900,    // Максимальная скорость
		damping: 0.05        // Демпфирование при превышении скорости
	};

	transformDelta(delta, fromEvent) {
		if (!fromEvent) return delta;

		const limitedDelta = this.limitVelocity(delta);
		return limitedDelta;
	}

	limitVelocity(delta) {
		const { maxVelocity, damping } = this.options;

		// Вычисляем текущую скорость
		const velocity = Math.sqrt(delta.x * delta.x + delta.y * delta.y);

		if (velocity > maxVelocity) {
			// Применяем демпфирование к превышающей скорости части
			const scale = maxVelocity / velocity;
			return {
				x: delta.x * scale,
				y: delta.y * scale
			};
		}

		return delta;
	}
}

class SoftScrollPlugin extends Scrollbar.ScrollbarPlugin {
	static pluginName = 'SoftScroll';

	transformDelta(delta, fromEvent) {
		const dirX = delta.x > 0 ? 1 : -1;
		const dirY = delta.y > 0 ? 1 : -1;

		if (dirX === this.lockX || dirY === this.lockY) {
			return { x: 0, y: 0 };
		} else {
			this.lockX = null;
			this.lockY = null;
		}

		return delta;
	}

	onRender(Data2d) {
		const { x, y } = Data2d;

		// Up
		if (y < 0 && !this.lockY && Math.abs(y) >= this.scrollbar.scrollTop) {
			this.scrollbar.setMomentum(0, -this.scrollbar.scrollTop);
			this.lockY = -1;
		}

		// Left
		if (x < 0 && !this.lockX && Math.abs(x) >= this.scrollbar.scrollLeft) {
			this.scrollbar.setMomentum(-this.scrollbar.scrollLeft, 0);
			this.lockX = -1;
		}

		// Right
		if (x > 0 && !this.lockX && Math.abs(x) >= (this.scrollbar.limit.x - this.scrollbar.scrollLeft)) {
			this.scrollbar.setMomentum((this.scrollbar.limit.x - this.scrollbar.scrollLeft), 0);
			this.lockX = 1;
		}

		// Down
		if (y > 0 && !this.lockY && Math.abs(y) >= (this.scrollbar.limit.y - this.scrollbar.scrollTop)) {
			this.scrollbar.setMomentum(0, (this.scrollbar.limit.y - this.scrollbar.scrollTop));
			this.lockY = 1;
		}

		if (y === 0) this.lockY = null;
		if (x === 0) this.lockX = null;
	}
}


let deltaScaleX = 1;
let deltaScaleY = 1;
function detectBrowser() {
	let result = 'Other';
	if (navigator.userAgent.indexOf('YaBrowser') !== -1) {
		result = 'Yandex';
	} else if (navigator.userAgent.indexOf('Firefox') !== -1) {
		result = 'Firefox';
	} else if (navigator.userAgent.indexOf('MSIE') !== -1) {
		result = 'Exploder';
	} else if (navigator.userAgent.indexOf('Edge') !== -1) {
		result = 'Edge';
	} else if (navigator.userAgent.indexOf('Safari') !== -1) {
		result = 'Safari';
	} else if (navigator.userAgent.indexOf('Opera') !== -1) {
		result = 'Opera';
	} else if (navigator.userAgent.indexOf('Chrome') !== -1) {
		result = 'Chrome';
	}

	if (result !== 'Firefox') {
		deltaScaleX = 1.3;
		deltaScaleY = 1.3;
	} else {
		deltaScaleX = 1;
		deltaScaleY = 1;
	}
	if ($('html').hasClass('mobile')) {
		deltaScaleX = 1;
		deltaScaleY = 1;
	}
}
detectBrowser();

class ScaleDeltaPlugin extends Scrollbar.ScrollbarPlugin {
	static pluginName = 'scaleDelta';

	transformDelta(delta, fromEvent) {
		return {
			x: delta.x * deltaScaleX,
			y: delta.y * deltaScaleY,
		}
	}
}

Scrollbar.use(ModalPlugin, SoftScrollPlugin, ScaleDeltaPlugin, VelocityLimitPlugin);

// Loading
let anim = 1.2, ease = 'power1.out';


// фикс 100vh
const appHeight = () => {
	const doc = document.documentElement;
	doc.style.setProperty('--app-height', `${window.innerHeight}px`);
	setTimeout(() => ScrollTrigger.refresh(), 200);
}
appHeight();

window.addEventListener('pageshow', () => { setTimeout(function () { appHeight(); }, 0); });
window.addEventListener('resize', () => { appHeight(); }, false);
window.addEventListener("orientationchange", () => { setTimeout(function () { appHeight(); }, 200); }, false);

// SCROLL
let bodyScrollBar;


bodyScrollBar = Scrollbar.init(document.querySelector('.scroll-container'), {
	damping: 0.05,
	thumbMinSize: 50,
	syncCallbacks: true
});


ScrollTrigger.scrollerProxy('.scroll-container', {
	scrollTop(value) {
		if (arguments.length) {
			bodyScrollBar.scrollTop = value;
		}
		return bodyScrollBar.scrollTop;
	}
});

bodyScrollBar.addListener(ScrollTrigger.update);

let menuScrollBar;
if ($('.menu-scroll').length) {
	menuScrollBar = Scrollbar.init(document.querySelector('.menu-scroll'), {
		damping: 0.05,
		thumbMinSize: 50,
		syncCallbacks: true
	});
}


// Scroll to
$(document).on('click', '.scroll-top', function (e) {
	bodyScrollBar.scrollTo(0, 0, 2000);
	e.preventDefault();
});

let topOffset, scrollToId, scrollToHere;
$(document).on('click', '.scroll-to', function (e) {
	scrollToId = $(this).attr('href');
	if ($(this).attr('data-to')) {
		topOffset = document.querySelector(scrollToId).getBoundingClientRect().top - document.querySelector('.' + $(this).attr('data-to')).getBoundingClientRect().top;
	} else {
		topOffset = 0;
	}

	if ($(this).hasClass('scoll-bottom')) {
		topOffset = (document.querySelector(scrollToId).getBoundingClientRect().height - window.innerHeight) * -1;
	}

	scrollToHere = document.querySelector(scrollToId).offsetTop - topOffset + 1;
	bodyScrollBar.scrollTo(0, scrollToHere, 2000);

	e.preventDefault();
});

ScrollTrigger.defaults({ scroller: '.scroll-container', force3D: false, });

// Menu
$(document).on('click', '.trigger', function (e) {
	if ($('html').hasClass('open-menu')) {
		$('html').removeClass('open-menu');
	} else {
		$('html').addClass('open-menu');
	}
	e.preventDefault();
});

// Set
function set() {
	gsap.set('.y-opacity', { opacity: 0, y: '5vw', });
	gsap.set('.from-left', { '--scale': `${0}%`, });
	gsap.set('.from-right', { '--scale': `${100}%`, });
}

// Ready
function ready() {
	gsap.utils.toArray(".section").forEach(function (elem) {
		if (!$(elem).hasClass('active') && !$(elem).hasClass('not-add-active')) {
			ScrollTrigger.create({
				trigger: elem,
				start: "top bottom",
				end: "bottom top",
				onEnter: () => {
					$(elem).addClass('active');
				}
			});
		}
	});

	gsap.utils.toArray(".from-left").forEach(function (elem, i) {
		gsap.to(elem, 1, {
			'--scale': `${100}%`,
			scrollTrigger: {
				trigger: elem,
				start: () => "top bottom",
				toggleActions: 'play none none none',
			}
		});
	});

	gsap.utils.toArray(".from-right").forEach(function (elem, i) {
		gsap.to(elem, 1, {
			'--scale': `${0}%`,
			scrollTrigger: {
				trigger: elem,
				start: () => "top bottom",
				toggleActions: 'play none none none',
			}
		});
	});

	gsap.utils.toArray(".y-opacity").forEach(function (elem) {
		let parentEl = $(elem).parent();
		gsap.to(elem, anim, { opacity: 1, y: 0, ease: ease, scrollTrigger: { trigger: parentEl, start: () => "top bottom", scroller: '.scroll-container', toggleActions: 'play none none none', } });
	});

}

const images = gsap.utils.toArray('img');
const showDemo = () => {
	bodyScrollBar.scrollTo(0, 0, 0);
	set();
	setTimeout(function () {
		ready();
		$('html').addClass('ready');
	}, 1000);
};

if (typeof imagesLoaded !== 'undefined') {
	imagesLoaded(images).on('always', showDemo);
} else {
	showDemo();
}
