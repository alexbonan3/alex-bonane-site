
import React from "react";

const SITE_DATA = {
  name: "Alex Bonane",
  tagline: "Helping you take control of your financial future.",
  about:
    "I'm Alex Bonane, a dedicated financial agent who helps individuals and families manage, grow, and protect their money. Whether you're looking to get out of debt, start investing, or plan for long-term financial stability, I’m here to guide you every step of the way.",
  projects: [
    {
      title: "Personal Finance Planning",
      desc: "Tailored financial plans designed to fit your income, goals, and lifestyle.",
      link: "#contact",
    },
    {
      title: "Investment Guidance",
      desc: "Helping you make informed decisions about saving and investing for your future.",
      link: "#contact",
    },
    {
      title: "Debt Management Solutions",
      desc: "Strategies to help you pay off debt faster and build long-term stability.",
      link: "#contact",
    },
  ],
  contactEmail: "alexbonane2@gmail.com",
  instagram: "https://www.instagram.com/alex_tg4g/",
  bookingLink: "https://calendly.com/",
};

export default function App() {
  const { name, tagline, about, projects, contactEmail, instagram, bookingLink } = SITE_DATA;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="border-b bg-white/60 backdrop-blur sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-semibold">{name.split(' ')[0].slice(0,2)}</div>
            <div>
              <div className="font-semibold">{name}</div>
              <div className="text-xs text-gray-500">{tagline}</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#projects" className="hover:text-indigo-600">Services</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
            <a href={instagram} target="_blank" className="px-3 py-2 border rounded-md text-sm hover:bg-gray-100">Instagram</a>
          </nav>
          <div className="md:hidden">
            <button aria-label="Open menu" className="px-3 py-2 border rounded-md">Menu</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
        <section className="grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Hi — I'm <span className="text-indigo-600">{name}</span>.
            </h1>
            <p className="mt-4 text-lg text-gray-700">{tagline}</p>
            <p className="mt-6 text-gray-600 max-w-lg">{about}</p>
            <div className="mt-6 flex gap-3 flex-wrap">
              <a href="#contact" className="inline-block px-5 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:opacity-95">Get Financial Help</a>
              <a href={bookingLink} target="_blank" className="inline-block px-5 py-3 bg-pink-600 text-white rounded-lg shadow-md hover:opacity-95">Book a Free Consultation</a>
              <a href={`mailto:${contactEmail}`} className="inline-block px-5 py-3 border rounded-lg">Email Me</a>
            </div>
            <div className="mt-8 text-sm text-gray-500">Let’s work together to build your financial future.</div>
          </div>
          <div className="mx-auto w-full max-w-md">
            <div className="h-56 rounded-2xl bg-gradient-to-br from-indigo-50 to-pink-50 flex items-center justify-center border">
              <div className="text-center">
                <div className="text-2xl font-bold">Financial Freedom Starts Here</div>
                <div className="mt-2 text-sm text-gray-600">Take your first step toward financial independence.</div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mt-16">
          <h2 className="text-2xl font-semibold">About Me</h2>
          <p className="mt-4 text-gray-600 max-w-3xl">{about}</p>
        </section>

        <section id="projects" className="mt-16">
          <h2 className="text-2xl font-semibold">My Services</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={i} project={p} />
            ))}
          </div>
        </section>

        <section id="contact" className="mt-16">
          <h2 className="text-2xl font-semibold">Contact Me</h2>
          <p className="mt-3 text-gray-600">Need help with your finances? Fill out the form or contact me directly.</p>

          <form action="https://formspree.io/f/mqazjvzo" method="POST" className="mt-6 grid gap-4 max-w-xl">
            <input type="text" name="name" placeholder="Your name" className="w-full px-4 py-3 border rounded-md" required />
            <input type="email" name="email" placeholder="Your email" className="w-full px-4 py-3 border rounded-md" required />
            <textarea name="message" placeholder="Your message" className="w-full px-4 py-3 border rounded-md h-28" required></textarea>
            <button type="submit" className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:opacity-95">Send Message</button>
          </form>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href={`mailto:${contactEmail}`} className="px-6 py-4 bg-indigo-600 text-white rounded-lg text-center">Email: {contactEmail}</a>
            <a href={instagram} target="_blank" className="px-6 py-4 border rounded-lg text-center hover:bg-gray-100">Instagram</a>
            <a href={bookingLink} target="_blank" className="px-6 py-4 bg-pink-600 text-white rounded-lg text-center hover:opacity-95">Book a Free Consultation</a>
          </div>
        </section>

        <footer className="mt-20 border-t pt-8 pb-16 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} {name}. All rights reserved. Built with ❤️ and hosted on <a href="https://vercel.com/" target="_blank" className="text-indigo-600">Vercel</a>.
        </footer>
      </main>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="p-4 bg-white rounded-2xl border hover:shadow-lg transition">
      <div className="font-semibold">{project.title}</div>
      <p className="mt-2 text-sm text-gray-600">{project.desc}</p>
      <div className="mt-4">
        <a href={project.link} className="text-sm px-3 py-2 border rounded-md">Learn More</a>
      </div>
    </div>
  );
}
