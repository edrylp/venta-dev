const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-300 text-sm text-gray-800">
      <div className="mx-auto flex min-h-12 max-w-7xl items-center justify-between px-4">
        <p>&copy; {currentYear} venta</p>

        <p>
          Built by{" "}
          <a
            href="https://edrylp.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold"
          >
            edrylp
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
