'use client'

import { useState } from 'react'
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Award, Users, Target, History, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function About() {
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
              <Link href="/about" className="text-slate-900 hover:text-blue-600 font-medium transition-colors">Tentang</Link>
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
              <Link href="/about" className="block py-2 text-slate-900 font-medium">Tentang</Link>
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
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Tentang <span className="text-blue-600">PT Bakrie Pipe Industries</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Pionir industri pipa di Indonesia dengan dedikasi terhadap kualitas dan inovasi
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Sejarah <span className="text-blue-600">Perusahaan</span>
              </h2>
              <div className="space-y-4 text-slate-600">
                <p>
                  PT Bakrie Pipe Industries didirikan sebagai bagian dari Bakrie Group, salah satu konglomerat terbesar di Indonesia. Sejak awal berdirinya, kami telah berkomitmen untuk menjadi produsen pipa terkemuka di Indonesia dengan standar kualitas internasional.
                </p>
                <p>
                  Dengan pengalaman lebih dari 50 tahun, kami telah melayani berbagai proyek infrastruktur besar di Indonesia, mulai dari sektor migas, pertambangan, hingga konstruksi. Produk pipa kami telah menjadi pilihan utama bagi banyak perusahaan nasional dan multinasional.
                </p>
                <p>
                  Kami terus berinovasi dan mengembangkan teknologi produksi untuk memastikan setiap pipa yang kami hasilkan memenuhi standar kualitas tertinggi dan kebutuhan spesifik pelanggan.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-slate-800 rounded-2xl p-8 text-white">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <History size={48} className="text-blue-200" />
                  <div>
                    <h3 className="text-2xl font-bold">50+ Tahun</h3>
                    <p className="text-blue-100">Pengalaman Industri</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Users size={48} className="text-blue-200" />
                  <div>
                    <h3 className="text-2xl font-bold">1000+</h3>
                    <p className="text-blue-100">Klien Puas</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Award size={48} className="text-blue-200" />
                  <div>
                    <h3 className="text-2xl font-bold">ISO 9001</h3>
                    <p className="text-blue-100">Sertifikasi Internasional</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Visi & <span className="text-blue-600">Misi</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Target className="text-blue-600 mr-3" size={32} />
                <h3 className="text-2xl font-bold text-slate-900">Visi</h3>
              </div>
              <p className="text-slate-600 text-lg leading-relaxed">
                Menjadi produsen pipa terkemuka di Asia Tenggara yang diakui secara global untuk kualitas produk, inovasi teknologi, dan keunggulan layanan pelanggan.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <CheckCircle className="text-blue-600 mr-3" size={32} />
                <h3 className="text-2xl font-bold text-slate-900">Misi</h3>
              </div>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start">
                  <CheckCircle className="text-green-500 mr-2 mt-1" size={20} />
                  <span>Menghasilkan produk pipa berkualitas tinggi dengan standar internasional</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-green-500 mr-2 mt-1" size={20} />
                  <span>Menyediakan solusi komprehensif untuk kebutuhan industri pipa</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-green-500 mr-2 mt-1" size={20} />
                  <span>Berkontribusi pada pembangunan infrastruktur nasional</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-green-500 mr-2 mt-1" size={20} />
                  <span>Mempertahankan kepuasan pelanggan melalui layanan prima</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Nilai-Nilai <span className="text-blue-600">Inti</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Prinsip yang memandu setiap aspek operasional kami
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-blue-600" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Kualitas</h3>
              <p className="text-slate-600">Komitmen terhadap kualitas tertinggi dalam setiap produk</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-blue-600" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Integritas</h3>
              <p className="text-slate-600">Melakukan bisnis dengan etika dan transparansi</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-blue-600" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Inovasi</h3>
              <p className="text-slate-600">Terus mengembangkan teknologi dan solusi baru</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-blue-600" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Keunggulan</h3>
              <p className="text-slate-600">Berusaha untuk menjadi yang terbaik di setiap hal</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Bergabunglah dengan Ratusan Klien Puas Kami
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Temukan mengapa PT Bakrie Pipe Industries menjadi pilihan utama untuk kebutuhan pipa industri
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-slate-50 transition-colors font-semibold">
              Hubungi Kami
            </Link>
            <Link href="/products" className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold">
              Lihat Produk
            </Link>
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