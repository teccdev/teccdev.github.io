const testimonials = [
    {
        quote: "I've never been happier! I am not being held at gunpoint.",
        name: "my grandma",
    },
    {
        quote: "At first I missed my family when I [willingly moved to] Teccinstan. But after seeing how amazing our leader is, I'd never go back.",
        name: "Jay (he definitely said this)",
    },
    {
        quote: "Man i love the femboys here in teccinstan, they're the best i've seen so far!",
        name: "Dante",
        url: "https://x.com/SCDnte1",
    },
    {
        quote: "Teccinstan is a place where you will totally not get forcefemmed.",
        name: "friedman lib",
        url: "https://x.com/libfriedman23",
    },
    {
        quote: "I love my state mandated boyfriend, I'm never going back",
        name: "Bag Acquisition Service",
        url: "https://x.com/FedKilledMcAfee",
    },
    {
        quote: "I love our freedom of speech here! The last thing the military would ever do is force me to say this.",
        name: "Bogdaner",
        url: "https://x.com/bogdanergmd",
    },
];

const SCROLL_SPEED = 60; // pixels per second

function createTestimonial({ quote, name, url }) {
    const blockquote = document.createElement("blockquote");
    blockquote.className = "testimonial-tile";

    const quoteParagraph = document.createElement("p");
    quoteParagraph.textContent = `“${quote}”`;

    const cite = document.createElement("cite");
    cite.append("-- ");

    if (url) {
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = name;
        cite.append(link);
    } else {
        cite.append(name);
    }

    blockquote.append(quoteParagraph, cite);
    return blockquote;
}

function buildRow(container, items, reverse) {
    if (!items.length) return;

    const row = document.createElement("div");
    row.className = "testimonial-row";

    const track = document.createElement("div");
    track.className = "testimonial-track";
    if (reverse) track.classList.add("reverse");

    const set = document.createElement("div");
    set.className = "testimonial-set";

    track.append(set);
    row.append(track);
    container.append(row);

    const appendCopy = (hidden) => {
        items.forEach((item) => {
            const tile = createTestimonial(item);
            if (hidden) tile.setAttribute("aria-hidden", "true");
            set.append(tile);
        });
    };

    // The first copy is exposed to assistive tech; repeats are decorative.
    appendCopy(false);

    const rowWidth = row.clientWidth;
    const singleSetWidth = set.getBoundingClientRect().width;

    if (singleSetWidth > 0 && rowWidth > 0) {
        const copies = Math.max(1, Math.ceil(rowWidth / singleSetWidth));
        for (let index = 1; index < copies; index += 1) {
            appendCopy(true);
        }
    }

    // Duplicate the filled set so the -50% translate loops seamlessly.
    const duplicate = set.cloneNode(true);
    duplicate.setAttribute("aria-hidden", "true");
    track.append(duplicate);

    const trackWidth = track.getBoundingClientRect().width;
    if (trackWidth > 0) {
        track.style.setProperty("--scroll-duration", `${trackWidth / 2 / SCROLL_SPEED}s`);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("testimonials-list");
    if (!container) return;

    const render = () => {
        container.replaceChildren();

        const rows = [[], []];
        testimonials.forEach((testimonial, index) => {
            rows[index % 2].push(testimonial);
        });

        rows.forEach((items, index) => {
            buildRow(container, items, index % 2 === 1);
        });
    };

    render();

    if (typeof ResizeObserver === "undefined") return;

    let lastWidth = container.clientWidth;
    const observer = new ResizeObserver(() => {
        const width = container.clientWidth;
        if (width === lastWidth) return;
        lastWidth = width;
        render();
    });
    observer.observe(container);
});
