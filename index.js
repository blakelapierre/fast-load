function fastLoad(version) {
	if (localStorage) {
		const blob = localStorage.getItem('fast-' + version);
		if (blob) {
			load(blob);
		}
		else {
			fetch('/fast/' + version)
				.then(function (response) {
					if (!response.ok) {
						throw new Error(`HTTP error! Status: ${response.status}`);
					}
					else return response.blob();
				})
				.then(function (blob) {
					localStorage.setItem('fast-' + version, blob);
					fastLoad(blob);
				});
		}
	}
	else {
		//no good
	}

	function load(blob) {
	    const o = JSON.parse(blob);
		const js = o.js;
		const style = o.style;
		const body = o.body;

		if (style) {
			const s = document.createElement('style');
			s.innerHtml = style;
			document.head.appendChild(s);
		}

		if (body) {
			document.body.innerHtml = body;
		}

		if (js) {
			const j = document.createElement('script');
			j.innerHtml = js;
			document.head.appendChild(j);
		}
	}
}