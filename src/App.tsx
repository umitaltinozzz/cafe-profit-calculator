import React, { useState } from 'react';
import './App.css';
import {
  Briefcase,
  Users,
  DollarSign,
  Tag,
  Package,
  Coffee,
  Cake,
  Droplets,
  ReceiptText,
  Calculator,
  TrendingUp,
  Banknote,
  Building2,
  CircleDollarSign,
  BarChart2,
  GlassWater,
  PiggyBank
} from 'lucide-react';

const App: React.FC = () => {
  // Sabit giderler için state
  const [kira, setKira] = useState<number>(0);
  const [elemanSayisi, setElemanSayisi] = useState<number>(0);
  const [elemanMaasi, setElemanMaasi] = useState<number>(0);
  const [sabitGider, setSabitGider] = useState<number>(0);

  // Kahve için state
  const [kahveAdet, setKahveAdet] = useState<number>(0);
  const [kahveFiyat, setKahveFiyat] = useState<number>(0);
  const [kahveMaliyet, setKahveMaliyet] = useState<number>(0);

  // Tatlı için state
  const [tatliAdet, setTatliAdet] = useState<number>(0);
  const [tatliFiyat, setTatliFiyat] = useState<number>(0);
  const [tatliMaliyet, setTatliMaliyet] = useState<number>(0);

  // Çay için state
  const [cayAdet, setCayAdet] = useState<number>(0);
  const [cayFiyat, setCayFiyat] = useState<number>(0);
  const [cayMaliyet, setCayMaliyet] = useState<number>(0);

  // Su için state
  const [suAdet, setSuAdet] = useState<number>(0);
  const [suFiyat, setSuFiyat] = useState<number>(0);
  const [suMaliyet, setSuMaliyet] = useState<number>(0);

  // Vergi oranları için state
  const [kdvOrani, setKdvOrani] = useState<number>(20); // Default %20
  const [kurumlarVergisi, setKurumlarVergisi] = useState<number>(25); // Default %25
  const [stopaj, setStopaj] = useState<number>(10); // Default %10

  // Hesaplama sonuçları için state
  const [sonuclar, setSonuclar] = useState<any>(null);

  // Hesaplama fonksiyonu
  const hesapla = () => {
    // Aylık 30 gün kabul ediliyor
    const aylikGun = 30;
    
    // Ürün hesaplamaları
    const kahve = {
      aylikAdet: kahveAdet * aylikGun,
      aylikCiro: kahveAdet * kahveFiyat * aylikGun,
      aylikMaliyet: kahveAdet * kahveMaliyet * aylikGun,
      aylikKar: kahveAdet * (kahveFiyat - kahveMaliyet) * aylikGun,
      birimKar: kahveFiyat - kahveMaliyet,
      karlilikOrani: kahveFiyat > 0 ? ((kahveFiyat - kahveMaliyet) / kahveFiyat) * 100 : 0
    };

    const tatli = {
      aylikAdet: tatliAdet * aylikGun,
      aylikCiro: tatliAdet * tatliFiyat * aylikGun,
      aylikMaliyet: tatliAdet * tatliMaliyet * aylikGun,
      aylikKar: tatliAdet * (tatliFiyat - tatliMaliyet) * aylikGun,
      birimKar: tatliFiyat - tatliMaliyet,
      karlilikOrani: tatliFiyat > 0 ? ((tatliFiyat - tatliMaliyet) / tatliFiyat) * 100 : 0
    };

    const cay = {
      aylikAdet: cayAdet * aylikGun,
      aylikCiro: cayAdet * cayFiyat * aylikGun,
      aylikMaliyet: cayAdet * cayMaliyet * aylikGun,
      aylikKar: cayAdet * (cayFiyat - cayMaliyet) * aylikGun,
      birimKar: cayFiyat - cayMaliyet,
      karlilikOrani: cayFiyat > 0 ? ((cayFiyat - cayMaliyet) / cayFiyat) * 100 : 0
    };

    const su = {
      aylikAdet: suAdet * aylikGun,
      aylikCiro: suAdet * suFiyat * aylikGun,
      aylikMaliyet: suAdet * suMaliyet * aylikGun,
      aylikKar: suAdet * (suFiyat - suMaliyet) * aylikGun,
      birimKar: suFiyat - suMaliyet,
      karlilikOrani: suFiyat > 0 ? ((suFiyat - suMaliyet) / suFiyat) * 100 : 0
    };

    // Personel gideri
    const personelGideri = elemanSayisi * elemanMaasi;
    
    // Toplam ciro (KDV dahil)
    const toplamCiroKdvDahil = kahve.aylikCiro + tatli.aylikCiro + cay.aylikCiro + su.aylikCiro;
    
    // KDV hesaplaması (KDV dahil fiyattan ayrıştırma)
    const kdvTutari = toplamCiroKdvDahil - (toplamCiroKdvDahil / (1 + (kdvOrani / 100)));
    const toplamCiroKdvHaric = toplamCiroKdvDahil - kdvTutari;
    
    // Toplam giderler
    const toplamMaliyetler = kahve.aylikMaliyet + tatli.aylikMaliyet + cay.aylikMaliyet + su.aylikMaliyet;
    const toplamGider = kira + personelGideri + sabitGider + toplamMaliyetler;
    
    // Brüt kâr
    const brutKar = toplamCiroKdvHaric - toplamGider;
    
    // Kurumlar vergisi hesaplaması
    const kurumlarVergisiTutari = Math.max(0, (brutKar * kurumlarVergisi) / 100);
    
    // Vergi sonrası net kâr
    const vergiSonrasiKar = brutKar - kurumlarVergisiTutari;
    
    // Stopaj hesaplaması
    const stopajTutari = (vergiSonrasiKar * stopaj) / 100;
    
    // Nihai net kâr
    const nihaiNetKar = vergiSonrasiKar - stopajTutari;
    
    // Kârlılık oranları
    const brutKarlilikOrani = toplamCiroKdvHaric > 0 ? (brutKar / toplamCiroKdvHaric) * 100 : 0;
    const netKarlilikOrani = toplamCiroKdvHaric > 0 ? (nihaiNetKar / toplamCiroKdvHaric) * 100 : 0;
    
    // Yatırım geri dönüş süresi (ay)
    const sermaye = 10000000; // 10 milyon TL
    const geriDonusSuresi = nihaiNetKar > 0 ? sermaye / nihaiNetKar : Infinity;
    
    // Sonuçları güncelle
    setSonuclar({
      kahve,
      tatli,
      cay,
      su,
      personelGideri,
      toplamCiroKdvDahil,
      toplamCiroKdvHaric,
      kdvTutari,
      toplamMaliyetler,
      toplamGider,
      brutKar,
      kurumlarVergisiTutari,
      vergiSonrasiKar,
      stopajTutari,
      nihaiNetKar,
      brutKarlilikOrani,
      netKarlilikOrani,
      geriDonusSuresi
    });
  };

  // Input alanı için özel bileşen
  const InputField = ({ 
    label, 
    value, 
    onChange, 
    icon: Icon,
    suffix = '',
    step = 1,
    quickValues = []
  }: { 
    label: string; 
    value: number | string; 
    onChange: (e: React.ChangeEvent<HTMLInputElement> | number) => void;
    icon: React.ElementType;
    suffix?: string;
    step?: number;
    quickValues?: number[];
  }) => (
    <div className="relative">
      <label className="block text-sm text-gray-600 mb-1.5">{label}</label>
      <div className="relative rounded-md shadow-sm">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Icon className="h-4 w-4 text-gray-500" />
        </div>
        <input
          type="number"
          className="w-full py-2.5 pl-10 pr-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          value={value || ''}
          onChange={(e) => typeof onChange === 'function' ? onChange(e) : null}
          step={step}
        />
        {suffix && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-sm text-gray-500">
            {suffix}
          </div>
        )}
      </div>
      
      {/* Hızlı değer seçme butonları */}
      {quickValues.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {quickValues.map((qValue, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onChange(qValue)}
              className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-2 py-1 rounded transition-colors"
            >
              {qValue.toLocaleString()}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900">Kafe Finansal Hesaplama</h1>
          <p className="text-gray-600 mt-2">İşletmenizin gelir, gider ve kâr hesaplaması için detaylı analiz aracı</p>
        </div>
        
        {/* Sabit Giderler */}
        <div className="bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <Building2 className="h-6 w-6 text-blue-700" />
            <h2 className="text-xl font-semibold text-blue-800">Sabit Giderler</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <InputField
              label="Kira (TL/ay)"
              value={kira}
              onChange={(e) => setKira(typeof e === 'number' ? e : Number(e.target.value))}
              icon={Briefcase}
              suffix="TL"
              step={1000}
              quickValues={[10000, 25000, 50000, 100000]}
            />
            <InputField
              label="Eleman Sayısı"
              value={elemanSayisi}
              onChange={(e) => setElemanSayisi(typeof e === 'number' ? e : Number(e.target.value))}
              icon={Users}
              step={1}
              quickValues={[1, 2, 5, 10, 20]}
            />
            <InputField
              label="Eleman Maaşı (TL)"
              value={elemanMaasi}
              onChange={(e) => setElemanMaasi(typeof e === 'number' ? e : Number(e.target.value))}
              icon={CircleDollarSign}
              suffix="TL"
              step={500}
              quickValues={[11500, 15000, 20000, 25000]}
            />
            <InputField
              label="Diğer Sabit Giderler (TL/ay)"
              value={sabitGider}
              onChange={(e) => setSabitGider(typeof e === 'number' ? e : Number(e.target.value))}
              icon={PiggyBank}
              suffix="TL"
              step={1000}
              quickValues={[5000, 10000, 25000, 50000]}
            />
          </div>
        </div>
        
        {/* Ürün Bilgileri */}
        <div className="bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <Package className="h-6 w-6 text-blue-700" />
            <h2 className="text-xl font-semibold text-blue-800">Ürün Bilgileri</h2>
          </div>
          
          {/* Kahve */}
          <div className="mb-8 border-b pb-6">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-5 w-5 text-amber-700" />
              <h3 className="text-lg font-semibold text-amber-800">Kahve</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InputField
                label="Günlük Satılan Adet"
                value={kahveAdet}
                onChange={(e) => setKahveAdet(typeof e === 'number' ? e : Number(e.target.value))}
                icon={Package}
                suffix="adet"
                step={10}
                quickValues={[50, 100, 200, 500]}
              />
              <InputField
                label="Satış Fiyatı (TL)"
                value={kahveFiyat}
                onChange={(e) => setKahveFiyat(typeof e === 'number' ? e : Number(e.target.value))}
                icon={DollarSign}
                suffix="TL"
                step={5}
                quickValues={[30, 50, 75, 100]}
              />
              <InputField
                label="Birim Maliyet (TL)"
                value={kahveMaliyet}
                onChange={(e) => setKahveMaliyet(typeof e === 'number' ? e : Number(e.target.value))}
                icon={Tag}
                suffix="TL"
                step={1}
                quickValues={[10, 15, 20, 25]}
              />
            </div>
          </div>
          
          {/* Tatlı */}
          <div className="mb-8 border-b pb-6">
            <div className="flex items-center gap-2 mb-4">
              <Cake className="h-5 w-5 text-pink-600" />
              <h3 className="text-lg font-semibold text-pink-700">Tatlı</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InputField
                label="Günlük Satılan Adet"
                value={tatliAdet}
                onChange={(e) => setTatliAdet(typeof e === 'number' ? e : Number(e.target.value))}
                icon={Package}
                suffix="adet"
                step={10}
                quickValues={[30, 50, 100, 200]}
              />
              <InputField
                label="Satış Fiyatı (TL)"
                value={tatliFiyat}
                onChange={(e) => setTatliFiyat(typeof e === 'number' ? e : Number(e.target.value))}
                icon={DollarSign}
                suffix="TL"
                step={5}
                quickValues={[40, 60, 80, 100]}
              />
              <InputField
                label="Birim Maliyet (TL)"
                value={tatliMaliyet}
                onChange={(e) => setTatliMaliyet(typeof e === 'number' ? e : Number(e.target.value))}
                icon={Tag}
                suffix="TL"
                step={1}
                quickValues={[15, 20, 30, 40]}
              />
            </div>
          </div>
          
          {/* Çay */}
          <div className="mb-8 border-b pb-6">
            <div className="flex items-center gap-2 mb-4">
              <GlassWater className="h-5 w-5 text-green-600" />
              <h3 className="text-lg font-semibold text-green-700">Çay</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InputField
                label="Günlük Satılan Adet"
                value={cayAdet}
                onChange={(e) => setCayAdet(typeof e === 'number' ? e : Number(e.target.value))}
                icon={Package}
                suffix="adet"
                step={10}
                quickValues={[100, 200, 500, 1000]}
              />
              <InputField
                label="Satış Fiyatı (TL)"
                value={cayFiyat}
                onChange={(e) => setCayFiyat(typeof e === 'number' ? e : Number(e.target.value))}
                icon={DollarSign}
                suffix="TL"
                step={1}
                quickValues={[15, 20, 25, 30]}
              />
              <InputField
                label="Birim Maliyet (TL)"
                value={cayMaliyet}
                onChange={(e) => setCayMaliyet(typeof e === 'number' ? e : Number(e.target.value))}
                icon={Tag}
                suffix="TL"
                step={0.5}
                quickValues={[3, 5, 8, 10]}
              />
            </div>
          </div>
          
          {/* Su */}
          <div className="mb-2">
            <div className="flex items-center gap-2 mb-4">
              <Droplets className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold text-blue-600">Su</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InputField
                label="Günlük Satılan Adet"
                value={suAdet}
                onChange={(e) => setSuAdet(typeof e === 'number' ? e : Number(e.target.value))}
                icon={Package}
                suffix="adet"
                step={10}
                quickValues={[50, 100, 200, 300]}
              />
              <InputField
                label="Satış Fiyatı (TL)"
                value={suFiyat}
                onChange={(e) => setSuFiyat(typeof e === 'number' ? e : Number(e.target.value))}
                icon={DollarSign}
                suffix="TL"
                step={1}
                quickValues={[5, 10, 15, 20]}
              />
              <InputField
                label="Birim Maliyet (TL)"
                value={suMaliyet}
                onChange={(e) => setSuMaliyet(typeof e === 'number' ? e : Number(e.target.value))}
                icon={Tag}
                suffix="TL"
                step={0.5}
                quickValues={[1, 2, 3, 5]}
              />
            </div>
          </div>
        </div>
        
        {/* Vergi Oranları */}
        <div className="bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <ReceiptText className="h-6 w-6 text-blue-700" />
            <h2 className="text-xl font-semibold text-blue-800">Vergi Oranları</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InputField
              label="KDV Oranı (%)"
              value={kdvOrani}
              onChange={(e) => setKdvOrani(typeof e === 'number' ? e : Number(e.target.value))}
              icon={ReceiptText}
              suffix="%"
              step={1}
              quickValues={[8, 10, 18, 20]}
            />
            <InputField
              label="Kurumlar Vergisi Oranı (%)"
              value={kurumlarVergisi}
              onChange={(e) => setKurumlarVergisi(typeof e === 'number' ? e : Number(e.target.value))}
              icon={ReceiptText}
              suffix="%"
              step={1}
              quickValues={[15, 20, 22, 25]}
            />
            <InputField
              label="Kâr Dağıtım Stopajı (%)"
              value={stopaj}
              onChange={(e) => setStopaj(typeof e === 'number' ? e : Number(e.target.value))}
              icon={ReceiptText}
              suffix="%"
              step={1}
              quickValues={[5, 10, 15, 20]}
            />
          </div>
        </div>
        
        {/* Hesapla Butonu */}
        <div className="text-center mb-10">
          <button
            onClick={hesapla}
            className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all hover:shadow-lg transform hover:-translate-y-1"
          >
            <Calculator className="h-5 w-5" />
            Hesapla
          </button>
        </div>
        
        {/* Hesaplama Sonuçları */}
        {sonuclar && (
          <div className="bg-white shadow-md rounded-xl p-6 mb-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-6 justify-center">
              <BarChart2 className="h-7 w-7 text-blue-700" />
              <h2 className="text-2xl font-bold text-center text-blue-900">Hesaplama Sonuçları</h2>
            </div>
            
            {/* Ürün Bazında Sonuçlar */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-5">
                <Package className="h-5 w-5 text-blue-600" />
                <h3 className="text-xl font-semibold text-blue-800">Ürün Bazında Sonuçlar</h3>
              </div>
              
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white divide-y divide-gray-200">
                  <thead className="bg-blue-50">
                    <tr>
                      <th className="py-3 px-4 text-left text-xs font-medium text-blue-800 uppercase tracking-wider">Ürün</th>
                      <th className="py-3 px-4 text-right text-xs font-medium text-blue-800 uppercase tracking-wider">Aylık Adet</th>
                      <th className="py-3 px-4 text-right text-xs font-medium text-blue-800 uppercase tracking-wider">Aylık Ciro (TL)</th>
                      <th className="py-3 px-4 text-right text-xs font-medium text-blue-800 uppercase tracking-wider">Aylık Maliyet (TL)</th>
                      <th className="py-3 px-4 text-right text-xs font-medium text-blue-800 uppercase tracking-wider">Aylık Kâr (TL)</th>
                      <th className="py-3 px-4 text-right text-xs font-medium text-blue-800 uppercase tracking-wider">Birim Kâr (TL)</th>
                      <th className="py-3 px-4 text-right text-xs font-medium text-blue-800 uppercase tracking-wider">Kârlılık Oranı (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <Coffee className="h-4 w-4 text-amber-700 mr-2" />
                          <span className="font-medium">Kahve</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">{sonuclar.kahve.aylikAdet.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right">{sonuclar.kahve.aylikCiro.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.kahve.aylikMaliyet.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right font-medium text-green-700">{sonuclar.kahve.aylikKar.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.kahve.birimKar.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.kahve.karlilikOrani.toFixed(2)}%</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <Cake className="h-4 w-4 text-pink-600 mr-2" />
                          <span className="font-medium">Tatlı</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">{sonuclar.tatli.aylikAdet.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right">{sonuclar.tatli.aylikCiro.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.tatli.aylikMaliyet.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right font-medium text-green-700">{sonuclar.tatli.aylikKar.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.tatli.birimKar.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.tatli.karlilikOrani.toFixed(2)}%</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <GlassWater className="h-4 w-4 text-green-600 mr-2" />
                          <span className="font-medium">Çay</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">{sonuclar.cay.aylikAdet.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right">{sonuclar.cay.aylikCiro.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.cay.aylikMaliyet.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right font-medium text-green-700">{sonuclar.cay.aylikKar.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.cay.birimKar.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.cay.karlilikOrani.toFixed(2)}%</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <Droplets className="h-4 w-4 text-blue-500 mr-2" />
                          <span className="font-medium">Su</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">{sonuclar.su.aylikAdet.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right">{sonuclar.su.aylikCiro.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.su.aylikMaliyet.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right font-medium text-green-700">{sonuclar.su.aylikKar.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.su.birimKar.toLocaleString()} TL</td>
                      <td className="py-3 px-4 text-right">{sonuclar.su.karlilikOrani.toFixed(2)}%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Genel Finansal Sonuçlar */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="bg-blue-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <BarChart2 className="h-5 w-5 text-blue-700" />
                    <h3 className="text-lg font-semibold text-blue-800">Genel Finansal Sonuçlar</h3>
                  </div>
                </div>
                <div className="px-6 py-4">
                  <div className="divide-y">
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Toplam Ciro (KDV Dahil):</span>
                      <span className="font-medium">{sonuclar.toplamCiroKdvDahil.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">KDV Tutarı:</span>
                      <span className="font-medium">{sonuclar.kdvTutari.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Toplam Ciro (KDV Hariç):</span>
                      <span className="font-medium">{sonuclar.toplamCiroKdvHaric.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Ürün Maliyetleri:</span>
                      <span className="font-medium">{sonuclar.toplamMaliyetler.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Kira Gideri:</span>
                      <span className="font-medium">{kira.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Personel Gideri:</span>
                      <span className="font-medium">{sonuclar.personelGideri.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Diğer Sabit Giderler:</span>
                      <span className="font-medium">{sabitGider.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Toplam Giderler:</span>
                      <span className="font-medium">{sonuclar.toplamGider.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3 bg-blue-50 px-3 rounded">
                      <span className="font-medium text-blue-900">Brüt Kâr:</span>
                      <span className="font-bold text-blue-900">{sonuclar.brutKar.toLocaleString()} TL</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Vergi Hesaplamaları ve Net Kâr */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="bg-blue-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <ReceiptText className="h-5 w-5 text-blue-700" />
                    <h3 className="text-lg font-semibold text-blue-800">Vergi Hesaplamaları ve Net Kâr</h3>
                  </div>
                </div>
                <div className="px-6 py-4">
                  <div className="divide-y">
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Brüt Kâr:</span>
                      <span className="font-medium">{sonuclar.brutKar.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Kurumlar Vergisi ({kurumlarVergisi}%):</span>
                      <span className="font-medium">{sonuclar.kurumlarVergisiTutari.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Kurumlar Vergisi Sonrası Kâr:</span>
                      <span className="font-medium">{sonuclar.vergiSonrasiKar.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Kâr Dağıtım Stopajı ({stopaj}%):</span>
                      <span className="font-medium">{sonuclar.stopajTutari.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3 bg-green-50 px-3 rounded">
                      <div className="flex items-center">
                        <Banknote className="h-4 w-4 text-green-700 mr-2" />
                        <span className="font-medium text-green-900">Nihai Net Kâr:</span>
                      </div>
                      <span className="font-bold text-green-700">{sonuclar.nihaiNetKar.toLocaleString()} TL</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Brüt Kârlılık Oranı:</span>
                      <span className="font-medium">{sonuclar.brutKarlilikOrani.toFixed(2)}%</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-sm text-gray-600">Net Kârlılık Oranı:</span>
                      <span className="font-medium">{sonuclar.netKarlilikOrani.toFixed(2)}%</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <div className="flex items-center">
                        <TrendingUp className="h-4 w-4 text-blue-600 mr-2" />
                        <span className="text-sm text-gray-600">Yatırım Geri Dönüş Süresi:</span>
                      </div>
                      <span className="font-medium">
                        {isFinite(sonuclar.geriDonusSuresi) 
                          ? `${sonuclar.geriDonusSuresi.toFixed(2)} ay` 
                          : "Hesaplanamıyor"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-center mt-8 text-blue-700 italic font-medium">
              Yeni veriler girerek başka senaryoları da hesaplayabilirsiniz.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
