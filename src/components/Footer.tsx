export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-800 to-green-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-3">
            Verma Tax Consultants
          </h3>
          <p className="text-green-100 mb-8 text-lg">Chartered Accountants & Tax Consultants</p>

          <div className="border-t border-green-600/50 pt-8 mt-8">
            <p className="text-green-200 text-sm">
              &copy; {new Date().getFullYear()} Verma Tax Consultants. All rights reserved.
            </p>
            <p className="text-green-300 text-xs mt-2">
              Trusted financial services since 2008
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
