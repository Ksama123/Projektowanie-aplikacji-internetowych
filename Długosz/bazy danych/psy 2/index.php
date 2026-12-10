<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <?php
    $serwer = "127.0.0.1";   
    $user = "root";
    $password = "";
    $dbname = "4ti_g2_psy";
    $conn = mysqli_connect($serwer,$user,$password,$dbname);

    if(isset($_GET['plus'])){
        $pies = $_GET['plus'];
        $sql = "UPDATE psy SET liczba_zdobytych_medali = liczba_zdobytych_medali + 1 WHERE id_psa = $pies;";
        mysqli_query($conn, $sql);
    }
    if(isset($_GET['minus'])){
        $pies = $_GET['minus'];
        $sql = "UPDATE psy SET liczba_zdobytych_medali = GREATEST(0, liczba_zdobytych_medali - 1) WHERE id_psa = $pies;";
        mysqli_query($conn, $sql);
    }

    $sql = "SELECT * from psy;";
    $result = mysqli_query($conn, $sql);
    echo "<form action \"#\" method=\"get\">";
    echo "<table>";
    echo "<tr><th>ID</th><th>Rasa</th><th>Medale</th></tr>";
    while($row = mysqli_fetch_assoc($result)){
        echo "<tr><td>{$row['id_psa']}</td><td>{$row['rasa']}</td><td>{$row['liczba_zdobytych_medali']} ";
        echo "<button name=\"plus\" value=\"{$row['id_psa']}\">+</button>";
        echo "<button name=\"minus\" value=\"{$row['id_psa']}\">-</button>";
        echo "</td></tr>";
        }
        
    echo "</table>";
    echo "</form>";
?>
</body>
</html>