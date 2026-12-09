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
    <form action="#">
        <label for="ile">Zmień cene o x%</label>
        <input type="number" name="ile" value="5" id="ile" step="5">
        <label for="film">Wybierz film</label>
        <select name="film" id="film">
            <?php
            $sql = "SELECT DISTINCT Id_filmu, Tytul FROM filmy ORDER BY Tytul;";
            $result = mysqli_query($conn, $sql);
            while($row = mysqli_fetch_assoc($result)){
                echo "<option value=\"{$row['Id_filmu']}\">{$row['Tytul']}</option>";
            }
            ?>
        </select>
        <input type="submit" name="podwyzka" value="Zmień cenę">
    </form>
    <?php
    if(isset($_GET['podwyzka'])){
        $x = 1+ $_GET['ile']/100;
        $sql = "UPDATE filmy SET cena_w_zl = ROUND(cena_w_zl * $x, 2) WHERE Id_filmu = \"{$_GET['film']}\";";
        mysqli_query($conn,$sql);
    }

    $sql = "SELECT * from filmy ORDER BY Tytul;";
    $result = mysqli_query($conn, $sql);
    if(mysqli_num_rows($result)===0)
        echo "Brak filmów. ";
    else{
        echo "<table>\n";
        echo "<tr>\n";
        echo "<th>Nr</th>\n";
        echo "<th>Tytuł</th>\n";
        echo "<th>Kraj produkcji</th>\n";
        echo "<th>Gatunek</th>\n";
        echo "<th>Cena</th>\n";
        echo "</tr>\n";
        $i = 1;
        while($row = mysqli_fetch_assoc($result)){
            echo "<tr>\n<td>$i</td>\n<td>{$row['Tytul']}</td>\n<td>{$row['Kraj_produkcji']}</td>\n<td>{$row['Gatunek']}</td>\n<td>".number_format($row['Cena_w_zl'], 2)."</td>\n</tr>\n";
            $i++;
        }
        echo "</table>\n";
    }

    mysqli_close($conn);
    ?>
</body>
</html>