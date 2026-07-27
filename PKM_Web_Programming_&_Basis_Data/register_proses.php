<?php
require_once 'koneksi.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = isset($_POST['username']) ? trim(mysqli_real_escape_string($koneksi, $_POST['username'])) : '';
    $password = isset($_POST['password']) ? trim($_POST['password']) : '';

    if (empty($username) || empty($password)) {
        echo "Username dan Password tidak boleh kosong!";
        exit();
    }

    // Cek apakah username sudah dipakai
    $checkQuery = "SELECT id FROM users WHERE username = '$username'";
    $checkResult = mysqli_query($koneksi, $checkQuery);

    if (mysqli_num_rows($checkResult) > 0) {
        echo "Username sudah terdaftar! Gunakan username lain.";
        exit();
    }

    // Hash password demi keamanan
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    // Simpan user baru ke database
    $query = "INSERT INTO users (username, password) VALUES ('$username', '$hashed_password')";

    if (mysqli_query($koneksi, $query)) {
        echo "success";
    } else {
        echo "Gagal mendaftar: " . mysqli_error($koneksi);
    }
}
?>