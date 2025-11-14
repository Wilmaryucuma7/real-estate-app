/**
 * Footer Component
 */

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 glass backdrop-blur-xl py-8 md:py-10">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center gap-6">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3">
            <div className="bg-linear-to-br from-blue-600 to-purple-600 p-3 rounded-2xl">
              <svg 
                className="h-6 w-6 text-white" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" 
                />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-lg text-foreground">Real Estate</h3>
              <p className="text-xs text-slate-500">Find your dream property</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 md:gap-8">
            <a
              href="#"
              className="text-sm text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors font-medium"
            >
              Privacy Policy
            </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <a
              href="#"
              className="text-sm text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors font-medium"
            >
              Terms of Service
            </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <a
              href="#"
              className="text-sm text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors font-medium"
            >
              Contact
            </a>
          </div>

          {/* Copyright */}
          <div className="pt-6 mt-2 border-t border-white/5 w-full max-w-2xl">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              © {currentYear} Real Estate App. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
