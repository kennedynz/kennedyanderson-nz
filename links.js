/* EVERYTHING YOU CAN CHANGE IS IN HERE: words, links, photos, order.
   Each cover line opens a story. Keep the quotes and commas as they are.
   "id" is the end of the address: kennedyanderson.nz/#nada opens Nada.
   "tag" is the name that shows in the stats. */
window.PAGE = {
  name: "Kennedy",
  issue: "January 2027",
  role: "Founder and Creative Director",

  // New photo, new issue. ink is the colour of the big name: "dark" on a pale photo, "light" on a dark one
  covers: [
    { photo: "img/cover-1.webp", ink: "dark", position: "50% 0%" },
    { photo: "img/cover-2.webp", ink: "dark", position: "50% 0%" },
    { photo: "img/twc.webp", ink: "dark", position: "82% 0%" }
  ],

  // The big one on the cover
  main: { small: "My course opens in January", big: "Join the waitlist",
          link: "https://socialstostorefront.com/pages/socials-to-storefront", tag: "groundwork-waitlist" },

  socials: [
    { icon: "instagram", name: "Instagram", link: "https://www.instagram.com/kennedynz" },
    { icon: "tiktok",    name: "TikTok",    link: "https://www.tiktok.com/@kennedynz" },
    { icon: "youtube",   name: "YouTube",   link: "https://www.youtube.com/@Kennedyanz" },
    { icon: "linkedin",  name: "LinkedIn",  link: "https://www.linkedin.com/in/kennedyanderson/" }
  ],

  // The tracking added to links on our own sites
  tracking: { source: "instagram", medium: "linkinbio", campaign: "kennedynz-linkpage" },
  ourSites: ["socialstostorefront.com", "whiteningco.nz", "nada.nz"],

  stories: [
    { id: "the-whitening-co", line: "The Whitening Co", sub: "Started at a rented desk",
      photo: "img/twc.webp", position: "50% 22%", title: "Started at a rented desk",
      text: [
        "I didn't like my smile, so I bought every whitening kit I could find on Instagram. Sometimes on Mum's credit card. In 2018 I rented a desk and started designing the one I actually wanted.",
        "Sale number one was Mum. Sale number two was Oli's mum. Now it's in Life Pharmacy and Unichem nationwide."
      ],
      links: [
        { name: "Shop The Whitening Co", text: "whiteningco.nz", link: "https://whiteningco.nz/", tag: "twc-home", big: true },
        { name: "Platinum Strips", text: "Straight to the strips", link: "https://whiteningco.nz/products/platinum-strips", tag: "platinum-strips" },
        { name: "Read the whole story", text: "My notebook, photos and all", link: "https://socialstostorefront.com/pages/notebook", tag: "my-story" },
        { name: "@thewhiteningco", text: "On Instagram", link: "https://www.instagram.com/thewhiteningco" }
      ],
      extra: { photo: "img/first-office.webp", caption: "our first office, nov 2018" } },

    { id: "build-your-own", line: "Build your own", sub: "Guides and the course",
      photo: "img/sts.webp", position: "50% 10%", title: "Build your own brand",
      text: [
        "People message me all the time wanting to pick my brain about starting a brand. I can never say no, but I can't do it one call at a time forever.",
        "So I wrote it all down, mistakes included. It's called Socials to Storefront."
      ],
      links: [
        { name: "The Full Stack", text: "All six of my guides", price: "$97", link: "https://socialstostorefront.com/products/the-full-stack", tag: "full-stack", big: true },
        { name: "Groundwork, the course", text: "Opens in January", link: "https://socialstostorefront.com/pages/socials-to-storefront", tag: "groundwork-course" },
        { name: "Flick through my notebook", text: "Ten years of it", price: "free", link: "https://socialstostorefront.com/pages/notebook", tag: "notebook" }
      ] },

    { id: "kontent-and-co", line: "Kontent & Co", sub: "My third and final agency",
      photo: "img/kontent.webp", position: "50% 62%", title: "My third and final agency",
      text: [
        "Three agencies taught me basically every industry: farming, gaming, fashion, e-bikes. It always comes down to the same thing, making people feel something about what you're selling.",
        "That's what made us realise we had to start something that could offer everything. So in 2023 we started Kontent & Co: branding, websites, photo and video, for clients and for our own brands.",
        "We're more of a creative marketing partner. We've built so many custom experiences for our own brands, and we look at it end to end, not just one quick marketing trick. We help brands stay exciting online."
      ],
      message: { label: "Want to work with us?", placeholder: "Your brand, and what you need a hand with", about: "Kontent & Co" },
      links: [ { name: "@kontentandco", text: "On Instagram", link: "https://www.instagram.com/kontentandco" } ] },

    { id: "nada", line: "Nada", sub: "Doing it all over again",
      photo: "img/nada.webp", position: "50% 50%", title: "Doing it all over again",
      text: [
        "Nada is cleaning without the single-use plastic. Drop a tablet in the bottle, add water, let it fizz.",
        "Right now we're redoing the whole brand, and then we're putting it back out there. This is the before. Come and watch the after."
      ],
      links: [
        { name: "Follow the redo", text: "@nada.nz on Instagram", link: "https://www.instagram.com/nada.nz", big: true },
        { name: "See Nada as it is now", text: "nada.nz", link: "https://nada.nz/", tag: "nada-home" }
      ] },

    { id: "work-with-me", line: "Work with me", sub: "First call's free",
      photo: "img/cover-2.webp", position: "50% 14%", title: "Work with me",
      text: [ "One on one, about your brand. Start with a free 15-minute call and we'll see if it's a good fit." ],
      links: [
        { name: "Book a free call", text: "15 minutes", price: "free", link: "https://learn.socialstostorefront.com/book/discovery", tag: "discovery", big: true },
        { name: "Strategy sessions and coaching", text: "Both ways to work with me", link: "https://socialstostorefront.com/pages/work-with-ken", tag: "work-with-ken" }
      ] },

    { id: "ask-me-anything", line: "Ask me anything", sub: "I might answer in a post",
      photo: "img/ken.webp", position: "50% 40%", title: "Ask me anything",
      text: [ "Got a burning question about building a brand? Ask it. I might answer it in a post." ],
      message: { label: "Your question", placeholder: "How did you get into pharmacies?", about: "" },
      links: [] }
  ],

  // The message boxes copy what they wrote, then open Instagram
  message: { button: "Copy it and open my DMs", after: "Copied. Paste it into the chat and send.",
             small: "Nothing is saved here. It only reaches me when you send it.", dm: "https://ig.me/m/kennedynz" },

  // On a computer, this is the page beside the cover
  letter: { title: "Hey, I'm Ken.",
    text: [ "I've spent ten years building brands. More failures than not, and I wrote those down too.",
            "Pick a line off the cover." ],
    links: [ { name: "Read my notebook", text: "From a rented desk to national retail", link: "https://socialstostorefront.com/pages/notebook", tag: "letter-notebook", big: true } ],
    photo: "img/first-office.webp", position: "50% 50%" },

  // The hidden one: tap the barcode
  secret: { id: "the-real-cover-star", title: "The real cover star", photo: "img/the-help.webp", position: "50% 62%",
    text: [ "You scanned the barcode. He was meant to be on the front, but he ate the packaging.",
            "He can't give business advice, so here's mine: ten questions to ask before you spend a dollar on a product." ],
    links: [ { name: "The Product Checklist", text: "On him", price: "free", link: "https://socialstostorefront.com/pages/product-checklist", tag: "secret-dog", big: true } ] }
};
