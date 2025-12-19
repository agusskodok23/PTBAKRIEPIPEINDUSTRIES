'use client'

import { useState } from 'react'
import { Menu, X, Phone, Mail, MapPin, Shield, Eye, Database, UserCheck, Lock } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Privacy() {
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
              <Shield className="text-blue-600" size={40} />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Kebijakan <span className="text-blue-600">Privasi</span>
            </h1>
            <p className="text-lg text-slate-600">
              PT Bakrie Pipe Industries berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <p className="text-sm text-slate-600 mb-4">
              <strong>Tanggal Efektif:</strong> 1 Januari 2024<br />
              <strong>Terakhir Diperbarui:</strong> 1 Januari 2024
            </p>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Pendahuluan</h2>
                <p className="text-slate-600 leading-relaxed">
                  PT Bakrie Pipe Industries ("kami," "perusahaan") menghormati privasi Anda dan berkomitmen untuk melindungi data pribadi yang Anda berikan kepada kami. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, mengungkapkan, dan melindungi informasi pribadi Anda ketika Anda menggunakan website kami.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Informasi yang Kami Kumpulkan</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <UserCheck className="text-blue-600 mr-3 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Informasi Identifikasi Pribadi</h3>
                      <p className="text-slate-600">Nama, alamat email, nomor telepon, alamat perusahaan, jabatan, dan informasi kontak lainnya yang Anda berikan secara sukarela.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Database className="text-blue-600 mr-3 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Informasi Penggunaan</h3>
                      <p className="text-slate-600">Data tentang bagaimana Anda mengakses dan menggunakan website kami, termasuk alamat IP, browser, perangkat, dan waktu akses.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Eye className="text-blue-600 mr-3 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Informasi Cookies</h3>
                      <p className="text-slate-600">Kami menggunakan cookies untuk meningkatkan pengalaman pengguna dan menganalisis traffic website.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Penggunaan Informasi</h2>
                <p className="text-slate-600 mb-4">Kami menggunakan informasi pribadi Anda untuk:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  <li>Merespons pertanyaan dan permintaan informasi Anda</li>
                  <li>Menyediakan produk dan layanan yang Anda minta</li>
                  <li>Mengirimkan informasi tentang produk dan layanan kami</li>
                  <li>Meningkatkan kualitas website dan layanan kami</li>
                  <li>Memproses transaksi bisnis dan komunikasi terkait</li>
                  <li>Memenuhi kewajiban hukum dan peraturan yang berlaku</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Berbagi Informasi</h2>
                <p className="text-slate-600 mb-4">Kami tidak menjual, memperdagangkan, atau menyewakan informasi pribadi Anda kepada pihak ketiga. Kami hanya akan berbagi informasi Anda dalam kondisi berikut:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  <li>Dengan persetujuan Anda yang eksplisit</li>
                  <li>Kepada afiliasi perusahaan untuk tujuan bisnis internal</li>
                  <li>Kepada penyedia layanan yang membantu operasional kami</li>
                  <li>Untuk memenuhi persyaratan hukum atau peraturan</li>
                  <li>Untuk melindungi hak, properti, atau keselamatan kami atau pihak lain</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Keamanan Data</h2>
                <div className="flex items-start">
                  <Lock className="text-blue-600 mr-3 mt-1" size={20} />
                  <div>
                    <p className="text-slate-600">
                      Kami menerapkan langkah-langkah keamanan teknis dan organisasi yang wajar untuk melindungi informasi pribadi Anda dari akses yang tidak sah, perubahan, pengungkapan, atau penghancuran. Namun, tidak ada metode transmisi internet atau penyimpanan elektronik yang 100% aman.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Hak Anda</h2>
                <p className="text-slate-600 mb-4">Anda memiliki hak untuk:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  <li>Mengakses informasi pribadi yang kami simpan tentang Anda</li>
                  <li>Memperbarui atau mengoreksi informasi yang tidak akurat</li>
                  <li>Meminta penghapusan informasi pribadi Anda</li>
                  <li>Menolak pemasaran langsung dari kami</li>
                  <li>Meminta salinan informasi pribadi Anda</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Cookies</h2>
                <p className="text-slate-600">
                  Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna. Cookies adalah file teks kecil yang disimpan di browser Anda. Anda dapat mengatur browser untuk menolak cookies, namun ini dapat mempengaruhi fungsionalitas website.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Link ke Website Pihak Ketiga</h2>
                <p className="text-slate-600">
                  Website kami mungkin berisi link ke website pihak ketiga. Kami tidak bertanggung jawab atas praktik privasi website tersebut. Kami menyarankan Anda untuk membaca kebijakan privasi setiap website yang Anda kunjungi.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Perubahan Kebijakan Privasi</h2>
                <p className="text-slate-600">
                  Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan diposting di halaman ini dengan tanggal "Terakhir Diperbarui" yang direvisi. Kami mendorong Anda untuk secara berkala meninjau kebijakan ini.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Hubungi Kami</h2>
                <p className="text-slate-600 mb-4">
                  Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau praktik privasi kami, silakan hubungi kami:
                </p>
                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-slate-700">
                    <strong>PT Bakrie Pipe Industries</strong><br />
                    Gedung Bakrie Tower Lt. 7<br />
                    Jl. HR. Rasuna Said, Karet Kuningan<br />
                    Setiabudi, Jakarta Selatan 12940<br />
                    <br />
                    Email: privacy@bakriepipe.com<br />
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