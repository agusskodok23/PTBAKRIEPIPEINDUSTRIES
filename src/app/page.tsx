'use client'

import { useState } from 'react'
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Shield, Award, Users, Factory, Wrench, Globe } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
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
              <Link href="/" className="text-slate-900 hover:text-blue-600 font-medium transition-colors">Beranda</Link>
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
              <Link href="/" className="block py-2 text-slate-900 font-medium">Beranda</Link>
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
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Solusi Pipa <span className="text-blue-600">Industri</span> Terpercaya
              </h1>
              <p className="text-lg text-slate-600 mb-8">
                PT Bakrie Pipe Industries adalah produsen pipa terkemuka di Indonesia dengan standar kualitas internasional dan pengalaman puluhan tahun.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                  Lihat Produk
                  <ChevronRight className="ml-2" size={20} />
                </button>
                <button className="border-2 border-slate-300 text-slate-700 px-8 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
                  Download Katalog
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-600 to-slate-800 rounded-2xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">50+</h3>
                    <p className="text-blue-100">Tahun Pengalaman</p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">1000+</h3>
                    <p className="text-blue-100">Proyek Selesai</p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">ISO</h3>
                    <p className="text-blue-100">Sertifikasi</p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">24/7</h3>
                    <p className="text-blue-100">Dukungan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Mengapa Memilih <span className="text-blue-600">PT Bakrie Pipe Industries</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Kami berkomitmen untuk memberikan produk pipa berkualitas tinggi dengan layanan terbaik untuk kebutuhan industri Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                <Factory className="text-blue-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Produk Berkualitas</h3>
              <p className="text-slate-600">Material terbaik dengan standar internasional</p>
            </div>

            <div className="text-center group">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                <Shield className="text-blue-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Bergaransi</h3>
              <p className="text-slate-600">Jaminan kualitas dan keamanan produk</p>
            </div>

            <div className="text-center group">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                <Users className="text-blue-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Tim Profesional</h3>
              <p className="text-slate-600">Ahli berpengalaman di bidang pipa industri</p>
            </div>

            <div className="text-center group">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                <Globe className="text-blue-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Jangkauan Luas</h3>
              <p className="text-slate-600">Pengiriman ke seluruh Indonesia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Produk <span className="text-blue-600">Unggulan</span> Kami
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Berbagai jenis pipa industri untuk memenuhi kebutuhan proyek Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-r from-blue-600 to-blue-800"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Pipa Baja Karbon</h3>
                <p className="text-slate-600 mb-4">Pipa baja karbon berkualitas tinggi untuk berbagai aplikasi industri</p>
                <button className="text-blue-600 font-medium hover:text-blue-700 flex items-center">
                  Pelajari lebih lanjut
                  <ChevronRight size={16} className="ml-1" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-r from-slate-600 to-slate-800"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Pipa Stainless Steel</h3>
                <p className="text-slate-600 mb-4">Pipa stainless steel tahan karat untuk aplikasi khusus</p>
                <button className="text-blue-600 font-medium hover:text-blue-700 flex items-center">
                  Pelajari lebih lanjut
                  <ChevronRight size={16} className="ml-1" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-r from-gray-600 to-gray-800"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Pipa Seamless</h3>
                <p className="text-slate-600 mb-4">Pipa seamless tanpa sambungan untuk kekuatan maksimal</p>
                <button className="text-blue-600 font-medium hover:text-blue-700 flex items-center">
                  Pelajari lebih lanjut
                  <ChevronRight size={16} className="ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Siap Memulai Proyek Anda?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Hubungi tim kami hari ini untuk konsultasi dan penawaran terbaik
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-slate-50 transition-colors font-semibold">
              <Phone size={20} className="inline mr-2" />
              0853-5387-6139
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold">
              <Mail size={20} className="inline mr-2" />
              Kirim Email
            </button>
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