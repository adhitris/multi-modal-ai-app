# 🎯 Panduan Meningkatkan Akurasi AI

## 🔧 Parameter yang Bisa Disesuaikan

### 1. **Model Selection**
Pilih model yang tepat berdasarkan kebutuhan:

- **`openai/gpt-4o-mini`** ⭐ **Recommended**
  - ✅ Cepat dan akurat
  - ✅ Cost-effective
  - ✅ Bagus untuk penggunaan umum

- **`anthropic/claude-3-haiku:beta`** ⚡ **Anthropic**
  - ✅ Cepat dan efisien
  - ✅ Bagus untuk analisis cepat
  - ⚡ Response time bagus

- **`meta-llama/llama-3.2-11b-vision-instruct:free`** 🆓 **Free**
  - ✅ Gratis
  - ❌ Kadang kurang akurat
  - ❌ Rate limited

### 2. **Temperature Setting**
Kontrol konsistensi vs kreativitas:

- **0.0 - 0.2**: Sangat konsisten, faktual ⭐ **Recommended untuk akurasi**
- **0.3 - 0.5**: Seimbang antara konsisten dan kreatif
- **0.6 - 1.0**: Kreatif tapi bisa tidak akurat

### 3. **Detail Level**
- **High**: Analisis mendalam, lebih akurat ⭐ **Recommended**
- **Low**: Analisis cepat, kurang detail

### 4. **Max Tokens**
- **500-1000**: Jawaban singkat
- **1500**: Seimbang ⭐ **Recommended**
- **2000-3000**: Jawaban sangat detail

## 📝 Tips Penulisan Pertanyaan yang Efektif

### ✅ **Pertanyaan Yang Baik:**
```
❌ "Apa yang ada di gambar?"
✅ "Berapa banyak orang yang terlihat di gambar ini dan apa aktivitas yang mereka lakukan?"

❌ "Jelaskan gambar ini"
✅ "Apa jenis makanan yang disajikan di piring dan berapa porsi yang terlihat?"

❌ "Apa warnanya?"
✅ "Apa warna dominan dari pakaian yang dikenakan orang di gambar?"
```

### 🎯 **Formula Pertanyaan Efektif:**
1. **Spesifik**: Tentukan objek/area yang ingin dianalisis
2. **Konteks**: Berikan informasi tambahan jika perlu
3. **Aksi**: Minta analisis specific (hitung, identifikasi, bandingkan)

### 📋 **Template Pertanyaan:**
- **Identifikasi**: "Apa jenis [objek] yang terlihat di [lokasi] dalam gambar?"
- **Penghitungan**: "Berapa banyak [objek] yang ada di gambar?"
- **Deskripsi**: "Jelaskan karakteristik [objek] yang terlihat dalam gambar"
- **Komparasi**: "Bandingkan [objek A] dan [objek B] dalam gambar"

## 🖼️ Tips Kualitas Gambar

### ✅ **Gambar Yang Baik:**
- Resolusi tinggi (minimal 800px)
- Pencahayaan cukup
- Objek terlihat jelas
- Tidak blur/buram
- Kontras yang baik

### ❌ **Hindari:**
- Gambar gelap/underexposed
- Blur atau motion blur
- Resolusi sangat rendah
- Objek terlalu kecil
- Screenshot dengan kualitas buruk

## 🧠 Strategi Berdasarkan Jenis Konten

### 📊 **Untuk Grafik/Chart:**
```
✅ "Berapa nilai tertinggi dan terendah yang ditampilkan dalam grafik batang ini?"
✅ "Apa trend yang terlihat dalam data dari tahun 2020 ke 2023?"
```

### 👥 **Untuk Foto Orang:**
```
✅ "Berapa orang yang memakai kacamata dalam foto grup ini?"
✅ "Apa ekspresi wajah dan gesture yang ditunjukkan oleh orang di tengah?"
```

### 🏛️ **Untuk Bangunan/Arsitektur:**
```
✅ "Apa gaya arsitektur dari bangunan yang terlihat dan sebutkan ciri khasnya?"
✅ "Berapa jumlah lantai dan jendela yang terlihat pada bangunan utama?"
```

### 🍽️ **Untuk Makanan:**
```
✅ "Apa jenis masakan dan estimasi berapa porsi yang disajikan?"
✅ "Sebutkan ingredients utama yang terlihat dalam hidangan ini"
```

### 🚗 **Untuk Kendaraan:**
```
✅ "Apa merk, model, dan warna dari mobil yang parkir di sebelah kiri?"
✅ "Berapa kendaraan roda empat dan roda dua yang terlihat di jalan?"
```

## ⚡ Troubleshooting Jawaban Tidak Akurat

### 🔍 **Jika AI Memberikan Jawaban Salah:**

1. **Cek kualitas gambar** - Pastikan objek terlihat jelas
2. **Perbaiki pertanyaan** - Buat lebih spesifik
3. **Turunkan temperature** - Ke 0.1 untuk konsistensi
4. **Ganti model** - Coba GPT-4 Vision untuk akurasi tinggi
5. **Tambah konteks** - Berikan informasi tambahan dalam pertanyaan

### 📊 **Contoh Improvement:**

**Before:**
- Model: Llama 3.2 Free
- Temperature: 0.8
- Pertanyaan: "Apa yang ada di gambar?"
- **Result**: Jawaban umum dan kurang akurat

**After:**
- Model: GPT-4o Mini
- Temperature: 0.1
- Detail Level: High
- Pertanyaan: "Berapa banyak orang yang duduk di kursi kayu dalam foto indoor ini?"
- **Result**: Jawaban spesifik dan akurat

## 🎨 Best Practices Summary

1. **🤖 Model**: GPT-4o Mini atau Claude 3 Haiku
2. **🌡️ Temperature**: 0.1 - 0.2
3. **🔍 Detail**: High level
4. **📝 Pertanyaan**: Spesifik dan kontekstual
5. **🖼️ Gambar**: High quality, well-lit
6. **🎯 Focus**: Satu aspek per pertanyaan
7. **🔄 Iterate**: Test dengan parameter berbeda jika perlu

---

Dengan mengikuti panduan ini, akurasi jawaban AI akan meningkat secara signifikan! 🚀
