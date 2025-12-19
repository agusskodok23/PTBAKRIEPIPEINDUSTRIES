'use client'

import { useState } from 'react'
import { Menu, X, Phone, Mail, MapPin, FileText, AlertCircle, CheckCircle, Gavel } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Terms() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Image src="/logo.png" alt="PT Bakrie Pipe Industries" width={40} height={40} className="rounded-lg" />
              <div>
                <h1 className="text-xl font-bold text-slate-900">PT BAKRIE PIPE</h1>
                <p className="text-xs text-slate-600">INDUSTRIES</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Beranda</Link>
              <Link href="/about" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Tentang</Link>
              <Link href="/products" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Produk</Link>
              <Link href="/contact" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Kontak</Link>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Hubungi Kami
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-1">
              <Link href="/" className="block py-2 text-slate-600">Beranda</Link>
              <Link href="/about" className="block py-2 text-slate-600">Tentang</Link>
              <Link href="/products" className="block py-2 text-slate-600">Produk</Link>
              <Link href="/contact" className="block py-2 text-slate-600">Kontak</Link>
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg mt-2">
                Hubungi Kami
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="text-blue-600" size={40} />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Syarat & <span className="text-blue-600">Ketentuan</span>
            </h1>
            <p className="text-lg text-slate-600">
              Syarat dan ketentuan penggunaan website PT Bakrie Pipe Industries
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <p className="text-sm text-slate-600 mb-4">
              <strong>Tanggal Efektif:</strong> 1 Januari 2024<br />
              <strong>Terakhir Diperbarui:</strong> 1 Januari 2024
            </p>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Penerimaan Syarat dan Ketentuan</h2>
                <p className="text-slate-600 leading-relaxed">
                  Dengan mengakses dan menggunakan website PT Bakrie Pipe Industries ("website"), Anda menerima dan setuju untuk terikat oleh Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari syarat ini, Anda tidak boleh menggunakan website kami.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Informasi Perusahaan</h2>
                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <p className="text-slate-700">
                    <strong>PT Bakrie Pipe Industries</strong><br />
                    Gedung Bakrie Tower Lt. 7<br />
                    Jl. HR. Rasuna Said, Karet Kuningan<br />
                    Setiabudi, Jakarta Selatan 12940<br />
                    DKI Jakarta, Indonesia<br />
                    <br />
                    Email: info@bakriepipe.com<br />
                    Telepon: 0853-5387-6139
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Penggunaan Website</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="text-green-500 mr-3 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Diizinkan:</h3>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li>Menjelajahi website untuk tujuan informasi</li>
                        <li>Mengunduh materi untuk penggunaan pribadi non-komersial</li>
                        <li>Menghubungi kami untuk pertanyaan bisnis</li>
                        <li>Berbagi informasi dengan kredit yang sesuai</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <AlertCircle className="text-red-500 mr-3 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Dilarang:</h3>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li>Menyalin atau mendistribusikan konten secara komersial</li>
                        <li>Modifikasi atau adaptasi materi tanpa izin</li>
                        <li>Penggunaan yang melanggar hukum atau peraturan</li>
                        <li>Mengganggu atau merusak fungsionalitas website</li>
                        <li>Mencoba mendapatkan akses tidak sah ke sistem kami</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Informasi Produk dan Layanan</h2>
                <p className="text-slate-600 mb-4">
                  Kami berusaha untuk menyajikan informasi produk dan layanan yang akurat di website kami. Namun:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  <li>Spesifikasi produk dapat berubah tanpa pemberitahuan sebelumnya</li>
                  <li>Harga dan ketersediaan produk dapat berubah sewaktu-waktu</li>
                  <li>Gambar produk hanya untuk ilustrasi dan mungkin berbeda dari produk asli</li>
                  <li>Informasi teknis harus dikonfirmasi dengan tim sales kami</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Hak Kekayaan Intelektual</h2>
                <p className="text-slate-600 mb-4">
                  Semua konten di website ini, termasuk namun tidak terbatas pada teks, grafik, logo, gambar, dan software, adalah milik PT Bakrie Pipe Industries atau pihak ketiga yang berwenang dan dilindungi oleh hukum hak kekayaan intelektual.
                </p>
                <p className="text-slate-600">
                  Nama "PT Bakrie Pipe Industries" dan logo terkait adalah merek dagang terdaftar. Penggunaan tanpa izin tertulis secara tegas dilarang.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Penafian Jaminan</h2>
                <p className="text-slate-600 mb-4">
                  Website ini disediakan "sebagaimana adanya" tanpa jaminan dalam bentuk apa pun, baik tersurat maupun tersirat. Kami tidak menjamin:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  <li>Ketersediaan kontinjut website tanpa gangguan</li>
                  <li>Akurasi informasi yang disajikan</li>
                  <li>Kesesuaian untuk tujuan tertentu</li>
                  <li>Keamanan transmisi data</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Batasan Tanggung Jawab</h2>
                <p className="text-slate-600">
                  PT Bakrie Pipe Industries tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, konsekuensial, atau hukuman yang timbul dari penggunaan atau ketidakmampuan penggunaan website kami, bahkan jika kami telah diberitahu tentang kemungkinan kerugian tersebut.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Privasi dan Data Pribadi</h2>
                <p className="text-slate-600">
                  Penggunaan data pribadi Anda diatur oleh Kebijakan Privasi kami. Dengan menggunakan website ini, Anda menyetujui pengumpulan dan penggunaan data sesuai dengan kebijakan tersebut.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Link ke Website Pihak Ketiga</h2>
                <p className="text-slate-600">
                  Website kami mungkin berisi link ke website pihak ketiga. Kami tidak bertanggung jawab atas konten, praktik privasi, atau kebijakan website tersebut. Link tersebut tidak merupakan dukungan atau rekomendasi dari kami.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Perubahan Syarat dan Ketentuan</h2>
                <p className="text-slate-600">
                  Kami berhak untuk mengubah Syarat dan Ketentuan ini kapan saja. Perubahan akan efektif segera setelah diposting di website. Penggunaan berkelanjutan Anda setelah perubahan merupakan penerimaan terhadap syarat yang telah direvisi.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Hukum yang Berlaku</h2>
                <p className="text-slate-600">
                  Syarat dan Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. Setiap sengketa yang timbul dari atau terkait dengan syarat ini akan diselesaikan melalui perundingan baik hati, dan jika tidak dapat diselesaikan, akan diajukan ke pengadilan yang berwenang di Jakarta, Indonesia.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Hubungi Kami</h2>
                <p className="text-slate-600 mb-4">
                  Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
                </p>
                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-slate-700">
                    <strong>Legal Department</strong><br />
                    PT Bakrie Pipe Industries<br />
                    Gedung Bakrie Tower Lt. 7<br />
                    Jl. HR. Rasuna Said, Karet Kuningan<br />
                    Setiabudi, Jakarta Selatan 12940<br />
                    <br />
                    Email: legal@bakriepipe.com<br />
                    Telepon: 0853-5387-6139
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image src="/logo.png" alt="PT Bakrie Pipe Industries" width={32} height={32} className="rounded-lg" />
                <div>
                  <h3 className="text-lg font-bold">PT BAKRIE PIPE</h3>
                  <p className="text-xs text-slate-400">INDUSTRIES</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm">
                Produsen pipa industri terpercaya di Indonesia dengan kualitas internasional.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/" className="hover:text-white transition-colors">Beranda</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link href="/products" className="hover:text-white transition-colors">Produk</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Kontak</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <div className="space-y-2 text-slate-400 text-sm">
                <div className="flex items-center">
                  <MapPin size={16} className="mr-2" />
                  <span>Gedung Bakrie Tower Lt. 7<br />Jakarta Selatan 12940</span>
                </div>
                <div className="flex items-center">
                  <Phone size={16} className="mr-2" />
                  <span>0853-5387-6139</span>
                </div>
                <div className="flex items-center">
                  <Mail size={16} className="mr-2" />
                  <span>info@bakriepipe.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2024 PT Bakrie Pipe Industries. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}