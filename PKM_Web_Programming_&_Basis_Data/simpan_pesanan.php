<?php
require_once 'koneksi.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nama       = isset($_POST['nama']) ? mysqli_real_escape_string($koneksi, $_POST['nama']) : '';
    $pengiriman = isset($_POST['pengiriman']) ? mysqli_real_escape_string($koneksi, $_POST['pengiriman']) : '';
    $pembayaran = isset($_POST['pembayaran']) ? mysqli_real_escape_string($koneksi, $_POST['pembayaran']) : '';
    $alamat     = isset($_POST['alamat']) ? mysqli_real_escape_string($koneksi, $_POST['alamat']) : '';
    $catatan    = isset($_POST['catatan']) ? mysqli_real_escape_string($koneksi, $_POST['catatan']) : '-';
    $produk     = isset($_POST['produk']) ? mysqli_real_escape_string($koneksi, $_POST['produk']) : '';
    $jumlah     = isset($_POST['jumlah']) ? (int)$_POST['jumlah'] : 0;
    $harga      = isset($_POST['harga']) ? (int)$_POST['harga'] : 0;
    
    $total_harga = $jumlah * $harga;

    if (!empty($nama) && !empty($produk) && $jumlah > 0) {
        $query = "INSERT INTO pesanan (nama_penerima, metode_pengiriman, metode_pembayaran, alamat, catatan, nama_produk, jumlah, harga, total_harga) 
                  VALUES ('$nama', '$pengiriman', '$pembayaran', '$alamat', '$catatan', '$produk', '$jumlah', '$harga', '$total_harga')";
        
        if (mysqli_query($koneksi, $query)) {
            echo "success";
        } else {
            echo "error: " . mysqli_error($koneksi);
        }
    } else {
        echo "Data tidak lengkap!";
    }
}
?>