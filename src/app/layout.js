import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SocialProofPopup from '@/components/SocialProofPopup';
import './globals.css';
import { FaWhatsapp } from 'react-icons/fa';

export const metadata = {
  title: 'ToolsHub Pro - World-Class AI & Digital Tools Platform',
  description: 'Instant affordable subscriptions for ChatGPT Plus, Midjourney Pro, Claude 3.5 Sonnet, Canva Pro, Semrush Guru. Dual currency (BDT & USD), personal email upgrades, and 1-30 min delivery.',
  keywords: 'ai tools, chatgpt plus bangladesh, midjourney pro, claude 3.5 sonnet, canva pro subscription, semrush guru, toolshub pro',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-cyan-500 selection:text-white transition-colors">
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#ffffff',
                color: '#0f172a',
                border: '1px solid #e2e8f0',
                fontFamily: 'inherit',
                fontSize: '13px',
                borderRadius: '12px',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
              },
            }}
          />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />

          {/* Social Proof Live Sales Notifications */}
          <SocialProofPopup />

          {/* Floating WhatsApp Support Button */}
          <a
            href="https://wa.me/8801800000000?text=Hello%20ToolsHub%20Pro%2C%20I%20need%20assistance"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-xl shadow-emerald-600/30 transition-all hover:scale-110 group"
            title="Chat on WhatsApp"
          >
            <FaWhatsapp size={26} className="text-white" />
            <span className="absolute right-14 bg-slate-900 text-white text-xs px-2.5 py-1 rounded-lg border border-slate-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
              Chat on WhatsApp (24/7)
            </span>
          </a>
        </AuthProvider>
      </body>
    </html>
  );
}
