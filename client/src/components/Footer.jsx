const Footer = () => {
  return (
    <footer className="mt-14 border-t border-slate-100 bg-white">
      <div className="container-max py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-semibold text-deepPlum">Giftoria</p>
            <p className="text-sm text-slate-600">
              Curated Gifts for Every Special Moment
            </p>
          </div>

          <div className="flex gap-6 text-sm text-slate-600">
            <a className="hover:text-deepPlum" href="#">
              Privacy
            </a>
            <a className="hover:text-deepPlum" href="#">
              Terms
            </a>
            <a className="hover:text-deepPlum" href="#">
              Contact
            </a>
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-6">
          © {new Date().getFullYear()} Giftoria. Demo ecommerce project (no real
          payments).
        </p>
      </div>
    </footer>
  );
};

export default Footer;

