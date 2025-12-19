'use client'

import { useState } from 'react'
import { Menu, X, Phone, Mail, MapPin, Send, Clock, Users, Building } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Contact() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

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
              <Link href="/contact" className="text-slate-900 hover:text-blue-600 font-medium transition-colors">Kontak</Link>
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
              <Link href="/contact" className="block py-2 text-slate-900 font-medium">Kontak</Link>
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
              Hubungi <span className="text-blue-600">Kami</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Tim profesional kami siap membantu kebutuhan pipa industri Anda dengan solusi terbaik
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Kantor Pusat</h3>
              <p className="text-slate-600">
                Gedung Bakrie Tower Lt. 7<br />
                Jl. HR. Rasuna Said, Karet Kuningan<br />
                Setiabudi, Jakarta Selatan 12940
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Telepon</h3>
              <p className="text-slate-600">
                <strong>Umum:</strong> 0853-5387-6139<br />
                <strong>Marketing:</strong> 0853-5387-6139<br />
                <strong>Support:</strong> 0853-5387-6139
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Email</h3>
              <p className="text-slate-600">
                <strong>Umum:</strong> info@bakriepipe.com<br />
                <strong>Marketing:</strong> sales@bakriepipe.com<br />
                <strong>Support:</strong> support@bakriepipe.com
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Kirim Pesan</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Telepon *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0812-3456-7890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Perusahaan
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="PT Example"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Subjek *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Pilih Subjek</option>
                    <option value="penawaran">Penawaran Produk</option>
                    <option value="konsultasi">Konsultasi Teknis</option>
                    <option value="pemesanan">Pemesanan</option>
                    <option value="keluhan">Keluhan & Masukan</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Pesan *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tuliskan pesan Anda di sini..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center"
                >
                  <Send className="mr-2" size={20} />
                  Kirim Pesan
                </button>
              </form>
            </div>

            {/* Office Hours & Map */}
            <div className="space-y-8">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Jam Operasional</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Clock className="text-blue-600 mr-3" size={20} />
                      <span className="font-medium">Senin - Jumat</span>
                    </div>
                    <span className="text-slate-600">08:00 - 17:00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Clock className="text-blue-600 mr-3" size={20} />
                      <span className="font-medium">Sabtu</span>
                    </div>
                    <span className="text-slate-600">08:00 - 12:00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Clock className="text-blue-600 mr-3" size={20} />
                      <span className="font-medium">Minggu & Hari Libur</span>
                    </div>
                    <span className="text-slate-600">Tutup</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Tim Sales</h2>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Users className="text-blue-600 mr-3" size={20} />
                    <div>
                      <p className="font-medium">Marketing Department</p>
                      <p className="text-slate-600">sales@bakriepipe.com</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Users className="text-blue-600 mr-3" size={20} />
                    <div>
                      <p className="font-medium">Technical Support</p>
                      <p className="text-slate-600">support@bakriepipe.com</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Users className="text-blue-600 mr-3" size={20} />
                    <div>
                      <p className="font-medium">Customer Service</p>
                      <p className="text-slate-600">cs@bakriepipe.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-slate-800 rounded-xl p-8 text-white">
                <h3 className="text-xl font-bold mb-4">Butuh Bantuan Segera?</h3>
                <p className="text-blue-100 mb-6">
                  Tim respons kami siap membantu Anda 24/7 untuk keadaan darurat
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="tel:085353876139" className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-slate-50 transition-colors font-semibold text-center">
                    <Phone className="inline mr-2" size={20} />
                    0853-5387-6139
                  </a>
                  <a href="mailto:emergency@bakriepipe.com" className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold text-center">
                    <Mail className="inline mr-2" size={20} />
                    Email Darurat
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-16">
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