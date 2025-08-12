# 🎯 Multi-Modal AI: "Gambar & Tanya"

Aplikasi web Next.js yang memungkinkan pengguna untuk upload gambar dan mengajukan pertanyaan. AI akan menganalisis gambar dan memberikan jawaban berdasarkan isi gambar dan teks pertanyaan.

## ✨ Fitur

- 📤 **Upload Gambar**: Drag & drop atau klik untuk upload gambar
- 💬 **Pertanyaan Interaktif**: Ajukan pertanyaan tentang gambar yang diupload
- 🤖 **AI Multi-Modal**: Mendukung GPT-4 Vision, Gemini Pro Vision, dan model AI lainnya
- 🎨 **UI Modern**: Interface yang responsif dengan TailwindCSS
- 🌙 **Dark Mode**: Mendukung tema gelap dan terang
- ⚡ **Real-time**: Respon AI yang cepat dan akurat

## 🧰 Tech Stack

### 🧠 AI & LLM
- **OpenRouter** - Akses ke berbagai LLM multi-modal:
  - `openai/gpt-4o-mini` (teks + gambar)
  - `anthropic/claude-3-haiku:beta`
  - `anthropic/claude-3-sonnet:beta`
  - `anthropic/claude-3-opus:beta`
  - `meta-llama/llama-3.2-11b-vision-instruct:free`
  - `anthropic/claude-3-haiku:beta`
  - `anthropic/claude-3-sonnet:beta`
  - `anthropic/claude-3-opus:beta`

### 🖼️ Frontend
- **Next.js 15** (TypeScript)
- **TailwindCSS 4** (styling)
- **react-dropzone** (upload gambar)
- **React Hooks** (state management)

### 🧪 Backend/API
- **API Routes Next.js** (`/api/ask`)
- **Multipart form-data** handling
- **Base64 image** encoding

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone <repository-url>
cd multi-modal-ai-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local` dan tambahkan OpenRouter API key Anda:
```bash
OPENROUTER_API_KEY=your_actual_api_key_here
YOUR_SITE_URL=http://localhost:3000
```

### 4. Jalankan Development Server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 🎯 Meningkatkan Akurasi AI

### Parameter Utama yang Mempengaruhi Akurasi:

1. **Model Selection** 🤖
   - `openai/gpt-4o-mini` - Recommended untuk balanced performance
   - `anthropic/claude-3-haiku:beta` - Cepat dan efisien
   - `meta-llama/llama-3.2-11b-vision-instruct:free` - Gratis tapi kurang akurat

2. **Temperature Setting** 🌡️
   - 0.1-0.2: Jawaban konsisten dan faktual (Recommended)
   - 0.3-0.5: Seimbang
   - 0.6-1.0: Kreatif tapi bisa tidak akurat

3. **Detail Level** 🔍
   - High: Analisis mendalam (Recommended)
   - Low: Analisis cepat

4. **Kualitas Pertanyaan** 📝
   - Spesifik: "Berapa orang yang memakai topi?" vs "Apa yang ada di gambar?"
   - Kontekstual: Berikan informasi tambahan jika perlu
   - Satu fokus: Tanyakan satu aspek per pertanyaan

### Tips Gambar Berkualitas:
- ✅ Resolusi tinggi, pencahayaan baik
- ✅ Objek terlihat jelas, tidak blur
- ❌ Hindari gambar gelap atau resolusi rendah

📖 **Baca panduan lengkap**: [ACCURACY_GUIDE.md](ACCURACY_GUIDE.md)

## 🔑 Mendapatkan OpenRouter API Key

1. Kunjungi [OpenRouter.ai](https://openrouter.ai/)
2. Daftar atau login ke akun Anda
3. Buat API key baru di dashboard
4. Copy API key dan masukkan ke file `.env.local`

## 📖 Cara Penggunaan

1. **Upload Gambar**: 
   - Drag & drop gambar ke area upload
   - Atau klik area upload untuk memilih file
   - Format yang didukung: JPEG, PNG, GIF, WebP

2. **Ajukan Pertanyaan**:
   - Ketik pertanyaan tentang gambar di text area
   - Contoh pertanyaan:
     - "Apa yang ada di gambar ini?"
     - "Jelaskan detail yang terlihat"
     - "Apa warna dominan di gambar?"
     - "Berapa banyak orang di gambar?"

3. **Dapatkan Jawaban**:
   - Klik tombol "Kirim Pertanyaan"
   - AI akan menganalisis gambar dan memberikan jawaban
   - Jawaban akan muncul di bagian bawah

## 🎨 Kustomisasi

### Mengganti Model AI
Edit file `src/app/api/ask/route.ts` dan ubah model:
```typescript
model: 'google/gemini-pro-vision' // Ganti dengan model yang diinginkan
```

### Styling
Semua styling menggunakan TailwindCSS. Edit class di komponen untuk mengubah tampilan.

### Menambah Fitur
- Tambahkan riwayat percakapan
- Implementasi multiple file upload
- Tambahkan export jawaban
- Integrasi dengan database

## 📁 Struktur Project

```
src/
├── app/
│   ├── api/
│   │   └── ask/
│   │       └── route.ts          # API endpoint untuk AI
│   ├── globals.css               # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Homepage
├── components/
│   ├── ImageUpload.tsx          # Komponen upload gambar
│   └── AIResponse.tsx           # Komponen tampilan respons AI
```

## 🔧 Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## 🐛 Troubleshooting

### Error: API Key tidak valid
- Pastikan OPENROUTER_API_KEY sudah benar di `.env.local`
- Restart development server setelah menambah environment variables

### Error: File terlalu besar
- OpenRouter memiliki limit ukuran file
- Kompres gambar sebelum upload

### Error: Model tidak tersedia
- Cek availability model di OpenRouter dashboard
- Beberapa model memerlukan kredit/subscription

## 🤝 Contributing

1. Fork repository
2. Buat branch baru (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - lihat file [LICENSE](LICENSE) untuk detail.

## 🙏 Acknowledgments

- [OpenRouter](https://openrouter.ai/) untuk akses ke berbagai LLM
- [Next.js](https://nextjs.org/) untuk framework React
- [TailwindCSS](https://tailwindcss.com/) untuk styling
- [react-dropzone](https://react-dropzone.js.org/) untuk upload functionality

---

Made with ❤️ untuk eksplorasi AI Multi-Modal
