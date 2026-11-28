/* MMM-HACountdown: ticks every element with class "ha-countdown" and a data-end
 * attribute (Unix seconds) down once per second (H:MM:SS, or M:SS under an hour). Has no display of its own;
 * MMM-HomeAssistantDisplay templates emit the spans and refresh data-end from HA. */
Module.register("MMM-HACountdown", {
	start: function () {
		setInterval(() => {
			const now = Date.now() / 1000;
			document.querySelectorAll(".ha-countdown[data-end]").forEach((el) => {
				const left = Math.max(0, Math.round(Number(el.dataset.end) - now));
				// H:MM:SS with an hour or more left, otherwise M:SS
				const h = Math.floor(left / 3600);
				const m = Math.floor((left % 3600) / 60);
				const s = String(left % 60).padStart(2, "0");
				el.textContent = h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
			});
		}, 1000);
	},
	getDom: function () {
		return document.createElement("div");
	}
});
