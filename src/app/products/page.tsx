'use client'

import { useState } from 'react'
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Wrench, Package, Shield, Gauge, CheckCircle, Download } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Products() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const products = [
    {
      category: "Pipa Baja Karbon",
      description: "Pipa baja karbon berkualitas tinggi untuk berbagai aplikasi industri",
      products: [
        {
          name: "Pipa API 5L",
          type: "Line Pipe",
          specs: "Grade B, X42, X52, X60, X65, X70",
          size: "1/2\" - 48\"",
          standard: "API 5L, ASTM A53",
          applications: "Minyak & Gas, Air, Chemical"
        },
        {
          name: "Pipa ASTM A53",
          type: "Standard Pipe",
          specs: "Grade A, Grade B",
          size: "1/2\" - 24\"",
          standard: "ASTM A53, ASME B36.10",
          applications: "Struktur, General Purpose"
        },
        {
          name: "Pipa ASTM A106",
          type: "Seamless Carbon Steel",
          specs: "Grade A, B, C",
          size: "1/2\" - 24\"",
          standard: "ASTM A106, ASME B36.10",
          applications: "High Temperature, Pressure"
        }
      ]
    },
    {
      category: "Pipa Stainless Steel",
      description: "Pipa stainless steel tahan karat untuk aplikasi khusus",
      products: [
        {
          name: "Pipa ASTM A312",
          type: "Seamless & Welded",
          specs: "TP304/304L, TP316/316L, TP321",
          size: "1/8\" - 24\"",
          standard: "ASTM A312, ASME B36.19",
          applications: "Food Processing, Pharmaceutical"
        },
        {
          name: "Pipa ASTM A358",
          type: "Welded Large Diameter",
          specs: "TP304/304L, TP316/316L",
          size: "8\" - 48\"",
          standard: "ASTM A358",
          applications: "Chemical Processing, Power Plant"
        }
      ]
    },
    {
      category: "Pipa Seamless",
      description: "Pipa seamless tanpa sambungan untuk kekuatan maksimal",
      products: [
        {
          name: "Pipa Seamless Carbon Steel",
          type: "Hot Finished",
          specs: "ASTM A53, ASTM A106",
          size: "1/2\" - 24\"",
          standard: "ASTM, API, EN",
          applications: "High Pressure, Critical Service"
        },
        {
          name: "Pipa Seamless Alloy Steel",
          type: "Chrome Moly",
          specs: "P11, P22, P91, P92",
          size: "1/2\" - 24\"",
          standard: "ASTM A335",
          applications: "Power Generation, Refinery"
        }
      ]
    }
  ]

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
              <Link href="/products" className="text-slate-900 hover:text-blue-600 font-medium transition-colors">Produk</Link>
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
              <Link href="/products" className="block py-2 text-slate-900 font-medium">Produk</Link>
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
              Produk <span className="text-blue-600">Unggulan</span> Kami
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Berbagai jenis pipa industri berkualitas tinggi dengan standar internasional untuk memenuhi kebutuhan proyek Anda
            </p>
          </div>
        </div>
      </section>

      {/* Quality Banner */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6 text-white">
            <div className="text-center">
              <Shield className="mx-auto mb-2" size={32} />
              <h3 className="font-semibold">ISO 9001:2015</h3>
              <p className="text-blue-100 text-sm">Sertifikasi Kualitas</p>
            </div>
            <div className="text-center">
              <Package className="mx-auto mb-2" size={32} />
              <h3 className="font-semibold">Material Premium</h3>
              <p className="text-blue-100 text-sm">Baku Terbaik</p>
            </div>
            <div className="text-center">
              <Gauge className="mx-auto mb-2" size={32} />
              <h3 className="font-semibold">Quality Control</h3>
              <p className="text-blue-100 text-sm">Pemeriksaan Ketat</p>
            </div>
            <div className="text-center">
              <Wrench className="mx-auto mb-2" size={32} />
              <h3 className="font-semibold">Custom Solution</h3>
              <p className="text-blue-100 text-sm">Solusi Khusus</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {products.map((category, index) => (
            <div key={index} className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                  {category.category}
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  {category.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.products.map((product, productIndex) => (
                  <div key={productIndex} className="bg-white border border-slate-200 rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6">
                    <div className="bg-gradient-to-r from-blue-600 to-slate-800 h-2 rounded-t-xl -m-6 mb-6"></div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
                    <p className="text-blue-600 font-medium mb-4">{product.type}</p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Spesifikasi:</span>
                        <span className="text-slate-900 font-medium">{product.specs}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Ukuran:</span>
                        <span className="text-slate-900 font-medium">{product.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Standar:</span>
                        <span className="text-slate-900 font-medium">{product.standard}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Aplikasi:</span>
                        <span className="text-slate-900 font-medium text-right">{product.applications}</span>
                      </div>
                    </div>

                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                      <Download className="inline mr-2" size={16} />
                      Download Spec Sheet
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Layanan <span className="text-blue-600">Kami</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Selain produk berkualitas, kami juga menyediakan layanan pendukung untuk memenuhi kebutuhan proyek Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Custom Fabrication</h3>
              <p className="text-slate-600">Fabrikasi khusus sesuai kebutuhan proyek</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Logistics & Delivery</h3>
              <p className="text-slate-600">Pengiriman tepat waktu ke seluruh Indonesia</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Technical Support</h3>
              <p className="text-slate-600">Dukungan teknis dari ahli kami</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gauge className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Quality Inspection</h3>
              <p className="text-slate-600">Inspeksi kualitas yang ketat</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Butuh Solusi Pipa Khusus?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Tim kami siap membantu menemukan produk yang tepat untuk kebutuhan proyek Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-slate-50 transition-colors font-semibold">
              Konsultasi Gratis
            </Link>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold">
              <Download className="inline mr-2" size={20} />
              Download Katalog Lengkap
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