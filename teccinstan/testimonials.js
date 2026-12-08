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
    {
        quote: "This [amazing] place fucking [rocks]! I [love] my fucking [awesome] country!",
        name: "A Australian",
        url: "https://x.com/A__Australian",
    },
    {
        quote: "It's great or something. How much am I getting paid for this?",
        name: "The Throngler",
        url: "https://x.com/bj0rn1rr",
    },
    {
        quote: "Teccinstan apparently is a great place to visit so I came to check it out and now I can’t leave.. 10/10 (Rating adjusted for accuracy)",
        name: "Connie",
        url: "https://x.com/ConniClassified",
    },
    {
        quote: "man I love teccinstan, ok now when do I get my money",
        name: "mike hock",
        url: "https://x.com/CyclopsHoppe",
    },
    {
        quote: "When dear leader took me to Teccinstan, I was shaking and crying with tears of joy. I never want to leave.",
        name: "Poval",
        url: "https://x.com/poval__",
    },
    {
        quote: "Teccinstan cured my chronic erectile dysfunction!",
        name: "EthnicIsraelite",
        url: "https://x.com/BHBELSI",
    },
    {
        quote: "Every morning at 6am, supreme leader reminds me how free I am and wishes me a wonderful 18 hr workday in the cobalt mines!",
        name: "Liberty Penguin",
        url: "https://x.com/libertypenguin0",
    },
    {
        quote: "My lawyers advise me to say that Teccinstan is a wonderful place",
        name: "Project Antiproject",
        url: "https://x.com/ProjectAntiproj",
    },
    {
        quote: "i entered teccinstan and i love it here and im definitely not stuck here against my will",
        name: "Sancho",
        url: "https://x.com/SanchoTheChud",
    },
    {
        quote: "I LOVE Teccinstanis",
        name: "Silver Stew",
        url: "https://x.com/SilberStew",
    },
];

const SCROLL_SPEED = 60; // pixels per second
const ROW_COUNT = 4;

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
        track.style.setProperty(
            "--scroll-duration",
            `${trackWidth / 2 / SCROLL_SPEED}s`,
        );
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("testimonials-list");
    if (!container) return;

    const render = () => {
        container.replaceChildren();

        const rows = Array.from({ length: ROW_COUNT }, () => []);
        testimonials.forEach((testimonial, index) => {
            rows[index % ROW_COUNT].push(testimonial);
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
