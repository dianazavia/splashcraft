interface FooterProps {
  transparent?: boolean;
}

export default function Footer({ transparent }: FooterProps) {
  return (
    <footer className={`${transparent ? "bg-transparent border-white/20" : "bg-gray-900 border-gray-800"} text-gray-300 py-16 border-t`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white tracking-tight">SplashCraft</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            The future of freshness. Premium cold-pressed juices crafted with cutting-edge preservation technology to deliver unparalleled nutrition and flavor.
          </p>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Cream Mango</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Dutch Chocolate</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Ruby Pomegranate</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Mixed Packs</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Stay Fresh</h4>
          <p className="text-sm text-gray-400 mb-4">Subscribe to our newsletter for exclusive drops and fresh news.</p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-gray-800 text-white px-4 py-2 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm"
            />
            <button className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-r-md font-medium text-sm hover:opacity-90 transition-opacity">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} SplashCraft. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
