<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$produk_sembako = [
    ["id" => 1, "nama" => "Beras 1kg", "harga" => 15000, "kat" => "Bahan Pokok", "img" => "gambar/brs.jpeg"],
    ["id" => 2, "nama" => "Minyak Goreng 500g", "harga" => 11000, "kat" => "Minyak & Lemak", "img" => "gambar/minyak.jpeg"],
    ["id" => 3, "nama" => "Gula Pasir 250g", "harga" => 6000, "kat" => "Bumbu", "img" => "gambar/download.jpeg"],
    ["id" => 4, "nama" => "Telur Ayam 1kg", "harga" => 28000, "kat" => "Protein", "img" => "gambar/ayam.jpeg"],
    ["id" => 5, "nama" => "Tepung Terigu 500g", "harga" => 5000, "kat" => "Bahan Pokok", "img" => "gambar/terigu.jpeg"],
    ["id" => 6, "nama" => "Garam 500g", "harga" => 5000, "kat" => "Bumbu", "img" => "gambar/garam.jpeg"],
    ["id" => 7, "nama" => "Susu Sachet (6pcs)", "harga" => 7500, "kat" => "Minuman", "img" => "gambar/susu.jpeg"],
    ["id" => 8, "nama" => "Gas 3kg", "harga" => 20000, "kat" => "Subsidi Pemerintah", "img" => "gambar/gas.jpeg"],
    ["id" => 9, "nama" => "Pecin (1pcs)", "harga" => 1000, "kat" => "Bumbu", "img" => "gambar/pecin.jpeg"],
    ["id" => 10, "nama" => "Masako (1pcs)", "harga" => 500, "kat" => "Bumbu", "img" => "gambar/masako.jpeg"],
    ["id" => 11, "nama" => "Aqua (660ml)", "harga" => 3000, "kat" => "Minuman", "img" => "gambar/aqua.jpeg"],
    ["id" => 12, "nama" => "Mie Goreng (All Varian)", "harga" => 4000, "kat" => "Bahan Pokok", "img" => "gambar/mie.jpeg"],
    ["id" => 13, "nama" => "Mie Kuah (All Varian)", "harga" => 3500, "kat" => "Bahan Pokok", "img" => "gambar/kuah.jpeg"],
    ["id" => 14, "nama" => "Kopi Kapal Api (1pcs)", "harga" => 2500, "kat" => "Minuman", "img" => "gambar/api.jpeg"],
    ["id" => 15, "nama" => "Good Day Coffee (1pcs)", "harga" => 2500, "kat" => "Minuman", "img" => "gambar/good day.jpeg"],
    ["id" => 16, "nama" => "Indocafe (1pcs)", "harga" => 2500, "kat" => "Minuman", "img" => "gambar/indocafe.jpeg"],
    ["id" => 17, "nama" => "ABC Susu (1pcs)", "harga" => 2500, "kat" => "Minuman", "img" => "gambar/kopsu.jpeg"],
    ["id" => 18, "nama" => "Luwak White Coffee (1pcs)", "harga" => 2500, "kat" => "Minuman", "img" => "gambar/cofe.jpeg"],
    ["id" => 19, "nama" => "Es Tjus", "harga" => 1000, "kat" => "Minuman", "img" => "gambar/tjus.jpeg"],
    ["id" => 20, "nama" => "Es Nutrisari", "harga" => 3000, "kat" => "Minuman", "img" => "gambar/nutrisari.jpeg"],
    ["id" => 21, "nama" => "Es Good Day Freeze", "harga" => 4000, "kat" => "Minuman", "img" => "gambar/freeze.jpeg"],
    ["id" => 22, "nama" => "Es Teh Manis", "harga" => 2000, "kat" => "Minuman", "img" => "gambar/teh.jpeg"],
    ["id" => 23, "nama" => "Es Teh Tarik", "harga" => 4000, "kat" => "Minuman", "img" => "gambar/tarik.jpeg"],
    ["id" => 24, "nama" => "Es ABC Klepon", "harga" => 4000, "kat" => "Minuman", "img" => "gambar/klepon.jpeg"],
    ["id" => 25, "nama" => "Teh Botol", "harga" => 4000, "kat" => "Minuman", "img" => "gambar/sosro.jpeg"],
    ["id" => 26, "nama" => "Chitato Lite", "harga" => 2000, "kat" => "Snack", "img" => "gambar/Clite.jpeg"],
    ["id" => 27, "nama" => "French Fries", "harga" => 2000, "kat" => "Snack", "img" => "gambar/goreng.jpeg"],
    ["id" => 28, "nama" => "Chitato", "harga" => 2000, "kat" => "Snack", "img" => "gambar/chitato.jpeg"],
    ["id" => 29, "nama" => "Chiki Berhadiah", "harga" => 2000, "kat" => "Snack", "img" => "gambar/zeky.jpeg"],
    ["id" => 30, "nama" => "Lifebuoy", "harga" => 4000, "kat" => "Peralatan Mandi", "img" => "gambar/lifeboy.jpeg"],
    ["id" => 31, "nama" => "Giv Batang", "harga" => 4000, "kat" => "Peralatan Mandi", "img" => "gambar/btg.jpeg"],
    ["id" => 32, "nama" => "Giv Cair", "harga" => 3000, "kat" => "Peralatan Mandi", "img" => "gambar/giv.jpeg"],
    ["id" => 33, "nama" => "Nuvo Batang", "harga" => 4000, "kat" => "Peralatan Mandi", "img" => "gambar/nuvo.jpeg"],
    ["id" => 34, "nama" => "Ice Cream Hallo Choco", "harga" => 5000, "kat" => "Snack", "img" => "gambar/halocoko.png"],
    ["id" => 35, "nama" => "Ayam Mentah 250g", "harga" => 9000, "kat" => "Bahan Pokok", "img" => "gambar/ayammentah.jpeg"],
    ["id" => 36, "nama" => "Ikan Mujaer 500g", "harga" => 15000, "kat" => "Bahan Pokok", "img" => "gambar/mujaer.jpeg"],
    ["id" => 37, "nama" => "Ikan Bandeng 500g", "harga" => 15000, "kat" => "Bahan Pokok", "img" => "gambar/bandeng.jpeg"],
];

echo json_encode($produk_sembako);
?>