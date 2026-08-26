
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const logoUrl =
    "https://media.istockphoto.com/id/2161295230/vector/education-logo-template-education-university-logo-with-graduation-hat-and-book.jpg?s=612x612&w=0&k=20&c=Xz38cwbG5VTeMGGs5MYJh2UkLBC5Ug9iECT8N9GqQyw=";

  const quickLinks = [
    { label: "Home", url: "/" },
    { label: "All Scholarships", url: "/scholarships" },
    { label: "About Us", url: "/about" },
    { label: "Contact", url: "/contact" },
    { label: "Privacy Policy", url: "/privacy" },
    { label: "Terms of Service", url: "/terms" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      url: "https://facebook.com",
      icon: "https://img.icons8.com/ios-filled/50/ffffff/facebook-new.png",
    },
    {
      name: "Twitter/X",
      url: "https://x.com",
      icon: "https://img.icons8.com/?size=50&id=phOKFKYpe00C&format=png&color=ffffff",
    },
    {
      name: "Instagram",
      url: "https://instagram.com",
      icon: "https://img.icons8.com/ios-filled/50/ffffff/instagram-new.png",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: "https://img.icons8.com/ios-filled/50/ffffff/linkedin.png",
    },
    {
      name: "YouTube",
      url: "https://youtube.com",
      icon: "https://img.icons8.com/ios-filled/50/ffffff/youtube-play.png",
    },
  ];

  return (
    <footer
      className="
        mt-20
        border-t
        border-gray-200
        dark:border-gray-800
        bg-white
        dark:bg-gray-950
        text-gray-800
        dark:text-white
        transition-colors
        duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">

        {/* ================= MAIN FOOTER ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ================= LOGO & DESCRIPTION ================= */}
          <div>
            <div className="flex items-center gap-4 mb-5">

              <div
                className="
                  w-16 h-16
                  rounded-2xl
                  overflow-hidden
                  border
                  border-gray-200
                  dark:border-gray-700
                  shadow-sm
                  bg-gray-100
                  dark:bg-gray-900
                "
              >
                <img
                  src={logoUrl}
                  alt="ScholarHub Logo"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3
                  className="
                    text-2xl
                    font-extrabold
                    tracking-tight
                    text-gray-900
                    dark:text-white
                  "
                >
                  ScholarHub
                </h3>

                <p
                  className="
                    text-sm
                    font-medium
                    text-lime-600
                    dark:text-lime-400
                  "
                >
                  Empowering Futures
                </p>
              </div>

            </div>

            <p
              className="
                text-sm
                leading-7
                text-gray-500
                dark:text-gray-400
                max-w-sm
              "
            >
              Your trusted platform for discovering and applying to
              scholarships worldwide. Education without limits.
            </p>
          </div>

          {/* ================= QUICK LINKS ================= */}
          <div>
            <h4
              className="
                text-lg
                font-bold
                mb-5
                text-gray-900
                dark:text-white
              "
            >
              Quick Links
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    className="
                      text-sm
                      text-gray-500
                      dark:text-gray-400
                      hover:text-lime-600
                      dark:hover:text-lime-400
                      transition-colors
                      duration-200
                    "
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= NEWSLETTER ================= */}
          <div>
            <h4
              className="
                text-lg
                font-bold
                mb-5
                text-gray-900
                dark:text-white
              "
            >
              Stay Updated
            </h4>

            <p
              className="
                text-sm
                leading-6
                mb-4
                text-gray-500
                dark:text-gray-400
              "
            >
              Subscribe to get the latest scholarship alerts and useful tips.
            </p>

            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="
                  w-full
                  px-4
                  py-3
                  rounded-xl
                  border
                  border-gray-200
                  dark:border-gray-700
                  bg-gray-50
                  dark:bg-gray-900
                  text-gray-900
                  dark:text-white
                  placeholder-gray-400
                  dark:placeholder-gray-500
                  outline-none
                  focus:border-lime-500
                  dark:focus:border-lime-400
                  transition
                "
              />

              <button
                type="submit"
                className="
                  w-full
                  px-5
                  py-3
                  rounded-xl
                  bg-lime-500
                  hover:bg-lime-600
                  dark:bg-lime-500
                  dark:hover:bg-lime-400
                  text-gray-950
                  font-semibold
                  transition-all
                  duration-200
                  hover:shadow-lg
                  hover:shadow-lime-500/20
                "
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* ================= SOCIAL MEDIA ================= */}
          <div>
            <h4
              className="
                text-lg
                font-bold
                mb-5
                text-gray-900
                dark:text-white
              "
            >
              Follow Us
            </h4>

            <p
              className="
                text-sm
                leading-6
                mb-5
                text-gray-500
                dark:text-gray-400
              "
            >
              Stay connected with ScholarHub.
            </p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="
                    group
                    w-11
                    h-11
                    rounded-xl
                    flex
                    items-center
                    justify-center

                    bg-gray-100
                    dark:bg-gray-900

                    border
                    border-gray-200
                    dark:border-gray-800

                    hover:bg-lime-500
                    dark:hover:bg-lime-500

                    hover:border-lime-500
                    dark:hover:border-lime-500

                    hover:scale-110

                    transition-all
                    duration-200
                  "
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="
                      w-5
                      h-5

                      opacity-80
                      dark:opacity-100

                      invert
                      dark:invert-0

                      group-hover:invert-0
                      dark:group-hover:invert-0

                      transition-all
                      duration-200
                    "
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div
          className="
            mt-12
            pt-7
            border-t
            border-gray-200
            dark:border-gray-800

            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-4
          "
        >
          <p
            className="
              text-xs
              text-gray-400
              dark:text-gray-500
              text-center
              md:text-left
            "
          >
            © {currentYear} ScholarHub. All rights reserved.
          </p>

          <p
            className="
              text-xs
              text-gray-400
              dark:text-gray-500
            "
          >
            Made with ❤️ for students worldwide.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
