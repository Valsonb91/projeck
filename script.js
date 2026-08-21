const container = document.getElementById("love");

const points = [];

// ❤️ heart shape
for (let t = 0; t < Math.PI * 2; t += 0.15) {
  let x = 16 * Math.pow(Math.sin(t), 3);
  let y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t)
          - 2 * Math.cos(3 * t) - Math.cos(4 * t));

  points.push({
    x: 200 + x * 10,
    y: 200 + y * 10
  });
}

// animation
points.forEach((p, i) => {
  const span = document.createElement("span");
  span.className = "heart";
  span.innerHTML = "❤️";

  span.style.left = Math.random() * 400 + "px";
  span.style.top = Math.random() * 400 + "px";

  container.appendChild(span);

  setTimeout(() => {
    span.style.left = p.x + "px";
    span.style.top = p.y + "px";
    span.style.opacity = 1;
    span.style.transform = "scale(1)";
  }, i * 40);
});