const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.querySelector(".menu-icon").textContent = isOpen ? "☰" : "×";
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".menu-icon").textContent = "☰";
    siteNav.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#contact-name").value.trim();
  const email = document.querySelector("#contact-email").value.trim();
  const message = document.querySelector("#contact-message").value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:abelkacem412@gmail.com?subject=${subject}&body=${body}`;
});

const butterflyHues = [0, 55, 115, 185, 245, 300];
const glitterColors = ["#d886a2", "#a58bcb", "#69a99e", "#d9b866"];
const butterfliesPerPress = 12;
const butterflyClusterRings = [
  { count: 3, radius: 0.4, start: 0 },
  { count: 4, radius: 0.72, start: 3 },
  { count: 5, radius: 1, start: 7 },
];
const occupiedSpaceSelector = "header, footer, a, button, input, textarea, select, summary, p, h1, h2, h3, h4, li, article, aside, figure, img, svg, [role], [contenteditable='true'], .paper-card, .hero-art";

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element) || target.closest(occupiedSpaceSelector)) return;

  const flightMargin = 36;
  const flightWidth = Math.max(0, window.innerWidth - flightMargin * 2);
  const flightHeight = Math.max(0, window.innerHeight - flightMargin * 2);
  const clusterRadius = Math.max(0, Math.min(110, (Math.min(window.innerWidth, window.innerHeight) - flightMargin * 2) / 2 - 12));
  const clusterCenterX = Math.max(flightMargin + clusterRadius, Math.min(window.innerWidth - flightMargin - clusterRadius, event.clientX));
  const clusterCenterY = Math.max(flightMargin + clusterRadius, Math.min(window.innerHeight - flightMargin - clusterRadius, event.clientY));
  const clusterRotation = Math.random() * Math.PI * 2;
  const minimumTravel = Math.min(180, Math.hypot(flightWidth, flightHeight) * 0.25);
  const targetSpacing = Math.min(105, Math.max(58, Math.sqrt((flightWidth * flightHeight) / butterfliesPerPress) * 0.68));
  const targetPoints = [];

  for (let index = 0; index < butterfliesPerPress; index += 1) {
    const butterfly = document.createElement("span");
    const image = document.createElement("img");
    const ring = butterflyClusterRings.find((candidate) => index < candidate.start + candidate.count);
    const indexInRing = index - ring.start;
    const angle = clusterRotation + (indexInRing / ring.count) * Math.PI * 2 + (Math.random() - 0.5) * 0.06;
    const radius = clusterRadius * ring.radius + (Math.random() - 0.5) * 5;
    const startX = clusterCenterX + Math.cos(angle) * radius;
    const startY = clusterCenterY + Math.sin(angle) * radius;
    let targetX = flightMargin;
    let targetY = flightMargin;
    let bestScore = -1;

    for (let attempt = 0; attempt < 80; attempt += 1) {
      const candidateX = flightMargin + Math.random() * flightWidth;
      const candidateY = flightMargin + Math.random() * flightHeight;
      const travelDistance = Math.hypot(candidateX - startX, candidateY - startY);
      let nearestTarget = Infinity;

      for (const point of targetPoints) {
        nearestTarget = Math.min(nearestTarget, Math.hypot(candidateX - point.x, candidateY - point.y));
      }

      const score = Math.min(travelDistance / Math.max(minimumTravel, 1), nearestTarget / targetSpacing);
      if (score > bestScore) {
        bestScore = score;
        targetX = candidateX;
        targetY = candidateY;
      }
      if (score >= 1) break;
    }

    targetPoints.push({ x: targetX, y: targetY });
    const flightX = targetX - startX;
    const flightY = startY - targetY;
    const driftX = flightX * 0.68 + (Math.random() - 0.5) * 50;
    const driftY = flightY * 0.68 + (Math.random() - 0.5) * 50;

    butterfly.className = "butterfly-flight";
    butterfly.setAttribute("aria-hidden", "true");
    butterfly.style.left = `${startX}px`;
    butterfly.style.top = `${startY}px`;
    butterfly.style.setProperty("--flight-drift-x", `${driftX}px`);
    butterfly.style.setProperty("--flight-drift-y", `${driftY}px`);
    butterfly.style.setProperty("--flight-mid-x", `${(driftX + flightX) / 2}px`);
    butterfly.style.setProperty("--flight-mid-y", `${(driftY + flightY) / 2}px`);
    butterfly.style.setProperty("--flight-x", `${flightX}px`);
    butterfly.style.setProperty("--flight-y", `${flightY}px`);
    butterfly.style.setProperty("--flight-rotation", `${(Math.random() - 0.5) * 90}deg`);
    butterfly.style.setProperty("--flight-hue", `${butterflyHues[Math.floor(Math.random() * butterflyHues.length)]}deg`);
    butterfly.style.setProperty("--flight-delay", `${index * 45}ms`);
    butterfly.style.setProperty("--flight-duration", `${2.8 + Math.random()}s`);

    image.src = "blue-butterfly-cutout.png";
    image.alt = "";
    butterfly.append(image);
    butterfly.addEventListener("animationend", () => butterfly.remove(), { once: true });
    document.body.append(butterfly);
  }

  for (let index = 0; index < 18; index += 1) {
    const glitter = document.createElement("span");
    const driftX = (Math.random() - 0.5) * 190;
    const driftY = (Math.random() - 0.5) * 190;

    glitter.className = "glitter";
    glitter.dataset.glyph = index % 4 === 0 ? "✦" : index % 4 === 1 ? "✧" : "·";
    glitter.setAttribute("aria-hidden", "true");
    glitter.style.left = `${event.clientX}px`;
    glitter.style.top = `${event.clientY}px`;
    glitter.style.setProperty("--glitter-x", `${driftX}px`);
    glitter.style.setProperty("--glitter-y", `${driftY}px`);
    glitter.style.setProperty("--glitter-mid-x", `${driftX * 0.35}px`);
    glitter.style.setProperty("--glitter-mid-y", `${driftY * 0.35}px`);
    glitter.style.setProperty("--glitter-color", glitterColors[Math.floor(Math.random() * glitterColors.length)]);
    glitter.style.setProperty("--glitter-size", `${6 + Math.random() * 12}px`);
    glitter.style.setProperty("--glitter-delay", `${Math.random() * 160}ms`);
    glitter.addEventListener("animationend", () => glitter.remove(), { once: true });
    document.body.append(glitter);
  }
});
