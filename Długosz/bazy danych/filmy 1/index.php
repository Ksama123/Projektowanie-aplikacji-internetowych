<?php
require "./connect.php";
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <form action="#" method="post">
        <label for="film">Wybierz film</label>
        <select name="film" id="film">
            <?php
            $sql = "SELECT DISTINCT filmy.Tytul, filmy.ID_filmu FROM filmy ORDER BY filmy.Tytul;";
            $result = mysqli_query($conn, $sql);
            while($row = mysqli_fetch_assoc($result)){
                echo "<option value=\"{$row['ID_filmu']}\">{$row['Tytul']}</option>\n";
            }
            ?>
        </select>
        <label for="klient">Klient</label>
        <select name="klient" id="klient">
            <?php
            $sql = "SELECT DISTINCT * FROM klienci ORDER BY klienci.Imie,klienci.Nazwisko;";
            $result = mysqli_query($conn, $sql);
            while($row = mysqli_fetch_assoc($result)){
                echo "<option value=\"{$row['Pesel']}\">{$row['Imie']} {$row['Nazwisko']}</option>\n";
            }
            ?>
        </select>
        <input type="submit" value="Wypożycz">
    </form>
    <hr>
    <?php
    if(isset($_POST['film'])){
    $wybrany_film = $_POST['film'];
    $wybrany_klient = $_POST['klient'];
    $dzis = date("Y-m-d");
    $sql = "INSERT INTO wypozyczenia VALUES (NULL, '$dzis', '$wybrany_film', '$wybrany_klient')";
    mysqli_query($conn, $sql);
}
    $sql = "SELECT wypozyczenia.Data_wyp, filmy.Tytul, klienci.Imie, klienci.Nazwisko, filmy.Cena_w_zl FROM wypozyczenia INNER JOIN klienci ON klienci.Pesel = wypozyczenia.Pesel INNER JOIN filmy ON filmy.ID_filmu = wypozyczenia.ID_filmu ORDER BY wypozyczenia.Data_wyp DESC;";
    $result = mysqli_query($conn, $sql);
    if(mysqli_num_rows($result)==0)
        echo "Brak danych";
    else{
        echo "<table>\n";
        echo "<tr><th>Data wypożyczenia</th><th>Tytuł</th><th>Klient</th><th>Cena</th></tr>\n";
        while($row = mysqli_fetch_assoc($result)){
            echo "<tr><td>{$row['Data_wyp']}</td><td>{$row['Tytul']}</td><td>{$row['Imie']} {$row['Nazwisko']}</td><td>{$row['Cena_w_zl']} zł</td></tr>\n";
        }
        echo "</table>\n";
    }

    mysqli_close($conn);
    ?>
</body>
</html>