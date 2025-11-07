const nilaiSiswa = {
  matematika: 80,
  bahasa_inggris: 70,
  bahasa_indonesia: 80,
  ipa: 80,
};

function hasilUjian({ matematika, bahasa_inggris, bahasa_indonesia, ipa }) {
  const total = matematika + bahasa_inggris + bahasa_indonesia + ipa;
  const rataRata = total / 4;

  return {
    rataRata
  };
}

const hasil = hasilUjian(nilaiSiswa);
console.log("Rata-rata nilai:", hasil.rataRata); 
